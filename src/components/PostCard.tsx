import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import Link from "next/link";
import BlogCover from "@/components/BlogCover";
import { blogUi, type Post } from "@/content/blog";
import { localeMeta, type Locale } from "@/i18n/config";

export function formatDate(locale: Locale, iso: string) {
  return new Intl.DateTimeFormat(localeMeta[locale].htmlLang, { day: "numeric", month: "long", year: "numeric", numberingSystem: "latn" }).format(new Date(iso));
}

export default function PostCard({ locale, post, featured = false }: { locale: Locale; post: Post; featured?: boolean }) {
  const ui = blogUi[locale];
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight;
  const href = `/${locale}/blog/${post.slug}`;
  return (
    <article className={`group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-xl ${featured ? "lg:flex-row" : ""}`}>
      <Link href={href} tabIndex={-1} className={featured ? "lg:w-1/2" : ""}>
        <BlogCover cover={post.cover} className={`aspect-[16/9] ${featured ? "lg:aspect-auto lg:h-full" : ""}`} />
      </Link>
      <div className={`flex flex-1 flex-col p-6 ${featured ? "lg:p-10" : ""}`}>
        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
          <span className="rounded-full bg-brand-50 px-3 py-1 font-bold text-brand-700">{ui.categories[post.category]}</span>
          <time dateTime={post.date}>{formatDate(locale, post.date)}</time>
          <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" aria-hidden />{ui.minutes(post.readMin)}</span>
        </div>
        <h3 className={`mt-4 font-bold leading-snug text-brand-900 group-hover:text-brand-500 ${featured ? "text-2xl sm:text-3xl" : "text-lg"}`}>
          <Link href={href}>{post.title}</Link>
        </h3>
        <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">{post.excerpt}</p>
        <Link href={href} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-accent-600">
          {ui.readMore}
          <Arrow className="h-4 w-4 transition group-hover:translate-x-1 rtl:group-hover:-translate-x-1" aria-hidden />
        </Link>
      </div>
    </article>
  );
}
