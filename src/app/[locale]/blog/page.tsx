import { PenLine } from "lucide-react";
import FinalCta from "@/components/FinalCta";
import PageHeader from "@/components/PageHeader";
import PostCard from "@/components/PostCard";
import Reveal from "@/components/Reveal";
import { blogUi, getPosts } from "@/content/blog";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata, resolveLocale, type LocaleParams } from "@/lib/page";

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const ui = blogUi[locale];
  return pageMetadata(locale, "/blog", ui.metaTitle, ui.metaDescription);
}

export default async function BlogPage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const d = getDictionary(locale);
  const ui = blogUi[locale];
  const [first, ...rest] = getPosts(locale);

  return (
    <>
      <PageHeader locale={locale} homeLabel={d.nav.home} crumbs={[{ label: d.nav.blog }]} title={ui.title} subtitle={ui.subtitle} />
      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="container space-y-8">
          <Reveal>
            <PostCard locale={locale} post={first} featured />
          </Reveal>
          <div className="grid gap-8 md:grid-cols-2">
            {rest.map((p, i) => (
              <Reveal key={p.slug} delay={i * 100} className="h-full">
                <PostCard locale={locale} post={p} />
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="rounded-2xl border border-dashed border-brand-200 bg-white p-7">
              <h2 className="flex items-center gap-2 font-bold text-brand-900">
                <PenLine className="h-5 w-5 text-accent-600" aria-hidden />
                {ui.comingTitle}
              </h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {ui.coming.map((c) => (
                  <li key={c} className="rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-600">{c}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>
      <FinalCta locale={locale} t={d.finalCta} />
    </>
  );
}
