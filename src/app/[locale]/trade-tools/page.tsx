import { ArrowLeft, ArrowRight, BookOpenCheck, Calculator, CheckSquare, Library, MessageSquareText, PackageSearch } from "lucide-react";
import Link from "next/link";
import FinalCta from "@/components/FinalCta";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import { tools } from "@/content/tools";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata, resolveLocale, type LocaleParams } from "@/lib/page";

const icons = { calculator: Calculator, tracking: PackageSearch, incoterms: BookOpenCheck, checklist: CheckSquare, glossary: Library, consultation: MessageSquareText };

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = tools[locale].hub;
  return pageMetadata(locale, "/trade-tools", t.metaTitle, t.metaDescription);
}

export default async function ToolsHub({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = tools[locale].hub;
  const d = getDictionary(locale);
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight;

  return (
    <>
      <PageHeader locale={locale} homeLabel={d.nav.home} crumbs={[{ label: d.nav.tools }]} title={t.title} subtitle={t.subtitle} />
      <section className="py-20 sm:py-24">
        <div className="container grid gap-6 md:grid-cols-2">
          {t.cards.map((c, i) => {
            const Icon = icons[c.key];
            return (
              <Reveal key={c.href} delay={(i % 2) * 100} className="h-full">
                <Link href={`/${locale}${c.href}`} className="group flex h-full gap-5 rounded-2xl border border-slate-200 bg-white p-8 transition hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-900/5">
                  <span className={`inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-xl text-white ${i % 2 ? "bg-accent-600" : "bg-brand-gradient"}`}>
                    <Icon className="h-7 w-7" aria-hidden />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-xl font-bold text-brand-900">{c.title}</span>
                    <span className="mt-2 text-sm leading-7 text-slate-600">{c.text}</span>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-bold text-brand-500 group-hover:text-accent-600">
                      {t.open}
                      <Arrow className="h-4 w-4" aria-hidden />
                    </span>
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>
      <FinalCta locale={locale} t={d.finalCta} />
    </>
  );
}
