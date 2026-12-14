import PageHeader from "@/components/PageHeader";
import type { LegalDoc } from "@/content/legal";
import type { Locale } from "@/i18n/config";

export default function LegalPage({ locale, doc, homeLabel }: { locale: Locale; doc: LegalDoc; homeLabel: string }) {
  return (
    <>
      <PageHeader locale={locale} homeLabel={homeLabel} crumbs={[{ label: doc.title }]} title={doc.title} subtitle={doc.updated} />
      <section className="py-14 sm:py-20">
        <div className="container max-w-3xl">
          <p className="text-lg leading-9 text-slate-700">{doc.intro}</p>
          <div className="mt-10 space-y-8">
            {doc.sections.map((s, i) => (
              <div key={s.title} className="rounded-2xl border border-slate-200 p-6 sm:p-8">
                <h2 className="flex items-center gap-3 text-xl font-bold text-brand-900">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-gradient text-sm text-white">{i + 1}</span>
                  {s.title}
                </h2>
                <div className="mt-4 space-y-3">
                  {s.text.map((t) => (
                    <p key={t} className="leading-8 text-slate-600" dir="auto">{t}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
