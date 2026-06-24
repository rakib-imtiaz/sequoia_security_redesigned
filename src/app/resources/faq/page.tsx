import type { Metadata } from "next";
import { Hero } from "@/components/ui/Hero";
import { Accordion } from "@/components/ui/Accordion";
import { CTABand } from "@/components/ui/CTABand";
import { EnhancedReveal } from "@/components/motion/EnhancedReveal";
import { JsonLd, faqSchema } from "@/components/schema/JsonLd";
import { generalFaqs } from "@/content/faqs";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about hiring Sequoia Security, licensing, service area, response times, contracts, and more.",
  alternates: { canonical: "/resources/faq" },
};

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqSchema(generalFaqs.map((f) => ({ q: f.q, a: f.a })))} />

      <Hero
        eyebrow="Resources / FAQ"
        eyebrowIndex={0}
        title="The questions we hear most."
        sub="Straight answers on licensing, coverage, response, and how we work. Don't see yours? Just ask."
        compact
        poster="/images/blog/faq-support-wide.webp"
        posterAlt=""
      />

      <section className="section">
        <div className="container-page max-w-3xl">
          <EnhancedReveal>
            <Accordion items={generalFaqs} />
          </EnhancedReveal>
        </div>
      </section>

      <CTABand heading="Still have a question?" sub="Ask us directly, you'll get a real, local answer." />
    </>
  );
}
