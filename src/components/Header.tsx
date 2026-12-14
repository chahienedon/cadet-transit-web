"use client";

import { ChevronDown, Clock, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { site } from "@/lib/site";
import LanguageSwitcher from "./LanguageSwitcher";
import Logo from "./Logo";

type Props = { locale: Locale; nav: Dictionary["nav"]; topbar: Dictionary["topbar"] };

export default function Header({ locale, nav, topbar }: Props) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const l = (href: string) => `/${locale}${href}`;

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (href: string) => pathname === l(href) || (href !== "" && pathname?.startsWith(l(href) + "/"));

  const links = [
    { label: nav.home, href: "" },
    { label: nav.about, href: "/about" },
    { label: nav.services, href: "/services", children: nav.servicesMenu },
    { label: nav.tools, href: "/trade-tools", children: nav.toolsMenu },
    { label: nav.blog, href: "/blog" },
    { label: nav.contact, href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-40">
      {/* Top bar */}
      <div className="hidden bg-brand-950 text-xs text-brand-100 md:block">
        <div className="container flex h-9 items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" aria-hidden /> {topbar.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" aria-hidden /> {topbar.hours}
            </span>
            <Link href={l("/offer")} className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-accent-500">
              <span className="rounded-full bg-accent-600 px-2 py-0.5 text-[10px] font-bold uppercase leading-none text-white">{nav.offerNew}</span>
              {nav.offer}
            </Link>
          </div>
          <div className="flex items-center gap-5">
            <a href={`tel:${site.phoneIntl}`} className="inline-flex items-center gap-1.5 hover:text-white" dir="ltr">
              <Phone className="h-3.5 w-3.5" aria-hidden /> {site.phoneDisplay}
            </a>
            <a href={`mailto:${site.email}`} className="inline-flex items-center gap-1.5 hover:text-white">
              <Mail className="h-3.5 w-3.5" aria-hidden /> {site.email}
            </a>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div
        className={`border-b bg-white/90 backdrop-blur transition-shadow ${
          scrolled ? "border-slate-200 shadow-sm" : "border-transparent"
        }`}
      >
        <nav className="container flex h-16 items-center justify-between gap-4 lg:h-20" aria-label="Main">
          <Logo href={l("")} />

          <ul className="hidden items-center gap-1 lg:flex">
            {links.map((item) =>
              item.children ? (
                <li key={item.href} className="group relative">
                  <Link
                    href={l(item.href)}
                    className={`inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-semibold transition hover:text-brand-500 ${
                      isActive(item.href) ? "text-brand-500" : "text-slate-700"
                    }`}
                  >
                    {item.label}
                    <ChevronDown className="h-3.5 w-3.5 transition group-hover:rotate-180" aria-hidden />
                  </Link>
                  <div className="invisible absolute start-0 top-full z-50 pt-2 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    <ul className="w-64 rounded-xl border border-slate-100 bg-white p-2 shadow-xl">
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link
                            href={l(c.href)}
                            className="block rounded-lg px-3 py-2.5 text-sm text-slate-700 hover:bg-brand-50 hover:text-brand-700"
                          >
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={l(item.href)}
                    aria-current={pathname === l(item.href) ? "page" : undefined}
                    className={`rounded-md px-3 py-2 text-sm font-semibold transition hover:text-brand-500 ${
                      pathname === l(item.href) ? "text-brand-500" : "text-slate-700"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>

          <div className="flex items-center gap-2">
            <LanguageSwitcher locale={locale} label={nav.language} />
            <Link href={l("/trade-tools/consultation-request")} className="btn-primary hidden py-2.5 sm:inline-flex">
              {nav.cta}
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-brand-700 hover:bg-brand-50 lg:hidden"
              aria-label={nav.openMenu}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <Menu className="h-6 w-6" aria-hidden />
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-50 overflow-hidden transition-[visibility] duration-300 lg:hidden ${open ? "visible" : "pointer-events-none invisible"}`}
        aria-hidden={!open}
      >
        <div
          className={`absolute inset-0 bg-brand-950/60 transition-opacity ${open ? "opacity-100" : "opacity-0"}`}
          onClick={() => setOpen(false)}
        />
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          className={`absolute inset-y-0 end-0 flex w-[85%] max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300 ${
            open ? "translate-x-0" : "ltr:translate-x-full rtl:-translate-x-full"
          }`}
        >
          <div className="flex h-16 items-center justify-between border-b px-4">
            <Logo href={l("")} />
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-brand-700 hover:bg-brand-50"
              aria-label={nav.closeMenu}
            >
              <X className="h-6 w-6" aria-hidden />
            </button>
          </div>
          <ul className="flex-1 overflow-y-auto px-4 py-4">
            <li className="border-b border-slate-100">
              <Link href={l("/offer")} className="flex items-center justify-between py-3.5 font-semibold text-accent-700">
                {nav.offer}
                <span className="rounded-full bg-accent-600 px-2 py-0.5 text-[10px] font-bold uppercase text-white">{nav.offerNew}</span>
              </Link>
            </li>
            {links.map((item) => (
              <li key={item.href} className="border-b border-slate-100 last:border-0">
                {item.children ? (
                  <details className="group">
                    <summary className="flex cursor-pointer list-none items-center justify-between py-3.5 font-semibold text-slate-800">
                      {item.label}
                      <ChevronDown className="h-4 w-4 transition group-open:rotate-180" aria-hidden />
                    </summary>
                    <ul className="mb-3 space-y-1 ps-3">
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link href={l(c.href)} className="block rounded-md px-2 py-2 text-sm text-slate-600 hover:bg-brand-50">
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                ) : (
                  <Link href={l(item.href)} className="block py-3.5 font-semibold text-slate-800">
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
          <div className="space-y-3 border-t p-4">
            <Link href={l("/trade-tools/consultation-request")} className="btn-primary w-full">
              {nav.cta}
            </Link>
            <a href={`tel:${site.phoneIntl}`} className="btn-outline w-full" dir="ltr">
              <Phone className="h-4 w-4" aria-hidden /> {site.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
