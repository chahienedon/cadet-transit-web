import { redirect } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import PortalLogin from "@/components/PortalLogin";
import { portal } from "@/content/portal";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata, resolveLocale } from "@/lib/page";
import { getSession, portalEnabled } from "@/lib/portal";

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<{ error?: string }> };

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props) {
  const locale = await resolveLocale(params);
  const t = portal[locale];
  return { ...pageMetadata(locale, "/portal/login", t.metaTitle, t.metaDescription), robots: { index: false, follow: false } };
}

export default async function PortalLoginPage({ params, searchParams }: Props) {
  const locale = await resolveLocale(params);
  if (await getSession()) redirect(`/${locale}/portal`);
  const { error } = await searchParams;
  const t = portal[locale];
  const d = getDictionary(locale);
  return (
    <>
      <PageHeader locale={locale} homeLabel={d.nav.home} crumbs={[{ label: t.metaTitle }]} title={t.title} subtitle={t.subtitle} />
      <section className="bg-slate-50 py-14 sm:py-20">
        <div className="container">
          <PortalLogin locale={locale} enabled={portalEnabled} expired={error === "expired"} />
        </div>
      </section>
    </>
  );
}
