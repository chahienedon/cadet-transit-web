import { ArrowLeft, ArrowRight, FileText, MapPin, Timer } from "lucide-react";
import Link from "next/link";
import { offer } from "@/content/offer";
import type { Locale } from "@/i18n/config";
import Reveal from "./Reveal";

// Home-page spotlight for the service offer, linking to /offer.
export default function OfferHighlight({ locale }: { locale: Locale }) {
  const t = offer[locale];
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight;

  return (
    <section className="py-16 sm:py-20">
      <div className="container">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-brand-950 text-white shadow-xl shadow-brand-900/20">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_10%,_#19688F_0%,_transparent_50%),radial-gradient(circle_at_10%_100%,_#D8353840_0%,_transparent_40%)]" aria-hidden />
            <div className="relative grid gap-10 p-7 sm:p-10 lg:grid-cols-5 lg:gap-12 lg:p-14">
              <div className="lg:col-span-3">
                <p className="inline-flex items-center gap-2 rounded-full bg-accent-600 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider">
                  <FileText className="h-3.5 w-3.5" aria-hidden />
                  {t.home.eyebrow}
                </p>
                <h2 className="mt-5 text-2xl font-extrabold leading-tight sm:text-4xl">{t.home.title}</h2>
                <p className="mt-5 max-w-2xl text-base leading-8 text-brand-100">{t.home.text}</p>
                <ul className="mt-6 space-y-2 text-sm text-brand-100">
                  <li className="flex items-start gap-2">
                    <MapPin className="mt-1 h-4 w-4 shrink-0 text-accent-500" aria-hidden />
                    {t.location.items[0].text}
                  </li>
                  <li className="flex items-start gap-2">
                    <Timer className="mt-1 h-4 w-4 shrink-0 text-accent-500" aria-hidden />
                    {t.delay.note}
                  </li>
                </ul>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link href={`/${locale}/offer`} className="btn-primary px-6 py-3.5 text-base">
                    {t.home.cta}
                    <Arrow className="h-5 w-5" aria-hidden />
                  </Link>
                  <Link href={`/${locale}/trade-tools/consultation-request`} className="btn-ghost px-6 py-3.5 text-base">
                    {t.home.secondary}
                  </Link>
                </div>
              </div>

              <dl className="grid grid-cols-2 gap-px self-center overflow-hidden rounded-2xl bg-white/10 lg:col-span-2">
                {t.highlights.map((h) => (
                  <div key={h.label} className="flex flex-col-reverse bg-brand-950/80 p-5 text-center sm:p-6">
                    <dt className="mt-2 text-xs leading-5 text-brand-200 sm:text-sm">{h.label}</dt>
                    <dd className="text-3xl font-extrabold text-white sm:text-4xl" dir="ltr">{h.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
