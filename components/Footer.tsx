import Link from "next/link";
import { phoneDisplay, phoneHref, serviceAreas } from "@/data/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-navy-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="sm:col-span-2 lg:col-span-1">
          <Logo light />
          <p className="mt-5 max-w-xs text-sm leading-6 text-slate-300">
            Friendly, professional concrete pressure washing from a local college-owned team.
          </p>
          <a href={phoneHref} className="mt-5 inline-block font-extrabold text-peach-300">
            {phoneDisplay}
          </a>
        </div>
        <div>
          <h2 className="font-display text-sm font-extrabold uppercase tracking-widest">Explore</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
            {[
              ["Services", "/services"],
              ["Gallery", "/gallery"],
              ["About Us", "/about"],
              ["Reviews", "/reviews"],
              ["FAQs", "/faq"],
              ["Get a Quote", "/contact"],
            ].map(([label, href]) => (
              <li key={href}><Link href={href} className="hover:text-white">{label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-sm font-extrabold uppercase tracking-widest">What We Clean</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
            <li>Driveways</li><li>Sidewalks</li><li>Patios</li><li>Walkways</li><li>Concrete surfaces</li>
          </ul>
        </div>
        <div>
          <h2 className="font-display text-sm font-extrabold uppercase tracking-widest">Service Area</h2>
          <p className="mt-4 text-sm leading-7 text-slate-300">
            {serviceAreas.join(" · ")}
          </p>
          <p className="mt-5 text-xs leading-5 text-slate-400">Serving southern Metro Atlanta and nearby communities.</p>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-5 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} Peach State Pressure Washing. All rights reserved.
      </div>
    </footer>
  );
}
