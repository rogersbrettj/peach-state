import type { Metadata } from "next";
import Link from "next/link";
import { CTASection } from "@/components/CTASection";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Customer Reviews",
  description: "Read customer feedback and follow Peach State Pressure Washing as we serve more local concrete cleaning customers.",
};

export default function ReviewsPage() {
  return (
    <>
      <PageHero eyebrow="Local feedback" title="We are earning our reputation one driveway at a time." description="Peach State Pressure Washing is a growing local business. More verified customer feedback will be added as we complete new projects." />
      <section className="px-5 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-5xl">
          <div className="rounded-[2.5rem] bg-navy-950 px-6 py-14 text-center text-white sm:px-12">
            <div className="text-3xl tracking-[.25em] text-peach-300">★★★★★</div>
            <h2 className="mt-6 font-display text-3xl font-black">More local reviews coming soon.</h2>
            <p className="mx-auto mt-4 max-w-xl leading-7 text-slate-300">We will never fill this page with invented customer stories. As real homeowners share their experience, their feedback will appear here.</p>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {[
              ["Recently worked with us?", "Your feedback helps a young local business grow and helps neighbors know what to expect."],
              ["Considering a project?", "Ask us for recent project photos or references when you request your free quote."],
            ].map(([title, text]) => (
              <div key={title} className="rounded-[1.75rem] border border-slate-200 p-7"><h3 className="font-display text-xl font-extrabold text-navy-950">{title}</h3><p className="mt-3 text-sm leading-6 text-slate-600">{text}</p><Link href="/contact" className="mt-5 inline-block text-sm font-extrabold text-peach-600">Get in touch →</Link></div>
            ))}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
