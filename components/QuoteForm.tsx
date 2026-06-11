"use client";

import { FormEvent, useState } from "react";

export function QuoteForm() {
  const [state, setState] = useState<"idle" | "sending" | "success" | "error" | "unconfigured">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const endpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;
    if (!endpoint || endpoint.includes("your-form-id")) {
      setState("unconfigured");
      return;
    }

    setState("sending");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error("Submission failed");
      form.reset();
      setState("success");
    } catch {
      setState("error");
    }
  }

  if (state === "success") {
    return (
      <div className="grid min-h-[420px] place-items-center rounded-[2rem] bg-mintwash p-8 text-center">
        <div>
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-500 text-3xl text-white">✓</div>
          <h2 className="mt-6 font-display text-2xl font-extrabold text-navy-950">Thanks!</h2>
          <p className="mt-3 max-w-sm text-slate-600">We received your quote request and will reach out soon.</p>
          <button onClick={() => setState("idle")} className="mt-6 text-sm font-extrabold text-peach-600">Send another request</button>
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
          <input name="name" required className={inputClass} placeholder="Your name" />
        </label>
        <label className="text-sm font-bold text-navy-950">
          Email *
          <input name="email" type="email" required className={inputClass} placeholder="you@example.com" />
        </label>
        <label className="text-sm font-bold text-navy-950">
          Phone number <span className="font-normal text-slate-400">(optional)</span>
          <input name="phone" type="tel" className={inputClass} placeholder="(555) 555-5555" />
        </label>
        <label className="text-sm font-bold text-navy-950">
          Service address *
          <input name="address" required className={inputClass} placeholder="Street, city, ZIP" />
        </label>
      </div>
      <label className="mt-5 block text-sm font-bold text-navy-950">
        Tell us about your concrete *
        <textarea name="message" required rows={5} className={inputClass} placeholder="Driveway, sidewalk, approximate size, visible stains..." />
      </label>
      <input type="hidden" name="_subject" value="New quote request from Peach State Pressure Washing website" />
      <button type="submit" disabled={state === "sending"} className="btn-primary mt-6 w-full disabled:opacity-60">
        {state === "sending" ? "Sending..." : "Request Your Free Quote"}
      </button>
      {state === "error" && <p className="mt-4 text-center text-sm font-semibold text-red-600">Something went wrong. Please call or text us instead.</p>}
      {state === "unconfigured" && <p className="mt-4 text-center text-sm font-semibold text-amber-700">Online requests are not connected yet. Please call or text (703) 687-7551.</p>}
      <p className="mt-4 text-center text-xs leading-5 text-slate-400">No pressure. No spam. Just a straightforward quote from a local team.</p>
    </form>
  );
}
