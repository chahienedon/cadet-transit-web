import { partners } from "@/content/partners";

type Props = { eyebrow: string; title: string };

// Scrolling band of client logos shown above the footer on every page.
// With reduced motion the duplicate row is dropped and the logos wrap instead.
export default function PartnersBand({ eyebrow, title }: Props) {
  const row = (hidden: boolean) => (
    <ul
      className={`flex shrink-0 items-center gap-5 pe-5 motion-reduce:w-full motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:pe-0 ${hidden ? "motion-reduce:hidden" : ""}`}
      aria-hidden={hidden || undefined}
    >
      {partners.map((p) => (
        <li
          key={p.name}
          className="flex h-24 w-44 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-3 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-md"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.logo} alt={hidden ? "" : p.name} title={p.name} loading="lazy" className="max-h-16 max-w-full object-contain" />
        </li>
      ))}
    </ul>
  );

  return (
    <section className="border-t border-slate-200 bg-slate-50 py-12" aria-label={title}>
      <div className="container text-center">
        <p className="text-sm font-bold uppercase tracking-wider text-accent-600">{eyebrow}</p>
        <h2 className="mt-2 text-xl font-extrabold text-brand-900 sm:text-2xl">{title}</h2>
      </div>
      <div
        dir="ltr"
        className="group relative mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_6%,#000_94%,transparent)] motion-reduce:container motion-reduce:[mask-image:none]"
      >
        <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:animate-none">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </section>
  );
}
