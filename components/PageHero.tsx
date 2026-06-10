export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="relative overflow-hidden bg-skywash px-5 py-16 sm:py-20 lg:px-8 lg:py-24">
      <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-peach-200/40 blur-3xl" />
      <div className="relative mx-auto max-w-4xl text-center">
        <span className="eyebrow">{eyebrow}</span>
        <h1 className="mt-5 font-display text-4xl font-black tracking-[-0.035em] text-navy-950 sm:text-6xl">{title}</h1>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">{description}</p>
      </div>
    </section>
  );
}
