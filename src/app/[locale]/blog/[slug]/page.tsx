import { AlertTriangle, ArrowLeft, ArrowRight, Clock, Lightbulb, Mail, MessageCircle } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import BlogCover from "@/components/BlogCover";
import HelpBand from "@/components/HelpBand";
import PageHeader from "@/components/PageHeader";
import PostCard, { formatDate } from "@/components/PostCard";
import { blogUi, getPost, getPosts, postSlugs, type Block } from "@/content/blog";
import { locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata, resolveLocale } from "@/lib/page";
import { site } from "@/lib/site";

type Params = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return locales.flatMap((locale) => postSlugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: Params) {
  const locale = await resolveLocale(params);
  const { slug } = await params;
  const post = getPost(locale, slug);
  if (!post) return {};
  const m = pageMetadata(locale, `/blog/${slug}`, post.title, post.excerpt);
  return { ...m, openGraph: { ...m.openGraph, type: "article", publishedTime: post.date } };
}

const anchor = (i: number) => `section-${i + 1}`;

function renderBlock(b: Block, key: number, h2Index: number) {
  switch (b.type) {
    case "p":
      return <p key={key} className="text-base leading-8 text-slate-700 sm:text-lg sm:leading-9">{b.text}</p>;
    case "h2":
      return <h2 key={key} id={anchor(h2Index)} className="scroll-mt-28 pt-4 text-2xl font-extrabold text-brand-900">{b.text}</h2>;
    case "ul":
    case "ol": {
      const List = b.type === "ul" ? "ul" : "ol";
      return (
        <List key={key} className="space-y-3">
          {b.items.map((it, i) => (
            <li key={i} className="flex gap-3 leading-8 text-slate-700">
              <span className={`mt-1.5 inline-flex h-6 min-w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${b.type === "ol" ? "bg-brand-gradient px-1.5 text-white" : "bg-brand-50 text-brand-500"}`}>
                {b.type === "ol" ? i + 1 : "✓"}
              </span>
              <span>{it}</span>
            </li>
          ))}
        </List>
      );
    }
    case "tip":
    case "warn": {
      const tip = b.type === "tip";
      const Icon = tip ? Lightbulb : AlertTriangle;
      return (
        <aside key={key} className={`rounded-2xl border-s-4 p-5 sm:p-6 ${tip ? "border-brand-300 bg-brand-50" : "border-accent-600 bg-accent-50"}`}>
          <p className={`flex items-center gap-2 font-bold ${tip ? "text-brand-700" : "text-accent-700"}`}>
            <Icon className="h-5 w-5" aria-hidden />
            {b.title}
          </p>
          <p className="mt-2 leading-8 text-slate-700">{b.text}</p>
        </aside>
      );
    }
  }
}

export default async function PostPage({ params }: Params) {
  const locale: Locale = await resolveLocale(params);
  const { slug } = await params;
  const post = getPost(locale, slug);
  if (!post) notFound();
  const d = getDictionary(locale);
  const ui = blogUi[locale];
  const Back = locale === "ar" ? ArrowRight : ArrowLeft;
  const headings = post.body.filter((b): b is Extract<Block, { type: "h2" }> => b.type === "h2");
  const related = getPosts(locale).filter((p) => p.slug !== post.slug);
  const url = `${site.url}/${locale}/blog/${post.slug}`;

  let h2 = -1;
  const body = post.body.map((b, i) => renderBlock(b, i, b.type === "h2" ? ++h2 : h2));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    inLanguage: locale,
    author: { "@type": "Organization", name: site.name },
    publisher: { "@type": "Organization", name: `${site.name} (${site.legalName})`, logo: { "@type": "ImageObject", url: `${site.url}/logo.svg` } },
    mainEntityOfPage: url,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHeader
        locale={locale}
        homeLabel={d.nav.home}
        crumbs={[{ label: d.nav.blog, href: "/blog" }, { label: ui.categories[post.category] }]}
        eyebrow={ui.categories[post.category]}
        title={post.title}
        subtitle={post.excerpt}
      />
      <section className="py-14 sm:py-20">
        <div className="container grid gap-12 lg:grid-cols-[minmax(0,1fr)_300px]">
          <article className="min-w-0">
            <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500">
              <span>{ui.published} <time dateTime={post.date} className="font-semibold text-slate-700">{formatDate(locale, post.date)}</time></span>
              <span className="inline-flex items-center gap-1"><Clock className="h-4 w-4" aria-hidden />{ui.minutes(post.readMin)}</span>
            </div>
            <BlogCover cover={post.cover} className="mt-6 aspect-[16/7] rounded-3xl" />
            <div className="mt-10 max-w-3xl space-y-6">{body}</div>
            <p className="mt-10 max-w-3xl rounded-xl bg-slate-50 p-4 text-sm leading-7 text-slate-500">{ui.disclaimer}</p>
            <Link href={`/${locale}/blog`} className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-brand-500 hover:text-brand-700">
              <Back className="h-4 w-4" aria-hidden />
              {ui.back}
            </Link>
          </article>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <nav aria-label={ui.toc} className="rounded-2xl border border-slate-200 p-6">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">{ui.toc}</h2>
              <ol className="mt-4 space-y-2.5 text-sm">
                {headings.map((h, i) => (
                  <li key={i}>
                    <a href={`#${anchor(i)}`} className="block leading-6 text-slate-700 hover:text-brand-500">{h.text}</a>
                  </li>
                ))}
              </ol>
            </nav>
            <div className="rounded-2xl border border-slate-200 p-6">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">{ui.share}</h2>
              <div className="mt-4 flex gap-3">
                <a href={`https://wa.me/?text=${encodeURIComponent(`${post.title} ${url}`)}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366] text-white">
                  <MessageCircle className="h-5 w-5" aria-hidden />
                </a>
                <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#0A66C2] text-sm font-bold text-white">
                  in
                </a>
                <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1877F2] text-base font-bold text-white">
                  f
                </a>
                <a href={`mailto:?subject=${encodeURIComponent(post.title)}&body=${encodeURIComponent(url)}`} aria-label="Email" className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-700 text-white">
                  <Mail className="h-5 w-5" aria-hidden />
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="container space-y-12">
          <HelpBand locale={locale} title={ui.helpTitle} text={ui.helpText} cta={ui.helpCta} />
          <div>
            <h2 className="text-2xl font-extrabold text-brand-900">{ui.related}</h2>
            <div className="mt-8 grid gap-8 md:grid-cols-2">
              {related.map((p) => (
                <PostCard key={p.slug} locale={locale} post={p} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
