import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CTASection } from "@/components/CTASection";
import { CheckIcon } from "@/components/Icons";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "About Our Local Team",
  description: "Meet the local college-owned team behind Peach State Pressure Washing and our concrete-first approach.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="Meet Peach State" title="Local service built on hard work and a handshake." description="We are a college-owned, owner-operated team focused on giving local homeowners excellent concrete cleaning at honest prices." />
      <section className="px-5 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-slate-100 shadow-soft sm:aspect-[5/4] lg:aspect-[4/5]">
            <Image src="/images/team.jpg" alt="The owner-operator team behind Peach State Pressure Washing" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
          </div>
          <div>
            <span className="eyebrow">The people behind the work</span>
            <h2 className="section-title mt-4">Friendly faces. Serious about clean concrete.</h2>
            <p className="section-copy mt-5">Peach State Pressure Washing is managed by a local owner/operator team. Kaden handles the pressure washing work with professional equipment and more than three years of hands-on experience.</p>
            <p className="mt-5 leading-7 text-slate-600">We started with a simple idea: homeowners should be able to get reliable communication, straightforward pricing, and excellent work without a complicated sales process.</p>
            <div className="mt-7 space-y-3">
              {["Locally owned and operated", "College-owned business", "Professional Westinghouse 3800 PSI equipment", "Focused exclusively on concrete cleaning"].map((item) => (
                <div key={item} className="flex items-center gap-3 font-bold text-navy-950"><span className="grid h-8 w-8 place-items-center rounded-full bg-peach-50 text-peach-600"><CheckIcon className="h-4 w-4" /></span>{item}</div>
              ))}
            </div>
            <Link href="/contact" className="btn-primary mt-8">Work With Our Team</Link>
          </div>
        </div>
      </section>
      <section className="bg-mintwash px-5 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl text-center">
          <span className="eyebrow">What matters to us</span>
          <h2 className="section-title mt-4">Small-business service you can feel good about.</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[["Honest pricing", "Clear quotes based on the real scope of your concrete cleaning project."], ["Reliable communication", "Friendly updates and straightforward scheduling from the people doing the work."], ["Pride in the result", "Careful work that helps your home feel cleaner, brighter, and better cared for."]].map(([title, text]) => (
              <article key={title} className="rounded-[1.75rem] bg-white p-7 text-left shadow-card"><h3 className="font-display text-xl font-extrabold text-navy-950">{title}</h3><p className="mt-3 text-sm leading-6 text-slate-600">{text}</p></article>
            ))}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
