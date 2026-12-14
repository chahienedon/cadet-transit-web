import { ArrowLeft, ArrowRight, MessageSquareText } from "lucide-react";
import Link from "next/link";
import type { Locale } from "@/i18n/config";

type Props = { locale: Locale; title: string; text: string; cta: string; href?: string };

export default function HelpBand({ locale, title, text, cta, href = "/trade-tools/consultation-request" }: Props) {
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight;
  return (
    <div className="flex flex-col items-start gap-5 rounded-2xl bg-brand-gradient p-7 text-white sm:flex-row sm:items-center sm:p-9 print:hidden">
      <MessageSquareText className="h-10 w-10 shrink-0 text-brand-100" aria-hidden />
      <div className="flex-1">
        <h2 className="text-xl font-bold">{title}</h2>
        <p className="mt-1 text-brand-100">{text}</p>
      </div>
      <Link href={`/${locale}${href}`} className="btn-primary shrink-0">
        {cta}
        <Arrow className="h-4 w-4" aria-hidden />
      </Link>
    </div>
  );
}
