import { CheckCircle2, Lock } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import RequestForm from "@/components/RequestForm";
import { consultationPage } from "@/content/forms";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata, resolveLocale, type LocaleParams } from "@/lib/page";
import { site } from "@/lib/site";

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = consultationPage[locale].meta;
  return pageMetadata(locale, "/trade-tools/consultation-request", t.title, t.description);
}

export default async function ConsultationPage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = consultationPage[locale];
  const d = getDictionary(locale);
  return (
    <>
      <PageHeader locale={locale} homeLabel={d.nav.home} crumbs={[{ label: d.nav.tools, href: "/trade-tools" }, { label: t.meta.title }]} title={t.title} subtitle={t.subtitle} />
      <section className="bg-slate-50 py-14 sm:py-20">
        <div className="container grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <RequestForm locale={locale} variant="consultation" />
          </div>
          <aside className="h-fit space-y-5 lg:sticky lg:top-28">
            <div className="rounded-2xl bg-brand-950 p-7 text-white">
              <h2 className="text-lg font-bold">{t.whyTitle}</h2>
              <ol className="mt-5 space-y-4">
                {t.why.map((w, i) => (
                  <li key={w} className="flex gap-3 text-sm leading-6 text-brand-100">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-600 text-xs font-bold text-white" dir="ltr">{i + 1}</span>
                    {w}
                  </li>
                ))}
              </ol>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm">
              <p className="flex items-center gap-2 font-semibold text-brand-900"><Lock className="h-4 w-4 text-brand-300" aria-hidden />{t.privacy}</p>
              <p className="mt-4 flex items-center gap-2 text-slate-600"><CheckCircle2 className="h-4 w-4 text-emerald-500" aria-hidden /><span dir="ltr">{site.phoneDisplay}</span></p>
              <p className="mt-2 flex items-center gap-2 text-slate-600"><CheckCircle2 className="h-4 w-4 text-emerald-500" aria-hidden />{site.email}</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
