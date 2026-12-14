"use client";

import { ArrowLeft, ArrowRight, BookOpenCheck, FileCheck2, Home, Mail, Ship } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { defaultLocale, isLocale, type Locale } from "@/i18n/config";

const copy: Record<Locale, {
  badge: string; title: string; text: string; home: string; contact: string; quick: string; path: string;
  links: { label: string; href: string }[];
}> = {
  ar: {
    badge: "خطأ 404",
    title: "يبدو أن هذه الشحنة ضلّت طريقها",
    text: "الصفحة التي تبحث عنها غير موجودة أو نُقلت إلى عنوان آخر. لا تقلق، سنعيدك إلى المسار الصحيح.",
    home: "العودة إلى الرئيسية",
    contact: "تواصل معنا",
    quick: "قد تبحث عن",
    path: "العنوان المطلوب",
    links: [
      { label: "خدماتنا", href: "/services" },
      { label: "دليل Incoterms® 2020", href: "/trade-tools/incoterms" },
      { label: "قائمة المستندات الجمركية", href: "/trade-tools/customs-checklist" },
      { label: "طلب استشارة", href: "/trade-tools/consultation-request" },
    ],
  },
  fr: {
    badge: "Erreur 404",
    title: "Cette expédition semble avoir dévié de sa route",
    text: "La page que vous cherchez n'existe pas ou a été déplacée. Pas d'inquiétude, nous vous remettons sur le bon itinéraire.",
    home: "Retour à l'accueil",
    contact: "Nous contacter",
    quick: "Vous cherchez peut-être",
    path: "Adresse demandée",
    links: [
      { label: "Nos services", href: "/services" },
      { label: "Guide Incoterms® 2020", href: "/trade-tools/incoterms" },
      { label: "Checklist documents douaniers", href: "/trade-tools/customs-checklist" },
      { label: "Demande de consultation", href: "/trade-tools/consultation-request" },
    ],
  },
  en: {
    badge: "Error 404",
    title: "This shipment seems to have gone off course",
    text: "The page you're looking for doesn't exist or has moved. Don't worry, we'll get you back on the right route.",
    home: "Back to home",
    contact: "Contact us",
    quick: "You may be looking for",
    path: "Requested address",
    links: [
      { label: "Our services", href: "/services" },
      { label: "Incoterms® 2020 guide", href: "/trade-tools/incoterms" },
      { label: "Customs document checklist", href: "/trade-tools/customs-checklist" },
      { label: "Consultation request", href: "/trade-tools/consultation-request" },
    ],
  },
};

const linkIcons = [Ship, BookOpenCheck, FileCheck2, Mail];

export default function NotFoundView() {
  const pathname = usePathname() ?? "/";
  const seg = pathname.split("/")[1] ?? "";
  const locale: Locale = isLocale(seg) ? seg : defaultLocale;
  const t = copy[locale];
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight;

  return (
    <section className="relative isolate overflow-hidden bg-brand-950 text-white">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_#19688F_0%,_transparent_60%)]" />
      <div
        className="absolute inset-0 -z-10 opacity-[0.06]"
        style={{
          backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
      <div className="container grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-2">
        <div className="order-2 lg:order-1">
          <span className="inline-flex rounded-full border border-accent-500/40 bg-accent-600/15 px-3.5 py-1.5 text-xs font-bold text-accent-500">
            {t.badge}
          </span>
          <h1 className="mt-6 text-3xl font-extrabold leading-tight sm:text-5xl">{t.title}</h1>
          <p className="mt-5 max-w-xl text-base leading-8 text-brand-100 sm:text-lg">{t.text}</p>
          <p className="mt-4 inline-flex max-w-full items-center gap-2 rounded-lg bg-white/5 px-3 py-2 text-xs text-brand-200">
            <span>{t.path}:</span>
            <code className="truncate font-mono text-white" dir="ltr">{pathname}</code>
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href={`/${locale}`} className="btn-primary px-7 py-3.5 text-base">
              <Home className="h-5 w-5" aria-hidden />
              {t.home}
            </Link>
            <Link href={`/${locale}/contact`} className="btn-ghost px-7 py-3.5 text-base">
              {t.contact}
            </Link>
          </div>
          <p className="mt-10 text-xs font-bold uppercase tracking-wider text-brand-200">{t.quick}</p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {t.links.map((l, i) => {
              const Icon = linkIcons[i];
              return (
                <li key={l.href}>
                  <Link
                    href={`/${locale}${l.href}`}
                    className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-semibold transition hover:border-white/25 hover:bg-white/10"
                  >
                    <Icon className="h-5 w-5 text-brand-200" aria-hidden />
                    <span className="flex-1">{l.label}</span>
                    <Arrow className="h-4 w-4 opacity-50 transition group-hover:opacity-100" aria-hidden />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Illustration: a container ship drifting off a dashed route, with a big 404 */}
        <div className="order-1 lg:order-2" aria-hidden>
          <svg viewBox="0 0 480 360" className="mx-auto w-full max-w-md">
            <text x="240" y="170" textAnchor="middle" fontSize="168" fontWeight="800" fill="#fff" fillOpacity=".08" fontFamily="var(--font-cairo), sans-serif">404</text>
            <path d="M20 250 C 120 200, 200 290, 300 240" fill="none" stroke="#A9D2E8" strokeOpacity=".5" strokeWidth="2" strokeDasharray="6 8" className="animate-dash" />
            <path d="M300 240 C 340 220, 360 160, 420 150" fill="none" stroke="#D83538" strokeWidth="2" strokeDasharray="4 8" />
            <circle cx="420" cy="150" r="7" fill="#D83538" />
            <circle cx="420" cy="150" r="16" fill="#D83538" fillOpacity=".25">
              <animate attributeName="r" values="10;22;10" dur="2.4s" repeatCount="indefinite" />
            </circle>
            <text x="420" y="128" textAnchor="middle" fontSize="22" fontWeight="800" fill="#D83538">?</text>
            <g transform="translate(150 236) rotate(-8)">
              <animateTransform attributeName="transform" type="rotate" values="-8 60 30; -3 60 30; -8 60 30" dur="4s" repeatCount="indefinite" additive="sum" />
              <rect x="22" y="0" width="26" height="18" rx="2" fill="#D83538" />
              <rect x="50" y="0" width="26" height="18" rx="2" fill="#2A86B5" />
              <rect x="78" y="0" width="26" height="18" rx="2" fill="#A9D2E8" />
              <rect x="36" y="-18" width="26" height="18" rx="2" fill="#19688F" />
              <rect x="64" y="-18" width="26" height="18" rx="2" fill="#D83538" />
              <path d="M0 18 H124 L110 44 H14 Z" fill="#fff" />
              <rect x="100" y="-14" width="12" height="32" fill="#fff" />
            </g>
            <path d="M0 300 Q 40 290 80 300 T 160 300 T 240 300 T 320 300 T 400 300 T 480 300" fill="none" stroke="#2A86B5" strokeOpacity=".6" strokeWidth="2" />
            <path d="M0 320 Q 40 310 80 320 T 160 320 T 240 320 T 320 320 T 400 320 T 480 320" fill="none" stroke="#2A86B5" strokeOpacity=".3" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </section>
  );
}
