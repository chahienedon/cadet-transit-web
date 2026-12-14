"use client";

import { CheckCircle2, Mail, MessageCircle, Pencil, Send } from "lucide-react";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import type { Locale } from "@/i18n/config";
import { forms, incotermValues } from "@/content/forms";
import { site } from "@/lib/site";

type Variant = "consultation" | "contact";
type Values = Record<string, string>;

const required: Record<Variant, string[]> = {
  consultation: ["name", "email", "phone", "service", "goods"],
  contact: ["name", "email", "subject", "message"],
};

// Without a mail backend, the form assembles the request and hands it to the visitor's email app or WhatsApp.
// To send server-side later, post `values` to a route handler (e.g. with Resend) instead of opening links.
export default function RequestForm({ locale, variant }: { locale: Locale; variant: Variant }) {
  const t = forms[locale];
  const [values, setValues] = useState<Values>({ flow: "import", mode: "sea", incoterm: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [consent, setConsent] = useState(false);
  const [consentError, setConsentError] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const service = new URLSearchParams(window.location.search).get("service");
    if (service && t.serviceOptions.some((o) => o.value === service)) setValues((v) => ({ ...v, service }));
  }, [t.serviceOptions]);

  const set = (k: string, v: string) => {
    setValues((s) => ({ ...s, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: "" }));
  };

  const validate = () => {
    const e: Record<string, string> = {};
    for (const k of required[variant]) if (!values[k]?.trim()) e[k] = t.required;
    if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) e.email = t.invalidEmail;
    if (values.phone && !/^[+\d][\d\s().-]{6,}$/.test(values.phone)) e.phone = t.invalidPhone;
    setErrors(e);
    setConsentError(!consent);
    return Object.keys(e).length === 0 && consent;
  };

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault();
    if (validate()) {
      setReady(true);
      window.scrollTo({ top: (document.getElementById("request-form")?.offsetTop ?? 0) - 120, behavior: "smooth" });
    } else {
      const first = document.querySelector<HTMLElement>("[aria-invalid='true']");
      first?.focus();
    }
  };

  const label = (opts: { value: string; label: string }[], v?: string) => opts.find((o) => o.value === v)?.label ?? v ?? "";
  const lines = (): string[] => {
    const f = t.fields;
    const rows: [string, string | undefined][] =
      variant === "consultation"
        ? [
            [f.name, values.name], [f.company, values.company], [f.email, values.email], [f.phone, values.phone],
            [f.service, label(t.serviceOptions, values.service)], [f.flow, label(t.flowOptions, values.flow)],
            [f.goods, values.goods], [f.hs, values.hs], [f.origin, values.origin], [f.destination, values.destination],
            [f.incoterm, values.incoterm || t.unknown], [f.mode, label(t.modeOptions, values.mode)], [f.date, values.date],
            [f.message, values.message],
          ]
        : [[f.name, values.name], [f.company, values.company], [f.email, values.email], [f.phone, values.phone], [f.subject, values.subject], [f.message, values.message]];
    return rows.filter(([, v]) => v && v.trim()).map(([k, v]) => `${k}: ${v}`);
  };

  const subject = `${t.emailSubject[variant]} – ${values.name ?? ""}${values.company ? ` (${values.company})` : ""}`;
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines().join("\n"))}`;
  const whatsapp = `${site.whatsapp}?text=${encodeURIComponent(`${subject}\n\n${lines().join("\n")}`)}`;

  if (ready) {
    return (
      <div id="request-form" className="rounded-2xl border border-emerald-200 bg-white p-8 text-center sm:p-12" role="status">
        <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-500" aria-hidden />
        <h3 className="mt-5 text-2xl font-bold text-brand-900">{t.success.title}</h3>
        <p className="mx-auto mt-3 max-w-lg leading-8 text-slate-600">{t.success.text}</p>
        <pre className="mx-auto mt-6 max-h-64 max-w-lg overflow-auto whitespace-pre-wrap rounded-xl bg-slate-50 p-4 text-start font-sans text-sm leading-7 text-slate-700 ring-1 ring-slate-200">
          {lines().join("\n")}
        </pre>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a href={mailto} className="btn-primary px-6 py-3.5">
            <Mail className="h-5 w-5" aria-hidden />
            {t.success.email}
          </a>
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn bg-[#25D366] px-6 py-3.5 text-white hover:brightness-110">
            <MessageCircle className="h-5 w-5" aria-hidden />
            {t.success.whatsapp}
          </a>
          <button type="button" onClick={() => setReady(false)} className="btn-outline px-6 py-3.5">
            <Pencil className="h-4 w-4" aria-hidden />
            {t.success.again}
          </button>
        </div>
      </div>
    );
  }

  const input = "w-full rounded-lg border bg-white px-4 py-3 text-sm outline-none transition focus:border-brand-300 focus:ring-4 focus:ring-brand-100";
  const field = (k: string, el: ReactNode, wide = false) => (
    <div className={wide ? "sm:col-span-2" : undefined}>
      <label htmlFor={`f-${k}`} className="mb-1.5 block text-sm font-semibold text-slate-700">
        {t.fields[k as keyof typeof t.fields]}
        {required[variant].includes(k) && <span className="text-accent-600"> *</span>}
      </label>
      {el}
      {errors[k] && <p id={`e-${k}`} className="mt-1 text-xs font-semibold text-accent-600">{errors[k]}</p>}
    </div>
  );
  const text = (k: string, type = "text", placeholder?: string, dir?: "ltr") => (
    <input
      id={`f-${k}`}
      type={type}
      dir={dir}
      value={values[k] ?? ""}
      placeholder={placeholder}
      onChange={(e) => set(k, e.target.value)}
      aria-invalid={!!errors[k]}
      aria-describedby={errors[k] ? `e-${k}` : undefined}
      className={`${input} ${errors[k] ? "border-accent-600" : "border-slate-200"}`}
    />
  );
  const select = (k: string, opts: { value: string; label: string }[], placeholder?: string) => (
    <select
      id={`f-${k}`}
      value={values[k] ?? ""}
      onChange={(e) => set(k, e.target.value)}
      aria-invalid={!!errors[k]}
      className={`${input} ${errors[k] ? "border-accent-600" : "border-slate-200"}`}
    >
      {placeholder !== undefined && <option value="">{placeholder}</option>}
      {opts.map((o) => (
        <option key={o.value} value={o.value}>{o.label}</option>
      ))}
    </select>
  );
  const area = (k: string, placeholder: string) => (
    <textarea
      id={`f-${k}`}
      rows={5}
      value={values[k] ?? ""}
      placeholder={placeholder}
      onChange={(e) => set(k, e.target.value)}
      aria-invalid={!!errors[k]}
      className={`${input} resize-y ${errors[k] ? "border-accent-600" : "border-slate-200"}`}
    />
  );
  const Section = ({ title, children }: { title: string; children: ReactNode }) => (
    <fieldset className="border-t border-slate-100 pt-6 first:border-0 first:pt-0">
      <legend className="mb-4 text-sm font-bold uppercase tracking-wider text-brand-500">{title}</legend>
      <div className="grid gap-5 sm:grid-cols-2">{children}</div>
    </fieldset>
  );

  return (
    <form id="request-form" onSubmit={onSubmit} noValidate className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
      <Section title={t.sections.contact}>
        {field("name", text("name"))}
        {field("company", text("company"))}
        {field("email", text("email", "email", undefined, "ltr"))}
        {field("phone", text("phone", "tel", "0555 00 00 00", "ltr"))}
      </Section>

      {variant === "consultation" ? (
        <>
          <Section title={t.sections.shipment}>
            {field("service", select("service", t.serviceOptions, "—"))}
            {field("flow", select("flow", t.flowOptions))}
            {field("goods", text("goods", "text", t.placeholders.goods), true)}
            {field("hs", text("hs", "text", t.placeholders.hs, "ltr"))}
            {field("incoterm", select("incoterm", incotermValues.map((v) => ({ value: v, label: v })), t.unknown))}
            {field("origin", text("origin", "text", t.placeholders.origin))}
            {field("destination", text("destination", "text", t.placeholders.destination))}
            {field("mode", select("mode", t.modeOptions))}
            {field("date", text("date", "date"))}
          </Section>
          <Section title={t.sections.details}>{field("message", area("message", t.placeholders.message), true)}</Section>
        </>
      ) : (
        <Section title={t.sections.details}>
          {field("subject", text("subject"), true)}
          {field("message", area("message", t.placeholders.message), true)}
        </Section>
      )}

      <div>
        <label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-slate-600">
          <input
            type="checkbox"
            checked={consent}
            onChange={() => { setConsent(!consent); setConsentError(false); }}
            aria-invalid={consentError}
            className="mt-1 h-4 w-4 shrink-0 accent-brand-500"
          />
          <span>
            {t.fields.consent} <a href={`/${locale}/privacy`} className="font-semibold text-brand-500 underline">↗</a>
          </span>
        </label>
        {consentError && <p className="mt-1 text-xs font-semibold text-accent-600">{t.required}</p>}
      </div>

      <button type="submit" className="btn-primary w-full py-4 text-base sm:w-auto sm:px-10">
        <Send className="h-5 w-5 rtl:-scale-x-100" aria-hidden />
        {t.submit}
      </button>
    </form>
  );
}
