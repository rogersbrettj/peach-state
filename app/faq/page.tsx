import type { Metadata } from "next";
import { CTASection } from "@/components/CTASection";
import { FAQAccordion } from "@/components/FAQAccordion";
import { PageHero } from "@/components/PageHero";
import { faqs } from "@/data/site";

export const metadata: Metadata = {
  title: "Concrete Pressure Washing FAQs",
  description: "Answers about free quotes, pricing, service areas, preparation, timing, and concrete pressure washing.",
};

export default function FAQPage() {
  return (
    <>
      <PageHero eyebrow="Frequently asked questions" title="Everything you need to know before we clean." description="Straight answers about our concrete-only service, pricing, preparation, timing, and introductory offer." />
      <section className="bg-slate-50 px-5 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-4xl"><FAQAccordion items={faqs} /></div>
      </section>
      <CTASection />
    </>
  );
}
