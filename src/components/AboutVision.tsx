import { Eye, Target } from "lucide-react";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import AboutVisual from "./AboutVisual";
import Reveal from "./Reveal";

export default function AboutVision({ locale, t }: { locale: Locale; t: Dictionary["about"] }) {
  return (
    <section className="overflow-hidden py-20 sm:py-24">
      <div className="container grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <AboutVisual badge={t.badge} />
        </Reveal>

        <div>
          <Reveal>
            <p className="text-sm font-bold uppercase tracking-wider text-accent-600">{t.eyebrow}</p>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight text-brand-900 sm:text-4xl">{t.title}</h2>
          </Reveal>
          <div className="mt-8 space-y-5">
            {[
              { Icon: Eye, title: t.visionTitle, text: t.vision },
              { Icon: Target, title: t.missionTitle, text: t.mission },
            ].map(({ Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 120}>
                <div className="flex gap-4 rounded-2xl border border-slate-200 p-6">
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-500">
                    <Icon className="h-6 w-6" aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-brand-900">{title}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">{text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={240}>
            <Link href={`/${locale}/about`} className="btn-outline mt-8">
              {t.cta}
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
