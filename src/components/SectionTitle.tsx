type Props = { eyebrow?: string; title: string; subtitle?: string; center?: boolean; tone?: "light" | "dark" };

export default function SectionTitle({ eyebrow, title, subtitle, center = false, tone = "light" }: Props) {
  const dark = tone === "dark";
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow && <p className={`text-sm font-bold uppercase tracking-wider ${dark ? "text-accent-500" : "text-accent-600"}`}>{eyebrow}</p>}
      <h2 className={`mt-3 text-3xl font-extrabold leading-tight sm:text-4xl ${dark ? "text-white" : "text-brand-900"}`}>{title}</h2>
      {subtitle && <p className={`mt-5 text-base leading-8 sm:text-lg ${dark ? "text-brand-100" : "text-slate-600"}`}>{subtitle}</p>}
    </div>
  );
}
