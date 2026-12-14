"use client";

import { ChevronDown, CircleAlert, ExternalLink, FileText, FolderOpen, LogOut, Receipt } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { portal } from "@/content/portal";
import { stages, tracking } from "@/content/tracking";
import { ShipmentCard, formatDate } from "@/components/ShipmentTracker";
import type { PortalDocument, PortalFile } from "@/lib/portal";

type Props = { locale: Locale; email: string; demo: boolean; files: PortalFile[] | null };

function DocumentList({ title, Icon, items, empty, locale }: { title: string; Icon: typeof FileText; items: PortalDocument[]; empty: string; locale: Locale }) {
  const open = portal[locale].dashboard.open;
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6">
      <h3 className="flex items-center gap-2 text-base font-extrabold text-brand-900">
        <Icon className="h-5 w-5 text-brand-500" aria-hidden />
        {title}
      </h3>
      {items.length === 0 ? (
        <p className="mt-3 text-sm text-slate-500">{empty}</p>
      ) : (
        <ul className="mt-3 divide-y divide-slate-100">
          {items.map((d) => (
            <li key={`${d.kind}-${d.title}`} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm">
              <span>
                <span className="font-semibold text-brand-900" dir="auto">{d.title}</span>
                {(d.date || d.amount) && (
                  <span className="mt-0.5 block text-xs text-slate-500">
                    {[formatDate(d.date, locale), d.amount].filter(Boolean).join(" · ")}
                  </span>
                )}
              </span>
              {d.url && (
                <a href={d.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-bold text-brand-500 hover:text-brand-700">
                  {open}
                  <ExternalLink className="h-4 w-4" aria-hidden />
                </a>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default function PortalDashboard({ locale, email, demo, files }: Props) {
  const t = portal[locale].dashboard;
  const stageLabels = tracking[locale].result.stages;

  return (
    <div className="mx-auto max-w-4xl">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:px-6">
        <p className="text-sm text-slate-600">
          {t.signedInAs} <span className="font-bold text-brand-900" dir="ltr">{email}</span>
        </p>
        <form action="/api/portal/logout" method="post">
          <input type="hidden" name="locale" value={locale} />
          <button type="submit" className="btn-outline">
            <LogOut className="h-4 w-4" aria-hidden />
            {t.logout}
          </button>
        </form>
      </div>
      {demo && <p className="mt-3 inline-block rounded-md bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700">{t.demoBadge}</p>}

      {files === null ? (
        <p role="alert" className="mt-6 flex items-start gap-2 rounded-lg bg-accent-600/10 p-3 text-sm text-accent-700">
          <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          {t.error}
        </p>
      ) : files.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-8 text-center sm:p-12">
          <FolderOpen className="mx-auto h-12 w-12 text-slate-300" aria-hidden />
          <h2 className="mt-4 text-xl font-extrabold text-brand-900">{t.emptyTitle}</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">{t.empty}</p>
        </div>
      ) : (
        <>
          <h2 className="mt-8 text-xl font-extrabold text-brand-900">{t.files}</h2>
          <div className="mt-4 space-y-4">
            {files.map(({ shipment: s, documents }, i) => (
              <details key={s.ref} open={i === 0} className="group rounded-2xl border border-slate-200 bg-slate-100/60">
                <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-3 rounded-2xl bg-white p-4 sm:px-6 [&::-webkit-details-marker]:hidden">
                  <span>
                    <span className="block font-extrabold text-brand-900" dir="ltr">{s.ref}</span>
                    <span className="mt-0.5 block text-sm text-slate-500" dir="ltr">{s.origin} → {s.destination}</span>
                  </span>
                  <span className="flex items-center gap-3 text-sm font-bold text-accent-700">
                    {stageLabels[stages[s.stage - 1]]}
                    <ChevronDown className="h-5 w-5 text-slate-400 transition group-open:rotate-180" aria-hidden />
                  </span>
                </summary>
                <div className="space-y-4 p-4">
                  <ShipmentCard s={s} locale={locale} />
                  <div className="grid gap-4 md:grid-cols-2">
                    <DocumentList title={t.documents} Icon={FileText} items={documents.filter((d) => d.kind === "document")} empty={t.noDocuments} locale={locale} />
                    <DocumentList title={t.invoices} Icon={Receipt} items={documents.filter((d) => d.kind === "invoice")} empty={t.noInvoices} locale={locale} />
                  </div>
                </div>
              </details>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
