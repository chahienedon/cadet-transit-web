import PageHeader from "@/components/PageHeader";
import ShipmentTracker from "@/components/ShipmentTracker";
import { tracking } from "@/content/tracking";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata, resolveLocale } from "@/lib/page";
import { demoShipment, usingDemoData } from "@/lib/shipments";

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<{ ref?: string }> };

export async function generateMetadata({ params }: Props) {
  const locale = await resolveLocale(params);
  const t = tracking[locale];
  return pageMetadata(locale, "/trade-tools/shipment-tracking", t.metaTitle, t.metaDescription);
}

export default async function ShipmentTrackingPage({ params, searchParams }: Props) {
  const locale = await resolveLocale(params);
  const { ref } = await searchParams;
  const t = tracking[locale];
  const d = getDictionary(locale);
  return (
    <>
      <PageHeader locale={locale} homeLabel={d.nav.home} crumbs={[{ label: d.nav.tools, href: "/trade-tools" }, { label: t.metaTitle }]} title={t.title} subtitle={t.subtitle} />
      <section className="bg-slate-50 py-14 sm:py-20">
        <div className="container">
          <ShipmentTracker
            locale={locale}
            demo={usingDemoData ? { ref: demoShipment.ref, pin: demoShipment.pin } : null}
            initialRef={typeof ref === "string" ? ref.slice(0, 40) : undefined}
          />
        </div>
      </section>
    </>
  );
}
