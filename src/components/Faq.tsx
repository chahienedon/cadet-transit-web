import { ChevronDown } from "lucide-react";

export default function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
      {items.map((f, i) => (
        <details key={f.q} className="group p-5 sm:p-6" open={i === 0}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-brand-900">
            {f.q}
            <ChevronDown className="h-5 w-5 shrink-0 text-brand-300 transition group-open:rotate-180" aria-hidden />
          </summary>
          <p className="mt-3 leading-8 text-slate-600">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
