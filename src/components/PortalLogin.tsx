"use client";

import { CircleAlert, CircleCheck, Eye, Mail } from "lucide-react";
import { useState, type FormEvent } from "react";
import type { Locale } from "@/i18n/config";
import { portal } from "@/content/portal";

const inputCls =
  "w-full rounded-lg border border-slate-200 bg-white px-3.5 py-3 text-base outline-none transition placeholder:normal-case focus:border-brand-300 focus:ring-4 focus:ring-brand-100";

export default function PortalLogin({ locale, enabled, expired }: { locale: Locale; enabled: boolean; expired: boolean }) {
  const t = portal[locale].login;
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "sent" | "error">("idle");

  async function submit(e: FormEvent) {
    e.preventDefault();
    setState("loading");
    try {
      const res = await fetch("/api/portal/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, locale }) });
      setState(res.ok ? "sent" : "error");
    } catch {
      setState("error");
    }
  }

  if (!enabled) {
    return (
      <form action="/api/portal/demo" method="post" className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-6 text-center sm:p-8">
        <input type="hidden" name="locale" value={locale} />
        <p className="text-sm leading-6 text-slate-600">{t.demoNotice}</p>
        <button type="submit" className="btn-primary mt-5 py-3">
          <Eye className="h-4 w-4" aria-hidden />
          {t.demoButton}
        </button>
      </form>
    );
  }

  if (state === "sent") {
    return (
      <div role="status" className="mx-auto max-w-xl rounded-2xl border border-emerald-200 bg-white p-8 text-center sm:p-12">
        <CircleCheck className="mx-auto h-12 w-12 text-emerald-500" aria-hidden />
        <h2 className="mt-4 text-xl font-extrabold text-brand-900">{t.sentTitle}</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">{t.sent}</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
      <p className="text-sm leading-6 text-slate-600">{t.intro}</p>
      <label className="mt-5 block">
        <span className="text-sm font-semibold text-brand-900">{t.email}</span>
        <input required type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@company.dz" dir="ltr" className={`${inputCls} mt-1.5 text-start`} />
      </label>
      <button type="submit" disabled={state === "loading"} className="btn-primary mt-5 w-full py-3 disabled:opacity-60">
        <Mail className="h-4 w-4" aria-hidden />
        {state === "loading" ? t.loading : t.submit}
      </button>
      {(state === "error" || (expired && state === "idle")) && (
        <p role="alert" className="mt-4 flex items-start gap-2 rounded-lg bg-accent-600/10 p-3 text-sm text-accent-700">
          <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          {state === "error" ? t.error : t.expired}
        </p>
      )}
    </form>
  );
}
