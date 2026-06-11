import Image from "next/image";

export function BeforeAfter({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <figure className={`relative overflow-hidden rounded-[2rem] bg-slate-100 shadow-soft ${className}`}>
      <Image src={src} alt={alt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
      <figcaption className="absolute inset-x-0 top-0 flex justify-between p-4">
        <span className="rounded-full bg-navy-950/90 px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-white">Before</span>
        <span className="rounded-full bg-peach-500 px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-white">After</span>
      </figcaption>
    </figure>
  );
}
