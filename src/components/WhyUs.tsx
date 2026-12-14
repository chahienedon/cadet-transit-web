import { Layers, Radar, Receipt, ShieldCheck, Timer, FileSignature, type LucideIcon } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import Reveal from "./Reveal";

const icons: Record<string, LucideIcon> = {
  one: Layers,
  compliance: ShieldCheck,
  cost: Receipt,
  speed: Timer,
  contracts: FileSignature,
  tracking: Radar,
};

export default function WhyUs({ t }: { t: Dictionary["why"] }) {
  return (
    <section className="relative overflow-hidden bg-brand-950 py-20 text-white sm:py-24">
      <div className="absolute -end-40 -top-40 h-96 w-96 rounded-full bg-brand-500/30 blur-3xl" aria-hidden />
      <div className="container relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-wider text-accent-500">{t.eyebrow}</p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">{t.title}</h2>
        </Reveal>
        <ul className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {t.items.map((item, i) => {
            const Icon = icons[item.key] ?? Layers;
            return (
              <li key={item.key} className="bg-brand-950">
                <Reveal delay={(i % 3) * 100} className="h-full">
                  <div className="group h-full p-8 transition hover:bg-white/[0.04]">
                    <div className="flex items-center gap-4">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-brand-200 transition group-hover:bg-accent-600 group-hover:text-white">
                        <Icon className="h-6 w-6" aria-hidden />
                      </span>
                      <span className="text-sm font-bold text-white/30" dir="ltr">0{i + 1}</span>
                    </div>
                    <h3 className="mt-5 text-lg font-bold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-brand-200">{item.text}</p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
