import { ArrowLeft, ArrowRight, CalendarCheck, Check, Ship, ShieldCheck } from "lucide-react";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

type Props = { locale: Locale; t: Dictionary["hero"] };

export default function Hero({ locale, t }: Props) {
  const l = (href: string) => `/${locale}${href}`;
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight;
  const currentStep = 2;

  return (
    <section className="relative isolate overflow-hidden bg-brand-950 text-white">
      {/* Background: gradient, grid, and shipping-lane arcs */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_#19688F_0%,_transparent_55%),radial-gradient(ellipse_at_bottom_left,_#0C4A6F_0%,_transparent_60%)]" />
      <div
        className="absolute inset-0 -z-10 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
      <svg className="absolute inset-0 -z-10 h-full w-full opacity-30" viewBox="0 0 1200 700" preserveAspectRatio="none" aria-hidden>
        <path d="M-50 560 C 300 380, 600 640, 1250 220" fill="none" stroke="#2A86B5" strokeWidth="1.5" strokeDasharray="6 14" className="animate-dash" />
        <path d="M-50 300 C 350 120, 800 420, 1250 80" fill="none" stroke="#A9D2E8" strokeWidth="1" strokeDasharray="4 16" className="animate-dash" />
        <path d="M200 760 C 500 500, 900 600, 1250 460" fill="none" stroke="#D83538" strokeWidth="1" strokeDasharray="4 18" className="animate-dash" />
      </svg>

      <div className="container grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-12 lg:py-28">
        {/* Copy */}
        <div className="animate-fade-up lg:col-span-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-brand-100 backdrop-blur">
            <ShieldCheck className="h-4 w-4 text-accent-500" aria-hidden />
            {t.badge}
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl">
            {t.titleStart}{" "}
            <span className="bg-gradient-to-l from-white via-brand-100 to-brand-200 bg-clip-text text-transparent ltr:bg-gradient-to-r">
              {t.titleHighlight}
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-brand-100/90 sm:text-lg">{t.subtitle}</p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href={l("/contact?type=quote")} className="btn-primary px-7 py-3.5 text-base">
              {t.ctaPrimary}
              <Arrow className="h-5 w-5" aria-hidden />
            </Link>
            <Link href={l("/trade-tools/consultation-request")} className="btn-ghost px-7 py-3.5 text-base">
              <CalendarCheck className="h-5 w-5" aria-hidden />
              {t.ctaSecondary}
            </Link>
          </div>

          <dl className="mt-12 grid max-w-xl grid-cols-3 divide-x divide-white/10 rtl:divide-x-reverse">
            {t.stats.map((s) => (
              <div key={s.label} className="px-3 first:ps-0">
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-2xl font-extrabold text-white sm:text-3xl" dir="ltr">
                  {s.value}
                </dd>
                <dd className="mt-1 text-xs leading-5 text-brand-200 sm:text-sm">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Shipment tracking card */}
        <div className="animate-fade-up lg:col-span-5" style={{ animationDelay: "150ms" }}>
          <div className="relative mx-auto max-w-md">
            <div className="absolute -inset-4 -z-10 rounded-3xl bg-brand-300/20 blur-2xl" aria-hidden />
            <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-6 shadow-2xl backdrop-blur-md">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-bold">{t.card.title}</p>
                  <p className="mt-1 text-xs text-brand-200" dir="ltr">{t.card.ref}</p>
                </div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent-600">
                  <Ship className="h-5 w-5" aria-hidden />
                </span>
              </div>

              {/* Route */}
              <div className="mt-7 flex items-center gap-3">
                <div className="text-center">
                  <span className="mx-auto block h-3 w-3 rounded-full border-2 border-brand-200" />
                  <p className="mt-2 text-xs font-semibold">{t.card.from}</p>
                </div>
                <svg viewBox="0 0 200 40" className="h-10 flex-1 rtl:-scale-x-100" aria-hidden>
                  <path d="M4 32 Q100 -12 196 32" fill="none" stroke="#A9D2E8" strokeOpacity=".35" strokeWidth="2" />
                  <path d="M4 32 Q100 -12 196 32" fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="6 6" className="animate-dash" />
                </svg>
                <div className="text-center">
                  <span className="mx-auto block h-3 w-3 rounded-full bg-accent-600 ring-4 ring-accent-600/30" />
                  <p className="mt-2 text-xs font-semibold">{t.card.to}</p>
                </div>
              </div>

              <p className="mt-5 rounded-lg bg-white/5 px-3 py-2 text-center text-xs text-brand-100" dir="ltr">
                {t.card.incoterm}
              </p>

              {/* Steps */}
              <ol className="mt-6 space-y-3">
                {t.card.steps.map((step, i) => {
                  const done = i < currentStep;
                  const active = i === currentStep;
                  return (
                    <li key={step} className="flex items-center gap-3 text-sm">
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                          done
                            ? "bg-brand-300 text-white"
                            : active
                              ? "bg-accent-600 text-white ring-4 ring-accent-600/25"
                              : "border border-white/20 text-brand-200"
                        }`}
                      >
                        {done ? <Check className="h-3.5 w-3.5" aria-hidden /> : i + 1}
                      </span>
                      <span className={done || active ? "font-semibold text-white" : "text-brand-200"}>{step}</span>
                      {active && (
                        <span className="ms-auto rounded-full bg-accent-600/20 px-2.5 py-0.5 text-[11px] font-semibold text-accent-500">
                          {t.card.status}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
