import { ChevronLeft, ChevronRight, Home } from "lucide-react";
import Link from "next/link";
import type { Locale } from "@/i18n/config";

type Crumb = { label: string; href?: string };
type Props = { locale: Locale; title: string; subtitle?: string; eyebrow?: string; crumbs: Crumb[]; homeLabel: string };

export default function PageHeader({ locale, title, subtitle, eyebrow, crumbs, homeLabel }: Props) {
  const Sep = locale === "ar" ? ChevronLeft : ChevronRight;
  return (
    <section className="relative isolate overflow-hidden bg-brand-950 text-white">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_#19688F_0%,_transparent_60%)]" />
      <div
        className="absolute inset-0 -z-10 opacity-[0.06]"
        style={{
          backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <svg className="absolute inset-0 -z-10 h-full w-full opacity-25" viewBox="0 0 1200 300" preserveAspectRatio="none" aria-hidden>
        <path d="M-20 260 C 300 120, 700 300, 1220 60" fill="none" stroke="#2A86B5" strokeWidth="1.5" strokeDasharray="6 14" className="animate-dash" />
      </svg>
      <div className="container py-14 sm:py-20">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-brand-200">
            <li>
              <Link href={`/${locale}`} className="inline-flex items-center gap-1 hover:text-white">
                <Home className="h-3.5 w-3.5" aria-hidden />
                {homeLabel}
              </Link>
            </li>
            {crumbs.map((c) => (
              <li key={c.label} className="inline-flex items-center gap-1.5">
                <Sep className="h-3.5 w-3.5 opacity-60" aria-hidden />
                {c.href ? (
                  <Link href={`/${locale}${c.href}`} className="hover:text-white">{c.label}</Link>
                ) : (
                  <span aria-current="page" className="text-white">{c.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        {eyebrow && <p className="mt-6 text-sm font-bold uppercase tracking-wider text-accent-500">{eyebrow}</p>}
        <h1 className={`${eyebrow ? "mt-2" : "mt-6"} max-w-4xl text-3xl font-extrabold leading-tight sm:text-5xl`}>{title}</h1>
        {subtitle && <p className="mt-5 max-w-3xl text-base leading-8 text-brand-100/90 sm:text-lg">{subtitle}</p>}
      </div>
    </section>
  );
}
