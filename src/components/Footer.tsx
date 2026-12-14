import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { site } from "@/lib/site";
import Logo from "./Logo";

type Props = { locale: Locale; t: Dictionary["footer"]; nav: Dictionary["nav"] };

export default function Footer({ locale, t, nav }: Props) {
  const l = (href: string) => `/${locale}${href}`;
  const year = new Date().getFullYear();

  const quick = [
    { label: nav.home, href: "" },
    { label: nav.about, href: "/about" },
    { label: nav.offer, href: "/offer" },
    { label: nav.tools, href: "/trade-tools" },
    { label: nav.blog, href: "/blog" },
    { label: nav.contact, href: "/contact" },
  ];

  return (
    <footer className="bg-brand-950 text-brand-100">
      <div className="h-1 bg-gradient-to-r from-brand-300 via-brand-500 to-accent-600" />
      <div className="container grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12">
        {/* Brand */}
        <div className="lg:col-span-4">
          <Logo href={l("")} variant="white" />
          <p className="mt-5 max-w-sm text-sm leading-7 text-brand-200">{t.about}</p>
          <a
            href={site.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-4 py-2.5 text-sm font-bold text-white transition hover:brightness-110"
          >
            <MessageCircle className="h-4 w-4" aria-hidden />
            {t.whatsapp}
          </a>
        </div>

        {/* Quick links */}
        <nav className="lg:col-span-2" aria-label={t.quickLinks}>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">{t.quickLinks}</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {quick.map((q) => (
              <li key={q.href}>
                <Link href={l(q.href)} className="transition hover:text-white">
                  {q.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Services */}
        <nav className="lg:col-span-3" aria-label={t.services}>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">{t.services}</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {[...nav.servicesMenu, ...nav.toolsMenu.slice(0, 2)].map((s) => (
              <li key={s.href}>
                <Link href={l(s.href)} className="transition hover:text-white">
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact + hours */}
        <div className="lg:col-span-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">{t.contact}</h3>
          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-500" aria-hidden />
              <a href={site.mapUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                {t.address}
              </a>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent-500" aria-hidden />
              <a href={`tel:${site.phoneIntl}`} className="hover:text-white" dir="ltr">
                {site.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent-500" aria-hidden />
              <a href={`mailto:${site.email}`} className="hover:text-white">
                {site.email}
              </a>
            </li>
          </ul>

          <h3 className="mt-8 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-white">
            <Clock className="h-4 w-4 text-accent-500" aria-hidden />
            {t.hours}
          </h3>
          <dl className="mt-4 space-y-2 text-sm">
            {t.hoursRows.map((r) => (
              <div key={r.days} className="flex justify-between gap-4 border-b border-white/5 pb-2">
                <dt>{r.days}</dt>
                <dd className="font-semibold text-white" dir="ltr">{r.time}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container flex flex-col items-center justify-between gap-3 py-6 text-xs text-brand-200 sm:flex-row">
          <p>
            © {year} {site.legalName} · CADET TRANSIT. {t.rights}
          </p>
          <div className="flex gap-5">
            <Link href={l("/privacy")} className="hover:text-white">{t.privacy}</Link>
            <Link href={l("/terms")} className="hover:text-white">{t.terms}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
