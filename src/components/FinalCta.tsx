import { CalendarCheck, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { site } from "@/lib/site";
import Reveal from "./Reveal";

export default function FinalCta({ locale, t }: { locale: Locale; t: Dictionary["finalCta"] }) {
  return (
    <section className="py-20 sm:py-24">
      <div className="container">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-brand-950 px-6 py-14 text-center text-white sm:px-12 sm:py-16">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,_#19688F_0%,_transparent_45%),radial-gradient(circle_at_80%_90%,_#D8353833_0%,_transparent_40%)]" aria-hidden />
            <div className="relative mx-auto max-w-3xl">
              <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl">{t.title}</h2>
              <p className="mt-5 text-base leading-8 text-brand-100 sm:text-lg">{t.text}</p>
              <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                <Link href={`/${locale}/trade-tools/consultation-request`} className="btn-primary px-7 py-3.5 text-base">
                  <CalendarCheck className="h-5 w-5" aria-hidden />
                  {t.primary}
                </Link>
                <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn bg-[#25D366] px-7 py-3.5 text-base text-white hover:brightness-110">
                  <MessageCircle className="h-5 w-5" aria-hidden />
                  {t.whatsapp}
                </a>
                <a href={`tel:${site.phoneIntl}`} className="btn-ghost px-7 py-3.5 text-base">
                  <Phone className="h-5 w-5" aria-hidden />
                  <span dir="ltr">{site.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
