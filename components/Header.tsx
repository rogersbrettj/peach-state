"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { phoneDisplay, phoneHref } from "@/data/site";
import { CloseIcon, MenuIcon, PhoneIcon } from "./Icons";
import { Logo } from "./Logo";

const links = [
  ["Services", "/services"],
  ["Gallery", "/gallery"],
  ["About", "/about"],
  ["Reviews", "/reviews"],
  ["FAQ", "/faq"],
  ["Contact", "/contact"],
];

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <div className="bg-navy-950 px-4 py-2 text-center text-xs font-semibold text-white sm:text-sm">
        <span className="text-peach-300">Limited launch offer:</span> Save $100 as one of our first customers.
      </div>
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
          <Logo />
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
            {links.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className={`text-sm font-bold transition-colors hover:text-peach-600 ${pathname === href ? "text-peach-600" : "text-slate-600"}`}
              >
                {label}
              </Link>
            ))}
          </nav>
          <div className="hidden items-center gap-3 lg:flex">
            <a href={phoneHref} className="inline-flex items-center gap-2 text-sm font-extrabold text-navy-950">
              <PhoneIcon className="h-4 w-4 text-peach-500" />
              {phoneDisplay}
            </a>
            <Link href="/contact" className="btn-primary !px-5 !py-3">
              Get a Free Quote
            </Link>
          </div>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="grid h-11 w-11 place-items-center rounded-full bg-slate-100 text-navy-950 lg:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
        {open && (
          <nav className="border-t border-slate-100 bg-white px-5 pb-6 pt-3 lg:hidden" aria-label="Mobile navigation">
            <div className="mx-auto flex max-w-7xl flex-col">
              {links.map(([label, href]) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className="border-b border-slate-100 py-3.5 text-base font-bold text-navy-950"
                >
                  {label}
                </Link>
              ))}
              <div className="mt-5 grid grid-cols-2 gap-3">
                <a href={phoneHref} className="btn-secondary">
                  Call Now
                </a>
                <Link href="/contact" onClick={() => setOpen(false)} className="btn-primary">
                  Free Quote
                </Link>
              </div>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
