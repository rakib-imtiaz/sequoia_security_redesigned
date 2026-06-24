import { z } from "zod";
import { site } from "@/content/site";

/**
 * Quote / application intake (10 §6 stack). Validates with zod, blocks bots
 * with a honeypot + basic rate limit, then emails via Resend IF configured.
 * Without RESEND_API_KEY it still succeeds (logs only) so the form works in
 * dev and the thank-you flow can be tested. Set RESEND_API_KEY +
 * QUOTE_NOTIFY_EMAIL in production.
 */

const schema = z.object({
  kind: z.enum(["quote", "application"]).default("quote"),
  name: z.string().min(2).max(120),
  email: z.string().email().max(160),
  phone: z.string().max(40).optional().or(z.literal("")),
  company: z.string().max(160).optional().or(z.literal("")),
  subject: z.string().max(160).optional().or(z.literal("")),
  message: z.string().min(5).max(4000),
  // honeypot, must be empty
  website: z.string().max(0).optional().or(z.literal("")),
});

// naive in-memory rate limit (per warm instance), good enough for a brochure site
const hits = new Map<string, number[]>();
const WINDOW = 60_000;
const MAX = 5;

function limited(ip: string) {
  const now = Date.now();
  const arr = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  arr.push(now);
  hits.set(ip, arr);
  return arr.length > MAX;
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) {
    return Response.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "bad_json" }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ ok: false, error: "invalid" }, { status: 422 });
  }

  const data = parsed.data;
  if (data.website) {
    // honeypot tripped, pretend success, drop silently
    return Response.json({ ok: true });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.QUOTE_NOTIFY_EMAIL || site.email;

  if (apiKey) {
    try {
      const { Resend } = await import("resend");
      const resend = new Resend(apiKey);
      await resend.emails.send({
        from: `Sequoia Website <noreply@${new URL(site.url).hostname}>`,
        to,
        replyTo: data.email,
        subject:
          data.kind === "application"
            ? `New career application, ${data.name}`
            : `New quote request, ${data.name}${data.company ? ` (${data.company})` : ""}`,
        text: [
          `Kind: ${data.kind}`,
          `Name: ${data.name}`,
          `Email: ${data.email}`,
          data.phone ? `Phone: ${data.phone}` : "",
          data.company ? `Company: ${data.company}` : "",
          data.subject ? `Subject: ${data.subject}` : "",
          "",
          data.message,
        ]
          .filter(Boolean)
          .join("\n"),
      });
    } catch (err) {
      console.error("[quote] email send failed:", err);
      return Response.json({ ok: false, error: "send_failed" }, { status: 502 });
    }
  } else {
    console.info("[quote] received (no RESEND_API_KEY; not emailed):", {
      kind: data.kind,
      name: data.name,
      email: data.email,
    });
  }

  return Response.json({ ok: true });
}
