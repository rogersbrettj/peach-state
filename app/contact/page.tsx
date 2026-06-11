import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { QuoteForm } from "@/components/QuoteForm";
import { PhoneIcon } from "@/components/Icons";
import { phoneDisplay, phoneHref, serviceAreas, textHref } from "@/data/site";

export const metadata: Metadata = {
  title: "Get a Free Concrete Cleaning Quote",
  description: "Request a free concrete pressure washing quote in Peachtree City, Sharpsburg, Senoia, Fayetteville, Brooks, or Tyrone.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Free, no-pressure quote" title="Tell us what needs a fresh start." description="Share a few details about your driveway, sidewalk, patio, or walkway. We will follow up with clear pricing." />
      <section className="bg-slate-50 px-5 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.75fr_1.25fr]">
          <aside>
            <span className="eyebrow">Call, text, or send the form</span>
            <h2 className="mt-4 font-display text-3xl font-black text-navy-950">We make getting a quote easy.</h2>
            <p className="mt-4 leading-7 text-slate-600">Photos are helpful. Text them over with your address and the surfaces you want cleaned.</p>
            <div className="mt-7 space-y-4">
              <a href={phoneHref} className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-card"><span className="grid h-11 w-11 place-items-center rounded-full bg-peach-50 text-peach-600"><PhoneIcon /></span><span><span className="block text-xs font-bold uppercase tracking-wider text-slate-400">Call us</span><span className="font-display text-lg font-extrabold text-navy-950">{phoneDisplay}</span></span></a>
              <a href={textHref} className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-card"><span className="grid h-11 w-11 place-items-center rounded-full bg-skywash text-cyan-700">✦</span><span><span className="block text-xs font-bold uppercase tracking-wider text-slate-400">Text photos</span><span className="font-display text-lg font-extrabold text-navy-950">Send us a message</span></span></a>
            </div>
            <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="font-display font-extrabold text-navy-950">Service areas</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{serviceAreas.join(", ")}, and nearby communities.</p>
              <h3 className="mt-6 font-display font-extrabold text-navy-950">Business hours</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">Monday–Saturday: 8:00 AM–6:00 PM<br />Sunday: By appointment</p>
            </div>
          </aside>
          <QuoteForm />
        </div>
      </section>
      <section className="px-5 py-16 lg:px-8">
        <div className="mx-auto grid min-h-80 max-w-7xl place-items-center overflow-hidden rounded-[2rem] bg-skywash p-8 text-center">
          <div><span className="eyebrow">Serving southern Metro Atlanta</span><h2 className="mt-4 font-display text-3xl font-black text-navy-950">Peachtree City to Senoia and beyond.</h2><p className="mx-auto mt-4 max-w-xl leading-7 text-slate-600">We travel throughout our local service area for residential concrete cleaning. Send your address and we will confirm availability.</p></div>
        </div>
      </section>
    </>
  );
}
