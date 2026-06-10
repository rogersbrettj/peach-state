import Link from "next/link";
import { SparkleIcon } from "./Icons";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="group inline-flex items-center gap-2.5" aria-label="Peach State Pressure Washing home">
      <span className="grid h-10 w-10 place-items-center rounded-full bg-peach-500 text-white shadow-sm transition-transform group-hover:-rotate-6">
        <SparkleIcon className="h-5 w-5" />
      </span>
      <span className={`font-display text-[15px] font-extrabold leading-[1.05] tracking-tight ${light ? "text-white" : "text-navy-950"}`}>
        Peach State
        <span className={`block text-[10px] font-bold uppercase tracking-[0.18em] ${light ? "text-peach-200" : "text-peach-600"}`}>
          Pressure Washing
        </span>
      </span>
    </Link>
  );
}
