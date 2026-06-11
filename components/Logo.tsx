import Image from "next/image";
import Link from "next/link";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="group inline-flex items-center" aria-label="Peach State Pressure Washing home">
      <Image
        src="/images/logo.png"
        alt="Peach State Pressure Washing"
        width={900}
        height={320}
        priority
        className={`h-14 w-auto object-contain transition-transform group-hover:scale-[1.02] ${light ? "brightness-110" : ""}`}
      />
    </Link>
  );
}
