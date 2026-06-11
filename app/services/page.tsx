import type { Metadata } from "next";
import Link from "next/link";
import { CTASection } from "@/components/CTASection";
import { CheckIcon } from "@/components/Icons";
import { PageHero } from "@/components/PageHero";
import { ServiceCard } from "@/components/ServiceCard";
import { services } from "@/data/site";

export const metadata: Metadata = {
  title: "Concrete Cleaning Services",
  description: "Driveway, sidewalk, patio, walkway, and concrete pressure washing in Peachtree City, GA and nearby communities.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Concrete pressure washing" title="One specialty. A noticeably cleaner result." description="We focus exclusively on concrete cleaning, using professional equipment to lift dirt, algae, mildew, and years of surface buildup." />
      <section className="px-5 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => <ServiceCard key={service.title} {...service} />)}
          </div>
        </div>
      </section>
      <section className="bg-navy-950 px-5 py-16 text-white lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
          <div>
            <span className="eyebrow !text-peach-300">What professional cleaning helps remove</span>
            <h2 className="mt-4 font-display text-3xl font-black tracking-tight sm:text-5xl">Bring back the brighter side of your concrete.</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {["Ground-in dirt", "Algae and mildew", "Organic buildup", "Tire marks", "Weather staining", "General discoloration"].map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 font-bold text-slate-200">
                <CheckIcon className="text-peach-300" /> {item}
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="px-5 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-5xl gap-8 rounded-[2.5rem] bg-peach-50 p-8 sm:p-12 lg:grid-cols-[1fr_auto] lg:items-center">
          <div><span className="eyebrow">A quick note</span><h2 className="mt-3 font-display text-2xl font-extrabold text-navy-950 sm:text-3xl">We clean concrete only.</h2><p className="mt-3 leading-7 text-slate-600">That focused service means no roof washing, house washing, gutters, decks, fences, or soft washing. If it is concrete, let&apos;s talk.</p></div>
          <Link href="/contact" className="btn-primary">Request Your Quote</Link>
        </div>
      </section>
      <CTASection />
    </>
  );
}
