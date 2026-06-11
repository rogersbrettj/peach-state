"use client";

import { useForm, ValidationError } from "@formspree/react";

export default function QuoteForm() {
  const [state, handleSubmit] = useForm("maqzdgeq");

  if (state.succeeded) {
    return (
      <div className="grid min-h-[420px] place-items-center rounded-[2rem] bg-mintwash p-8 text-center">
        <div>
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-500 text-3xl text-white">✓</div>
          <h2 className="mt-6 font-display text-2xl font-extrabold text-navy-950">Quote request received!</h2>
          <p className="mt-3 max-w-sm text-slate-600">
            Thanks for reaching out to Peach State Pressure Washing. We&apos;ll contact you soon about your free quote.
          </p>
        </div>
      </div>
    );
  }

  const inputClass = "mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm text-navy-950 outline-none transition placeholder:text-slate-400 focus:border-peach-400 focus:ring-4 focus:ring-peach-100";

  return (
    <form onSubmit={handleSubmit} className="rounded-[2rem] bg-white p-6 shadow-soft sm:p-9">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-bold text-navy-950">
          Name *
          <input id="name" name="name" type="text" required className={inputClass} placeholder="Your name" />
          <ValidationError field="name" errors={state.errors} />
        </label>
        <label className="text-sm font-bold text-navy-950">
          Email *
          <input id="email" name="email" type="email" required className={inputClass} placeholder="you@example.com" />
          <ValidationError field="email" errors={state.errors} />
        </label>
        <label className="text-sm font-bold text-navy-950">
          Phone number <span className="font-normal text-slate-400">(optional)</span>
          <input id="phone" name="phone" type="tel" className={inputClass} placeholder="(555) 555-5555" />
          <ValidationError field="phone" errors={state.errors} />
        </label>
        <label className="text-sm font-bold text-navy-950">
          Service address *
          <input id="address" name="service_address" type="text" required className={inputClass} placeholder="Street, city, ZIP" />
          <ValidationError field="service_address" errors={state.errors} />
        </label>
      </div>
      <label className="mt-5 block text-sm font-bold text-navy-950">
        Tell us about your concrete *
        <textarea id="message" name="message" required rows={5} className={inputClass} placeholder="Driveway, sidewalk, approximate size, visible stains..." />
        <ValidationError field="message" errors={state.errors} />
      </label>
      <input type="hidden" name="business" value="Peach State Pressure Washing" />
      <input type="hidden" name="lead_source" value="Website quote form" />
      <button type="submit" disabled={state.submitting} className="btn-primary mt-6 w-full disabled:opacity-60">
        {state.submitting ? "Sending..." : "Request Your Free Quote"}
      </button>
      <ValidationError errors={state.errors} />
      <p className="mt-4 text-center text-xs leading-5 text-slate-400">No pressure. No spam. Just a straightforward quote from a local team.</p>
    </form>
  );
}
