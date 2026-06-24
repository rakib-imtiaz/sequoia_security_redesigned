"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "./Button";

type Kind = "quote" | "application";

interface LeadFormProps {
  kind?: Kind;
  /** label for the optional subject field; hidden if omitted */
  subjectLabel?: string;
  submitLabel?: string;
}

const field =
  "w-full rounded-[2px] border border-[var(--line)] bg-paper px-4 py-3 text-ink placeholder:text-muted-soft transition-colors duration-[200ms] focus:border-signal focus:outline-none";

/**
 * Lead capture form (01 §5.7 / 02 §6). Inline validation, labels always
 * visible, no error-shake (a security site shouldn't read as alarm, static
 * message instead). Honeypot field for spam. Posts JSON to /api/quote and
 * routes to the thank-you page on success (fires conversion there).
 */
export function LeadForm({
  kind = "quote",
  subjectLabel,
  submitLabel = "Send request",
}: LeadFormProps) {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = Object.fromEntries(fd.entries());

    // client-side validation
    const next: Record<string, string> = {};
    if (!String(payload.name || "").trim()) next.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(String(payload.email || "")))
      next.email = "Please enter a valid email.";
    if (String(payload.message || "").trim().length < 5)
      next.message = "Tell us a little about what you need.";
    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, kind }),
      });
      if (!res.ok) throw new Error(String(res.status));
      router.push("/contact/thank-you");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5">
      {/* honeypot, visually hidden, not for humans */}
      <div aria-hidden className="hidden">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" name="name" error={errors.name} autoComplete="name" required />
        <Field
          label="Email"
          name="email"
          type="email"
          error={errors.email}
          autoComplete="email"
          inputMode="email"
          required
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" />
        <Field
          label={kind === "application" ? "Current / most recent role" : "Company"}
          name="company"
          autoComplete="organization"
        />
      </div>

      {subjectLabel && <Field label={subjectLabel} name="subject" />}

      <div>
        <Label htmlFor="message">
          {kind === "application" ? "Why Sequoia, and what are you looking for?" : "What do you need to protect?"}
        </Label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className={cn(field, "resize-y")}
          placeholder={
            kind === "application"
              ? "A little about your experience and availability…"
              : "Site type, location, hours, and anything specific…"
          }
        />
        {errors.message && <ErrorText>{errors.message}</ErrorText>}
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" variant="signal" size="lg" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : submitLabel}
        </Button>
        {status === "error" && (
          <ErrorText>
            Something went wrong. Please try again, or call us directly.
          </ErrorText>
        )}
      </div>
    </form>
  );
}

function Label({ children, htmlFor }: { children: React.ReactNode; htmlFor?: string }) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-2 block font-mono text-[0.66rem] uppercase tracking-[0.16em] text-muted"
    >
      {children}
    </label>
  );
}

function ErrorText({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-2 flex items-center gap-1.5 font-mono text-[0.72rem] tracking-[0.02em] text-signal">
      <span aria-hidden>⚠</span>
      {children}
    </p>
  );
}

function Field({
  label,
  name,
  error,
  type = "text",
  ...rest
}: {
  label: string;
  name: string;
  error?: string;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <Label htmlFor={name}>{label}</Label>
      <input id={name} name={name} type={type} className={field} {...rest} />
      {error && <ErrorText>{error}</ErrorText>}
    </div>
  );
}
