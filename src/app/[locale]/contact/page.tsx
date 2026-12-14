import { Clock, Mail, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import RequestForm from "@/components/RequestForm";
import { contactPage } from "@/content/forms";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata, resolveLocale, type LocaleParams } from "@/lib/page";
import { site } from "@/lib/site";

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = contactPage[locale].meta;
  return pageMetadata(locale, "/contact", t.title, t.description);
}

export default async function ContactPage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = contactPage[locale];
  const d = getDictionary(locale);
  const channels = [
    { Icon: Phone, label: t.call, value: site.phoneDisplay, href: `tel:${site.phoneIntl}`, ltr: true, tone: "bg-brand-gradient" },
    { Icon: MessageCircle, label: t.whatsapp, value: site.phoneDisplay, href: site.whatsapp, ltr: true, tone: "bg-[#25D366]", external: true },
    { Icon: Mail, label: t.email, value: site.email, href: `mailto:${site.email}`, ltr: true, tone: "bg-accent-600" },
    { Icon: MapPin, label: t.visit, value: d.footer.address, href: site.mapUrl, tone: "bg-brand-700", external: true },
  ];

  return (
    <>
      <PageHeader locale={locale} homeLabel={d.nav.home} crumbs={[{ label: d.nav.contact }]} title={t.title} subtitle={t.subtitle} />

      <section className="py-14 sm:py-20">
        <div className="container">
          <h2 className="sr-only">{t.channelsTitle}</h2>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {channels.map(({ Icon, label, value, href, ltr, tone, external }) => (
              <li key={label}>
                <a
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-900/5"
                >
                  <span className={`inline-flex h-12 w-12 items-center justify-center rounded-xl text-white ${tone}`}>
                    <Icon className="h-6 w-6" aria-hidden />
                  </span>
                  <span className="mt-5 text-sm font-semibold text-slate-500">{label}</span>
                  <span className="mt-1 break-words font-bold text-brand-900" dir={ltr ? "ltr" : undefined}>{value}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-slate-50 py-14 sm:py-20">
        <div className="container grid gap-8 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <h2 className="text-2xl font-extrabold text-brand-900 sm:text-3xl">{t.formTitle}</h2>
            <p className="mt-2 text-slate-600">{t.formText}</p>
            <div className="mt-6">
              <RequestForm locale={locale} variant="contact" />
            </div>
          </div>
          <div className="space-y-6 lg:col-span-2">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <iframe
                title={t.mapTitle}
                src="https://www.google.com/maps?q=Dar+El+Beida,+Alger,+Algeria&z=14&output=embed"
                className="h-72 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <a href={site.mapUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-5 py-4 text-sm font-bold text-brand-500 hover:text-accent-600">
                <Navigation className="h-4 w-4" aria-hidden />
                {t.directions}
              </a>
            </div>
            <div className="rounded-2xl bg-brand-950 p-7 text-white">
              <h2 className="flex items-center gap-2 text-lg font-bold">
                <Clock className="h-5 w-5 text-accent-500" aria-hidden />
                {t.hoursTitle}
              </h2>
              <dl className="mt-5 space-y-3 text-sm">
                {d.footer.hoursRows.map((r) => (
                  <div key={r.days} className="flex justify-between gap-4 border-b border-white/10 pb-3 last:border-0">
                    <dt className="text-brand-100">{r.days}</dt>
                    <dd className="font-bold" dir="ltr">{r.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
