import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { Atmosphere } from "@/components/ui/Atmosphere";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80svh] items-center overflow-hidden">
      <Image
        src="/images/utility/404-route-wide.webp"
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-[0.12]"
        aria-hidden
      />
      <Atmosphere accent="signal" intense />
      <div className="container-page relative z-10 max-w-2xl py-32">
        <p className="eyebrow text-signal">404</p>
        <h1 className="mt-6 text-[length:var(--text-step-4)] font-extrabold uppercase tracking-[-0.03em] text-ink">
          Off the trail.
        </h1>
        <p className="mt-6 text-muted">
          The page you&apos;re looking for isn&apos;t here. Let&apos;s get you back to
          solid ground.
        </p>
        <div className="mt-9 flex flex-wrap gap-4">
          <ButtonLink href="/" variant="signal" size="lg">
            Back to home
          </ButtonLink>
          <ButtonLink href="/services" variant="ghost" size="lg" shimmer={false}>
            Our services
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
