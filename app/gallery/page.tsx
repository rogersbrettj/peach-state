import type { Metadata } from "next";
import { BeforeAfter } from "@/components/BeforeAfter";
import { CTASection } from "@/components/CTASection";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Before & After Gallery",
  description: "See real driveway and concrete cleaning transformations from Peach State Pressure Washing.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero eyebrow="Before & after" title="Clean concrete makes a big first impression." description="A few real examples of the difference professional concrete pressure washing can make." />
      <section className="px-5 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-7 md:grid-cols-2">
          <div><BeforeAfter src="/images/before-after-1.jpg" alt="Concrete walkway before and after professional pressure washing" className="aspect-[4/3]" /><h2 className="mt-5 font-display text-xl font-extrabold text-navy-950">Residential driveway refresh</h2><p className="mt-2 text-sm text-slate-600">Heavy organic buildup lifted for a brighter, more even finish.</p></div>
          <div><BeforeAfter src="/images/before-after-2.jpg" alt="Residential concrete patio before and after professional pressure washing" className="aspect-[4/3]" /><h2 className="mt-5 font-display text-xl font-extrabold text-navy-950">Long driveway transformation</h2><p className="mt-2 text-sm text-slate-600">Years of dark surface buildup cleared away.</p></div>
          <BeforeAfter src="/images/before-after-3.jpg" alt="Residential concrete driveway before and after professional pressure washing" className="aspect-[4/3]" />
          <BeforeAfter src="/images/before-after-4.jpg" alt="Stone-edged concrete walkway before and after professional pressure washing" className="aspect-[4/3]" />
        </div>
      </section>
      <CTASection />
    </>
  );
}
