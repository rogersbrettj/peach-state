import { ArrowIcon, SparkleIcon } from "./Icons";
import Link from "next/link";

export function ServiceCard({ title, description }: { title: string; description: string }) {
  return (
    <article className="group rounded-[1.75rem] border border-slate-200 bg-white p-7 shadow-card transition hover:-translate-y-1 hover:border-peach-200">
      <div className="grid h-12 w-12 place-items-center rounded-2xl bg-peach-50 text-peach-600 transition group-hover:bg-peach-500 group-hover:text-white">
        <SparkleIcon />
      </div>
      <h3 className="mt-6 font-display text-xl font-extrabold text-navy-950">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
      <Link href="/contact" className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-peach-600">
        Get a quote <ArrowIcon />
      </Link>
    </article>
  );
}
