import type { Localized } from "@/lib/page";

export type Incoterm = "EXW" | "FCA" | "FOB" | "CFR" | "CPT" | "CIF" | "CIP";
export type Currency = "EUR" | "USD" | "CNY" | "DZD";

export const incoterms: Incoterm[] = ["EXW", "FCA", "FOB", "CFR", "CPT", "CIF", "CIP"];
export const currencies: Currency[] = ["EUR", "USD", "CNY", "DZD"];
export const dutyRates = [0, 5, 15, 30];
export const vatRates = [19, 9, 0];
// Used only when the visitor leaves insurance empty on a rule that does not include it.
export const defaultInsurancePct = 0.5;

/** Which costs must be added to the invoice value to reach the customs (CIF) value. */
export const needs: Record<Incoterm, { freight: boolean; insurance: boolean }> = {
  EXW: { freight: true, insurance: true },
  FCA: { freight: true, insurance: true },
  FOB: { freight: true, insurance: true },
  CFR: { freight: false, insurance: true },
  CPT: { freight: false, insurance: true },
  CIF: { freight: false, insurance: false },
  CIP: { freight: false, insurance: false },
};

type CalculatorPage = {
  metaTitle: string; metaDescription: string; title: string; subtitle: string;
  steps: { goods: string; transport: string; taxes: string; local: string };
  fields: {
    incoterm: string; value: string; currency: string; rate: string; rateHint: string;
    freight: string; freightHint: string; insurance: string; insuranceHint: string; included: string;
    quantity: string; quantityHint: string;
    duty: string; dutyHint: string; custom: string; other: string; otherHint: string; vat: string;
    local: string; localHint: string;
  };
  incotermHint: { ef: string; c: string; ci: string };
  result: {
    title: string; empty: string; invoice: string; freight: string; insurance: string; estimated: string;
    customsValue: string; duty: string; other: string; vat: string; taxes: string; local: string;
    landed: string; perUnit: string; share: (pct: string) => string;
  };
  print: string; reset: string; disclaimer: string;
  ctaTitle: string; ctaText: string; cta: string;
};

export const calculator: Localized<CalculatorPage> = {
  ar: {
    metaTitle: "حاسبة تكلفة الاستيراد",
    metaDescription: "احسب تقديرياً القيمة الجمركية والحقوق الجمركية والرسم على القيمة المضافة والتكلفة الإجمالية لبضاعتك المستوردة إلى الجزائر بالدينار.",
    title: "حاسبة تكلفة الاستيراد إلى الجزائر",
    subtitle: "أدخل قيمة بضاعتك وشرط التسليم ومصاريف النقل، واحصل على تقدير فوري للرسوم والضرائب والتكلفة الإجمالية عند الوصول بالدينار الجزائري.",
    steps: { goods: "البضاعة والفاتورة", transport: "النقل والتأمين", taxes: "الحقوق والرسوم", local: "المصاريف المحلية" },
    fields: {
      incoterm: "شرط التسليم (Incoterms®)", value: "قيمة الفاتورة", currency: "العملة",
      rate: "سعر الصرف (دينار لكل وحدة)", rateHint: "استعمل سعر الصرف الرسمي لبنك الجزائر يوم الحساب.",
      freight: "مصاريف الشحن حتى الجزائر", freightHint: "بنفس عملة الفاتورة. أضف النقل الداخلي في بلد المنشأ إن كان الشرط EXW.",
      insurance: "التأمين على البضاعة", insuranceHint: "اتركه فارغاً لنحسبه تقديرياً بنسبة 0.5% من القيمة والشحن.",
      included: "مشمول في الشرط المختار",
      quantity: "عدد الوحدات (اختياري)", quantityHint: "لحساب التكلفة الإجمالية للوحدة الواحدة.",
      duty: "نسبة الحقوق الجمركية", dutyHint: "حسب البند التعريفي لبضاعتك. النسب المعمول بها: 0% و5% و15% و30%.", custom: "أخرى",
      other: "رسوم إضافية (%)", otherHint: "مثل الرسم الإضافي المؤقت الوقائي (DAPS) أو رسوم أخرى تخص بعض البضائع. اتركه 0 إن لم تكن متأكداً.",
      vat: "الرسم على القيمة المضافة",
      local: "مصاريف محلية بالدينار", localHint: "مصاريف الميناء والتفريغ وأتعاب العبور والنقل الداخلي، إن كانت معروفة.",
    },
    incotermHint: {
      ef: "القيمة لا تشمل الشحن ولا التأمين، لذلك نضيفهما للوصول إلى القيمة الجمركية.",
      c: "القيمة تشمل الشحن، ونضيف التأمين فقط.",
      ci: "القيمة تشمل الشحن والتأمين، فهي القيمة الجمركية مباشرة.",
    },
    result: {
      title: "التقدير", empty: "أدخل قيمة الفاتورة وسعر الصرف لعرض النتيجة.",
      invoice: "قيمة الفاتورة", freight: "الشحن", insurance: "التأمين", estimated: "تقدير",
      customsValue: "القيمة الجمركية (CIF)", duty: "الحقوق الجمركية", other: "رسوم إضافية", vat: "الرسم على القيمة المضافة",
      taxes: "مجموع الحقوق والرسوم", local: "المصاريف المحلية", landed: "التكلفة الإجمالية عند الوصول",
      perUnit: "تكلفة الوحدة", share: (p) => `الحقوق والرسوم تمثل ${p} من القيمة الجمركية`,
    },
    print: "طباعة التقدير", reset: "إعادة تعيين",
    disclaimer: "هذا تقدير استرشادي فقط. المبالغ النهائية تحددها الجمارك الجزائرية حسب التصنيف الجمركي والمنشأ والاتفاقيات التفضيلية والتنظيم الساري يوم التصريح.",
    ctaTitle: "تريد رقماً دقيقاً لشحنتك؟", ctaText: "نحدد لك البند التعريفي الصحيح والنسب المطبقة والمزايا التي يمكنك الاستفادة منها، ونرسل لك عرضاً شاملاً.", cta: "اطلب تسعيرة دقيقة",
  },
  fr: {
    metaTitle: "Simulateur de coût d’importation",
    metaDescription: "Estimez la valeur en douane, les droits de douane, la TVA et le coût de revient total de vos marchandises importées en Algérie, en dinars.",
    title: "Simulateur de coût d’importation en Algérie",
    subtitle: "Saisissez la valeur de vos marchandises, l’Incoterm et les frais de transport, et obtenez une estimation immédiate des droits, taxes et du coût total rendu en dinars.",
    steps: { goods: "Marchandise et facture", transport: "Transport et assurance", taxes: "Droits et taxes", local: "Frais locaux" },
    fields: {
      incoterm: "Incoterm®", value: "Valeur de la facture", currency: "Devise",
      rate: "Taux de change (DZD par unité)", rateHint: "Utilisez le taux officiel de la Banque d’Algérie du jour.",
      freight: "Fret jusqu’en Algérie", freightHint: "Dans la devise de la facture. Ajoutez le pré-acheminement au départ si l’Incoterm est EXW.",
      insurance: "Assurance marchandises", insuranceHint: "Laissez vide pour une estimation à 0,5 % de la valeur et du fret.",
      included: "Inclus dans l’Incoterm choisi",
      quantity: "Nombre d’unités (facultatif)", quantityHint: "Pour obtenir le coût de revient unitaire.",
      duty: "Taux des droits de douane", dutyHint: "Selon la position tarifaire. Taux en vigueur : 0 %, 5 %, 15 % et 30 %.", custom: "Autre",
      other: "Taxes additionnelles (%)", otherHint: "Par exemple le DAPS ou d’autres taxes propres à certaines marchandises. Laissez 0 en cas de doute.",
      vat: "TVA",
      local: "Frais locaux en DZD", localHint: "Frais portuaires, manutention, honoraires de transit et transport intérieur, s’ils sont connus.",
    },
    incotermHint: {
      ef: "La valeur n’inclut ni le fret ni l’assurance : nous les ajoutons pour obtenir la valeur en douane.",
      c: "La valeur inclut le fret ; nous ajoutons seulement l’assurance.",
      ci: "La valeur inclut le fret et l’assurance : c’est directement la valeur en douane.",
    },
    result: {
      title: "Estimation", empty: "Saisissez la valeur de la facture et le taux de change pour voir le résultat.",
      invoice: "Valeur de la facture", freight: "Fret", insurance: "Assurance", estimated: "estimation",
      customsValue: "Valeur en douane (CAF)", duty: "Droits de douane", other: "Taxes additionnelles", vat: "TVA",
      taxes: "Total droits et taxes", local: "Frais locaux", landed: "Coût de revient total",
      perUnit: "Coût unitaire", share: (p) => `Les droits et taxes représentent ${p} de la valeur en douane`,
    },
    print: "Imprimer l’estimation", reset: "Réinitialiser",
    disclaimer: "Estimation indicative uniquement. Les montants définitifs sont fixés par les Douanes algériennes selon le classement tarifaire, l’origine, les accords préférentiels et la réglementation en vigueur au jour de la déclaration.",
    ctaTitle: "Besoin d’un chiffre exact pour votre expédition ?", ctaText: "Nous déterminons la bonne position tarifaire, les taux applicables et les avantages auxquels vous avez droit, et vous envoyons une offre complète.", cta: "Demander une cotation précise",
  },
  en: {
    metaTitle: "Import cost calculator",
    metaDescription: "Estimate the customs value, customs duty, VAT and total landed cost of goods imported into Algeria, in Algerian dinars.",
    title: "Algeria import cost calculator",
    subtitle: "Enter your goods value, Incoterm and transport costs to get an instant estimate of duties, taxes and total landed cost in Algerian dinars.",
    steps: { goods: "Goods and invoice", transport: "Freight and insurance", taxes: "Duties and taxes", local: "Local costs" },
    fields: {
      incoterm: "Incoterm®", value: "Invoice value", currency: "Currency",
      rate: "Exchange rate (DZD per unit)", rateHint: "Use the Bank of Algeria official rate on the day.",
      freight: "Freight to Algeria", freightHint: "In the invoice currency. Add pre-carriage at origin if the rule is EXW.",
      insurance: "Cargo insurance", insuranceHint: "Leave empty to estimate it at 0.5% of value plus freight.",
      included: "Included in the chosen rule",
      quantity: "Number of units (optional)", quantityHint: "To get the landed cost per unit.",
      duty: "Customs duty rate", dutyHint: "Depends on the tariff line. Rates in force: 0%, 5%, 15% and 30%.", custom: "Other",
      other: "Additional duties (%)", otherHint: "For example DAPS or other duties on specific goods. Leave 0 if unsure.",
      vat: "VAT",
      local: "Local costs in DZD", localHint: "Port and handling charges, forwarding fees and inland transport, if known.",
    },
    incotermHint: {
      ef: "The value excludes freight and insurance, so we add both to reach the customs value.",
      c: "The value includes freight; we add insurance only.",
      ci: "The value includes freight and insurance: it is the customs value.",
    },
    result: {
      title: "Estimate", empty: "Enter the invoice value and exchange rate to see the result.",
      invoice: "Invoice value", freight: "Freight", insurance: "Insurance", estimated: "estimate",
      customsValue: "Customs value (CIF)", duty: "Customs duty", other: "Additional duties", vat: "VAT",
      taxes: "Total duties and taxes", local: "Local costs", landed: "Total landed cost",
      perUnit: "Cost per unit", share: (p) => `Duties and taxes are ${p} of the customs value`,
    },
    print: "Print estimate", reset: "Reset",
    disclaimer: "Indicative estimate only. Final amounts are set by Algerian Customs based on tariff classification, origin, preferential agreements and the rules in force on the day of declaration.",
    ctaTitle: "Need an exact figure for your shipment?", ctaText: "We confirm the right tariff line, the applicable rates and any benefits you qualify for, and send you a full quote.", cta: "Request an exact quote",
  },
};
