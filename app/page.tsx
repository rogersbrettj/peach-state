import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BeforeAfter } from "@/components/BeforeAfter";
import { CTASection } from "@/components/CTASection";
import { FAQAccordion } from "@/components/FAQAccordion";
import { ArrowIcon, CheckIcon, PhoneIcon, SparkleIcon } from "@/components/Icons";
import { ServiceCard } from "@/components/ServiceCard";
import { faqs, phoneDisplay, phoneHref, serviceAreas, services } from "@/data/site";

export const metadata: Metadata = {
  title: "Concrete Pressure Washing in Peachtree City, GA",
  description:
    "Brighten driveways, sidewalks, patios, and walkways with local concrete pressure washing in Peachtree City and nearby communities. Free quotes.",
};

const benefits = [
  ["Local & college-owned", "Friendly owner-operated service with roots in the community."],
  ["3+ years of experience", "Careful concrete cleaning backed by hands-on experience."],
  ["Professional equipment", "A Westinghouse 3800 PSI setup built for a consistent clean."],
  ["Straightforward pricing", "Free quotes, honest recommendations, and some of our best launch pricing."],
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-skywash via-white to-peach-50 px-5 pb-16 pt-12 sm:pt-16 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="absolute left-[45%] top-10 h-72 w-72 rounded-full bg-cyan-200/30 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.02fr_.98fr]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-peach-200 bg-white px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-peach-700 shadow-sm">
              <SparkleIcon className="h-4 w-4" /> Local. College-owned. Ready to work.
            </div>
            <h1 className="mt-6 max-w-3xl font-display text-5xl font-black leading-[1.02] tracking-[-0.05em] text-navy-950 sm:text-6xl lg:text-[4.7rem]">
              Brighten up your <span className="text-peach-500">concrete.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              Professional pressure washing for driveways, sidewalks, patios, and walkways across Peachtree City and nearby communities.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="btn-primary">Get a Free Quote <ArrowIcon /></Link>
              <a href={phoneHref} className="btn-secondary"><PhoneIcon /> Call or Text Now</a>
            </div>
            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-sm font-bold text-slate-600">
              {["Free quotes", "Honest pricing", "Professional equipment"].map((item) => (
                <span key={item} className="inline-flex items-center gap-2"><CheckIcon className="h-4 w-4 text-emerald-500" />{item}</span>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-5 rotate-2 rounded-[2.5rem] bg-peach-200/60" />
            <BeforeAfter
              src="/images/driveway-wide.jpg"
              alt="Dirty concrete driveway before pressure washing and bright driveway after cleaning"
              className="relative aspect-[4/3]"
            />
            <div className="absolute -bottom-6 left-4 right-4 rounded-2xl bg-white p-4 shadow-soft sm:left-auto sm:right-6 sm:w-72">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-mintwash text-emerald-600"><CheckIcon /></span>
                <div><p className="font-display text-sm font-extrabold text-navy-950">The difference is clear.</p><p className="mt-0.5 text-xs text-slate-500">Real local concrete transformation</p></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-peach-200 bg-peach-500 px-5 py-5 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <p className="font-display text-lg font-extrabold">Save $100 as one of our first customers.</p>
          <Link href="/contact" className="inline-flex items-center gap-2 text-sm font-extrabold underline underline-offset-4">Claim the launch offer <ArrowIcon /></Link>
        </div>
      </section>

      <section className="px-5 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <span className="eyebrow">Concrete is our specialty</span>
            <h2 className="section-title mt-4">A cleaner welcome, from the ground up.</h2>
            <p className="section-copy mt-5">We focus on the concrete surfaces that shape your home&apos;s first impression.</p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 5).map((service) => <ServiceCard key={service.title} {...service} />)}
            <div className="flex min-h-64 flex-col justify-between rounded-[1.75rem] bg-navy-950 p-7 text-white">
              <div>
                <span className="eyebrow !text-peach-300">Not sure what you need?</span>
                <h3 className="mt-4 font-display text-2xl font-extrabold">Send a photo. We&apos;ll take a look.</h3>
              </div>
              <a href={phoneHref} className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-white"><PhoneIcon /> Text {phoneDisplay}</a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-skywash px-5 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <BeforeAfter
            src="/images/driveway-tall.jpg"
            alt="Long residential concrete driveway before and after pressure washing"
            className="aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5]"
          />
          <div>
            <span className="eyebrow">Why Peach State</span>
            <h2 className="section-title mt-4">Hard-working service. Refreshingly simple.</h2>
            <p className="section-copy mt-5">You deserve clear communication, careful work, and a driveway that looks dramatically better when we leave.</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {benefits.map(([title, text]) => (
                <div key={title} className="rounded-2xl bg-white p-5 shadow-card">
                  <CheckIcon className="h-5 w-5 text-peach-500" />
                  <h3 className="mt-3 font-display font-extrabold text-navy-950">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                </div>
              ))}
            </div>
            <Link href="/about" className="btn-secondary mt-8">Meet the team <ArrowIcon /></Link>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl text-center">
          <span className="eyebrow">Three easy steps</span>
          <h2 className="section-title mt-4">From dingy to clean without the runaround.</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              ["01", "Request a free quote", "Tell us what you would like cleaned and where you are located."],
              ["02", "We clean your concrete", "We arrive with professional equipment and get to work."],
              ["03", "Enjoy the fresh look", "Step back and enjoy brighter concrete and stronger curb appeal."],
            ].map(([number, title, text]) => (
              <div key={number} className="relative rounded-[2rem] border border-slate-200 p-7 text-left">
                <span className="font-display text-5xl font-black text-peach-100">{number}</span>
                <h3 className="mt-4 font-display text-xl font-extrabold text-navy-950">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-peach-50 px-5 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[.75fr_1.25fr]">
            <div>
              <span className="eyebrow">Local questions, answered</span>
              <h2 className="section-title mt-4">Good to know before we get started.</h2>
              <p className="section-copy mt-5">We keep the process straightforward. Here are a few of the things homeowners ask most.</p>
              <Link href="/faq" className="btn-secondary mt-7">View all FAQs</Link>
            </div>
            <FAQAccordion items={faqs.slice(0, 4)} />
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white px-5 py-10 lg:px-8">
        <div className="mx-auto max-w-7xl text-center">
          <p className="eyebrow">Proudly serving</p>
          <div className="mt-5 flex flex-wrap justify-center gap-2.5">
            {serviceAreas.map((area) => <span key={area} className="rounded-full bg-skywash px-4 py-2 text-sm font-bold text-navy-950">{area}, GA</span>)}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
