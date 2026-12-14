import { notFound } from "next/navigation";
import AboutVision from "@/components/AboutVision";
import FinalCta from "@/components/FinalCta";
import Hero from "@/components/Hero";
import OfferHighlight from "@/components/OfferHighlight";
import Process from "@/components/Process";
import ServicesGrid from "@/components/ServicesGrid";
import ToolsTeaser from "@/components/ToolsTeaser";
import TrustBar from "@/components/TrustBar";
import WhyUs from "@/components/WhyUs";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <>
      <Hero locale={locale} t={t.hero} />
      <TrustBar t={t.trust} />
      <OfferHighlight locale={locale} />
      <ServicesGrid locale={locale} t={t.services} />
      <AboutVision locale={locale} t={t.about} />
      <WhyUs t={t.why} />
      <Process t={t.process} />
      <ToolsTeaser locale={locale} t={t.tools} />
      <FinalCta locale={locale} t={t.finalCta} />
    </>
  );
}
