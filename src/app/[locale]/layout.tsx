import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import PartnersBand from "@/components/PartnersBand";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { offer } from "@/content/offer";
import { isLocale, localeMeta, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { site } from "@/lib/site";
import "../globals.css";

// Cairo covers Arabic and Latin scripts, so one family serves all three languages.
const cairo = Cairo({ subsets: ["arabic", "latin"], variable: "--font-cairo", display: "swap" });

type Params = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale).meta;
  return {
    metadataBase: new URL(site.url),
    title: t.title,
    description: t.description,
    alternates: {
      canonical: `/${locale}`,
      languages: Object.fromEntries(locales.map((l) => [localeMeta[l].htmlLang, `/${l}`])),
    },
    openGraph: { title: t.title, description: t.description, siteName: site.name, locale: localeMeta[locale].htmlLang, type: "website" },
    icons: { icon: "/favicon.svg" },
  };
}

export default async function LocaleLayout({ children, params }: Params & { children: React.ReactNode }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  const meta = localeMeta[locale];

  return (
    <html lang={meta.htmlLang} dir={meta.dir} className={cairo.variable}>
      <body className="flex min-h-screen flex-col font-sans">
        <Header locale={locale} nav={t.nav} topbar={t.topbar} />
        <main className="flex-1">{children}</main>
        <PartnersBand eyebrow={offer[locale].band.eyebrow} title={offer[locale].band.title} />
        <Footer locale={locale} t={t.footer} nav={t.nav} />
        <WhatsAppFloat label={t.footer.whatsapp} />
        <Analytics />
      </body>
    </html>
  );
}
