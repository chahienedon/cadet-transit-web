import { redirect } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import PortalDashboard from "@/components/PortalDashboard";
import { portal } from "@/content/portal";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata, resolveLocale, type LocaleParams } from "@/lib/page";
import { filesFor, getSession, type PortalFile } from "@/lib/portal";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = portal[locale];
  return { ...pageMetadata(locale, "/portal", t.metaTitle, t.metaDescription), robots: { index: false, follow: false } };
}

export default async function PortalPage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const session = await getSession();
  if (!session) redirect(`/${locale}/portal/login`);
  const t = portal[locale];
  const d = getDictionary(locale);
  let files: PortalFile[] | null = null;
  try {
    files = await filesFor(session);
  } catch {
    // The dashboard shows its error message.
  }
  return (
    <>
      <PageHeader locale={locale} homeLabel={d.nav.home} crumbs={[{ label: t.metaTitle }]} title={t.title} subtitle={t.subtitle} />
      <section className="bg-slate-50 py-14 sm:py-20">
        <div className="container">
          <PortalDashboard locale={locale} email={session.email} demo={session.demo} files={files} />
        </div>
      </section>
    </>
  );
}
