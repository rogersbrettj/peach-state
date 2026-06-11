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
          <div><BeforeAfter src="/images/driveway-wide.jpg" alt="Wide concrete driveway before and after professional pressure washing" className="aspect-[4/3]" /><h2 className="mt-5 font-display text-xl font-extrabold text-navy-950">Residential driveway refresh</h2><p className="mt-2 text-sm text-slate-600">Heavy organic buildup lifted for a brighter, more even finish.</p></div>
          <div><BeforeAfter src="/images/driveway-tall.jpg" alt="Sloped residential driveway before and after concrete cleaning" className="aspect-[4/3]" /><h2 className="mt-5 font-display text-xl font-extrabold text-navy-950">Long driveway transformation</h2><p className="mt-2 text-sm text-slate-600">Years of dark surface buildup cleared away.</p></div>
          {[1, 2].map((item) => (
            <div key={item} className="grid aspect-[4/3] place-items-center rounded-[2rem] border-2 border-dashed border-slate-200 bg-slate-50 p-8 text-center">
              <div><p className="font-display text-xl font-extrabold text-navy-950">More transformations coming soon.</p><p className="mt-2 text-sm leading-6 text-slate-500">We are just getting started. New local project photos will be added here.</p></div>
            </div>
          ))}
        </div>
      </section>
      <CTASection />
    </>
  );
}
