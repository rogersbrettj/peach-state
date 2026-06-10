import Link from "next/link";
import { phoneDisplay, phoneHref } from "@/data/site";
import { PhoneIcon } from "./Icons";

export function CTASection() {
  return (
    <section className="px-5 py-16 lg:px-8 lg:py-24">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-navy-950 px-6 py-14 text-center text-white sm:px-12 lg:py-20">
        <div className="absolute -left-16 -top-24 h-72 w-72 rounded-full bg-peach-500/20 blur-3xl" />
        <div className="absolute -bottom-28 -right-12 h-72 w-72 rounded-full bg-cyan-400/15 blur-3xl" />
        <div className="relative mx-auto max-w-3xl">
          <span className="eyebrow !text-peach-300">A brighter driveway starts here</span>
          <h2 className="mt-4 font-display text-3xl font-black tracking-tight sm:text-5xl">Ready to love the look of your concrete again?</h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-slate-300">Request your free quote today and ask about saving $100 as one of our first customers.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/contact" className="btn-primary">Get a Free Quote</Link>
            <a href={phoneHref} className="btn-light"><PhoneIcon /> Call or Text {phoneDisplay}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
