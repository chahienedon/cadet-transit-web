import type { Locale } from "@/i18n/config";

export type Party = "S" | "B" | "N"; // Seller, Buyer, No obligation
export type ObligationKey = "exportClearance" | "loading" | "mainCarriage" | "insurance" | "unloading" | "importClearance";
export const obligationKeys: ObligationKey[] = ["exportClearance", "loading", "mainCarriage", "insurance", "unloading", "importClearance"];

export type RuleCode = "EXW" | "FCA" | "CPT" | "CIP" | "DAP" | "DPU" | "DDP" | "FAS" | "FOB" | "CFR" | "CIF";

export type Rule = {
  code: RuleCode;
  group: "any" | "sea";
  obligations: Record<ObligationKey, Party>;
  /** Positions on the 0–4 journey: seller premises, origin terminal, on board/carrier, destination, buyer premises */
  riskAt: number;
  costAt: number;
  transitRisk: "S" | "B";
  insuranceLevel?: "A" | "C";
};

const o = (e: Party, l: Party, m: Party, i: Party, u: Party, im: Party) => ({
  exportClearance: e, loading: l, mainCarriage: m, insurance: i, unloading: u, importClearance: im,
});

export const rules: Rule[] = [
  { code: "EXW", group: "any", obligations: o("B", "B", "B", "N", "B", "B"), riskAt: 0, costAt: 0, transitRisk: "B" },
  { code: "FCA", group: "any", obligations: o("S", "S", "B", "N", "B", "B"), riskAt: 1, costAt: 1, transitRisk: "B" },
  { code: "CPT", group: "any", obligations: o("S", "S", "S", "N", "B", "B"), riskAt: 1, costAt: 3, transitRisk: "B" },
  { code: "CIP", group: "any", obligations: o("S", "S", "S", "S", "B", "B"), riskAt: 1, costAt: 3, transitRisk: "B", insuranceLevel: "A" },
  { code: "DAP", group: "any", obligations: o("S", "S", "S", "N", "B", "B"), riskAt: 3, costAt: 3, transitRisk: "S" },
  { code: "DPU", group: "any", obligations: o("S", "S", "S", "N", "S", "B"), riskAt: 3.5, costAt: 3.5, transitRisk: "S" },
  { code: "DDP", group: "any", obligations: o("S", "S", "S", "N", "B", "S"), riskAt: 3, costAt: 4, transitRisk: "S" },
  { code: "FAS", group: "sea", obligations: o("S", "B", "B", "N", "B", "B"), riskAt: 1.5, costAt: 1.5, transitRisk: "B" },
  { code: "FOB", group: "sea", obligations: o("S", "S", "B", "N", "B", "B"), riskAt: 2, costAt: 2, transitRisk: "B" },
  { code: "CFR", group: "sea", obligations: o("S", "S", "S", "N", "B", "B"), riskAt: 2, costAt: 3, transitRisk: "B" },
  { code: "CIF", group: "sea", obligations: o("S", "S", "S", "S", "B", "B"), riskAt: 2, costAt: 3, transitRisk: "B", insuranceLevel: "C" },
];

type RuleText = { name: string; delivery: string; tip: string; wording: string };

export const ruleText: Record<Locale, Record<RuleCode, RuleText>> = {
  ar: {
    EXW: { name: "التسليم في مقر البائع", delivery: "يضع البائع البضاعة تحت تصرف المشتري في مقره دون تحميلها ودون تخليصها للتصدير.", tip: "أقل التزامات على البائع. انتبه: المشتري مسؤول عن تخليص التصدير في بلد البائع، لذا FCA غالباً خيار أفضل.", wording: "EXW [مكان التسليم المحدد], Incoterms® 2020" },
    FCA: { name: "التسليم للناقل", delivery: "يسلّم البائع البضاعة مخلّصة للتصدير إلى الناقل الذي يعيّنه المشتري، في مقر البائع أو في مكان محدد آخر.", tip: "الخيار الأنسب للحاويات وللمشتري الذي يتحكم في الشحن الرئيسي.", wording: "FCA [مكان التسليم المحدد], Incoterms® 2020" },
    CPT: { name: "أجرة النقل مدفوعة حتى", delivery: "يدفع البائع النقل حتى الوجهة، لكن المخاطر تنتقل للمشتري عند تسليم البضاعة لأول ناقل.", tip: "انتبه للنقطتين المختلفتين: التكلفة تنتقل في الوجهة، والمخاطر في بلد المنشأ.", wording: "CPT [مكان الوجهة المحدد], Incoterms® 2020" },
    CIP: { name: "أجرة النقل والتأمين مدفوعان حتى", delivery: "مثل CPT، ويلتزم البائع إضافة إلى ذلك بتأمين واسع التغطية (شروط معهد لندن A) لصالح المشتري.", tip: "مناسب للحاويات والبضائع عالية القيمة عندما يريد المشتري تأميناً شاملاً يرتّبه البائع.", wording: "CIP [مكان الوجهة المحدد], Incoterms® 2020" },
    DAP: { name: "التسليم في المكان", delivery: "يتحمل البائع كل المخاطر والتكاليف حتى وصول البضاعة جاهزة للتفريغ في مكان الوجهة المتفق عليه.", tip: "التفريغ والتخليص للاستيراد والرسوم على المشتري.", wording: "DAP [مكان الوجهة المحدد], Incoterms® 2020" },
    DPU: { name: "التسليم في المكان مُفرغاً", delivery: "يسلّم البائع البضاعة بعد تفريغها في مكان الوجهة، ويتحمل مخاطر التفريغ.", tip: "الشرط الوحيد الذي يلتزم فيه البائع بالتفريغ. تأكد أن البائع قادر على التفريغ في ذلك المكان.", wording: "DPU [مكان الوجهة المحدد], Incoterms® 2020" },
    DDP: { name: "التسليم مع دفع الرسوم", delivery: "يتحمل البائع كل شيء حتى الوجهة، بما في ذلك التخليص للاستيراد والحقوق والرسوم في بلد المشتري.", tip: "أقصى التزامات على البائع. تحقق من قدرته القانونية على التصرف كمستورد في الجزائر.", wording: "DDP [مكان الوجهة المحدد], Incoterms® 2020" },
    FAS: { name: "التسليم بجانب السفينة", delivery: "يسلّم البائع البضاعة مخلّصة للتصدير بجانب السفينة في ميناء الشحن.", tip: "يستخدم أساساً للبضائع السائبة والمعدات الثقيلة، لا للحاويات.", wording: "FAS [ميناء الشحن المحدد], Incoterms® 2020" },
    FOB: { name: "التسليم على ظهر السفينة", delivery: "يسلّم البائع البضاعة على متن السفينة في ميناء الشحن، وتنتقل المخاطر عندها.", tip: "شائع جداً، لكنه مخصص للنقل البحري. للحاويات يُفضّل FCA.", wording: "FOB [ميناء الشحن المحدد], Incoterms® 2020" },
    CFR: { name: "التكلفة والشحن", delivery: "يدفع البائع الشحن حتى ميناء الوصول، لكن المخاطر تنتقل عند التحميل على السفينة في ميناء الشحن.", tip: "المشتري يتحمل مخاطر الرحلة البحرية دون أن يكون مؤمَّناً تلقائياً، فكّر في تأمين خاص.", wording: "CFR [ميناء الوصول المحدد], Incoterms® 2020" },
    CIF: { name: "التكلفة والتأمين والشحن", delivery: "مثل CFR، مع التزام البائع بتأمين بحد أدنى من التغطية (شروط معهد لندن C).", tip: "التغطية الدنيا قد لا تكفي للبضائع القيّمة؛ يمكن الاتفاق على تغطية أوسع في العقد.", wording: "CIF [ميناء الوصول المحدد], Incoterms® 2020" },
  },
  fr: {
    EXW: { name: "À l'usine", delivery: "Le vendeur met la marchandise à disposition de l'acheteur dans ses locaux, non chargée et non dédouanée à l'export.", tip: "Obligations minimales pour le vendeur. Attention : l'acheteur doit dédouaner à l'export dans le pays du vendeur ; FCA est souvent préférable.", wording: "EXW [lieu de livraison convenu], Incoterms® 2020" },
    FCA: { name: "Franco transporteur", delivery: "Le vendeur remet la marchandise dédouanée à l'export au transporteur désigné par l'acheteur, dans ses locaux ou en un autre lieu convenu.", tip: "Le choix idéal pour les conteneurs et pour l'acheteur qui maîtrise le transport principal.", wording: "FCA [lieu de livraison convenu], Incoterms® 2020" },
    CPT: { name: "Port payé jusqu'à", delivery: "Le vendeur paie le transport jusqu'à destination, mais le risque passe à l'acheteur à la remise au premier transporteur.", tip: "Deux points distincts : le coût est transféré à destination, le risque au départ.", wording: "CPT [lieu de destination convenu], Incoterms® 2020" },
    CIP: { name: "Port payé, assurance comprise, jusqu'à", delivery: "Comme CPT, avec en plus une assurance à couverture étendue (Institute Cargo Clauses A) au profit de l'acheteur.", tip: "Adapté aux conteneurs et aux marchandises de valeur lorsque l'acheteur veut une assurance complète organisée par le vendeur.", wording: "CIP [lieu de destination convenu], Incoterms® 2020" },
    DAP: { name: "Rendu au lieu de destination", delivery: "Le vendeur supporte risques et frais jusqu'à l'arrivée de la marchandise prête à être déchargée au lieu convenu.", tip: "Déchargement, dédouanement import et droits à la charge de l'acheteur.", wording: "DAP [lieu de destination convenu], Incoterms® 2020" },
    DPU: { name: "Rendu au lieu de destination déchargé", delivery: "Le vendeur livre la marchandise déchargée au lieu de destination et supporte le risque du déchargement.", tip: "Seule règle où le vendeur doit décharger. Vérifiez qu'il peut le faire sur ce lieu.", wording: "DPU [lieu de destination convenu], Incoterms® 2020" },
    DDP: { name: "Rendu droits acquittés", delivery: "Le vendeur supporte tout jusqu'à destination, y compris le dédouanement import, les droits et taxes dans le pays de l'acheteur.", tip: "Obligations maximales pour le vendeur. Vérifiez qu'il peut légalement agir comme importateur en Algérie.", wording: "DDP [lieu de destination convenu], Incoterms® 2020" },
    FAS: { name: "Franco le long du navire", delivery: "Le vendeur livre la marchandise dédouanée à l'export le long du navire au port d'embarquement.", tip: "Surtout pour le vrac et les colis lourds, pas pour les conteneurs.", wording: "FAS [port d'embarquement convenu], Incoterms® 2020" },
    FOB: { name: "Franco à bord", delivery: "Le vendeur livre la marchandise à bord du navire au port d'embarquement ; le risque est transféré à ce moment.", tip: "Très courant, mais réservé au maritime. Pour les conteneurs, préférez FCA.", wording: "FOB [port d'embarquement convenu], Incoterms® 2020" },
    CFR: { name: "Coût et fret", delivery: "Le vendeur paie le fret jusqu'au port de destination, mais le risque passe au chargement à bord au port d'embarquement.", tip: "L'acheteur supporte le risque du voyage sans être automatiquement assuré : prévoyez une assurance.", wording: "CFR [port de destination convenu], Incoterms® 2020" },
    CIF: { name: "Coût, assurance et fret", delivery: "Comme CFR, avec une assurance à couverture minimale (Institute Cargo Clauses C) souscrite par le vendeur.", tip: "La couverture minimale peut être insuffisante pour des biens de valeur ; une couverture plus large peut être convenue.", wording: "CIF [port de destination convenu], Incoterms® 2020" },
  },
  en: {
    EXW: { name: "Ex Works", delivery: "The seller places the goods at the buyer's disposal at its premises, not loaded and not cleared for export.", tip: "Minimum obligations for the seller. Note: the buyer must handle export clearance in the seller's country, so FCA is often a better choice.", wording: "EXW [named place of delivery], Incoterms® 2020" },
    FCA: { name: "Free Carrier", delivery: "The seller hands the goods, cleared for export, to the carrier nominated by the buyer, at the seller's premises or another named place.", tip: "The best fit for containers and for buyers who control the main carriage.", wording: "FCA [named place of delivery], Incoterms® 2020" },
    CPT: { name: "Carriage Paid To", delivery: "The seller pays carriage to destination, but risk passes to the buyer when the goods are handed to the first carrier.", tip: "Mind the two different points: cost transfers at destination, risk at origin.", wording: "CPT [named place of destination], Incoterms® 2020" },
    CIP: { name: "Carriage and Insurance Paid To", delivery: "As CPT, and the seller must also buy broad insurance cover (Institute Cargo Clauses A) for the buyer.", tip: "Suits containers and high-value goods when the buyer wants comprehensive cover arranged by the seller.", wording: "CIP [named place of destination], Incoterms® 2020" },
    DAP: { name: "Delivered at Place", delivery: "The seller bears all risk and cost until the goods arrive ready for unloading at the agreed destination.", tip: "Unloading, import clearance and duties fall on the buyer.", wording: "DAP [named place of destination], Incoterms® 2020" },
    DPU: { name: "Delivered at Place Unloaded", delivery: "The seller delivers the goods unloaded at the destination and bears the risk of unloading.", tip: "The only rule where the seller must unload. Make sure the seller can unload at that place.", wording: "DPU [named place of destination], Incoterms® 2020" },
    DDP: { name: "Delivered Duty Paid", delivery: "The seller bears everything to destination, including import clearance, duties and taxes in the buyer's country.", tip: "Maximum obligations for the seller. Check it can legally act as importer in Algeria.", wording: "DDP [named place of destination], Incoterms® 2020" },
    FAS: { name: "Free Alongside Ship", delivery: "The seller delivers the goods, cleared for export, alongside the vessel at the port of shipment.", tip: "Mainly for bulk cargo and heavy equipment, not containers.", wording: "FAS [named port of shipment], Incoterms® 2020" },
    FOB: { name: "Free on Board", delivery: "The seller delivers the goods on board the vessel at the port of shipment; risk passes at that point.", tip: "Very common, but for sea transport only. For containers, prefer FCA.", wording: "FOB [named port of shipment], Incoterms® 2020" },
    CFR: { name: "Cost and Freight", delivery: "The seller pays freight to the port of destination, but risk passes once the goods are on board at the port of shipment.", tip: "The buyer carries the sea-voyage risk without automatic insurance, so consider your own cover.", wording: "CFR [named port of destination], Incoterms® 2020" },
    CIF: { name: "Cost, Insurance and Freight", delivery: "As CFR, with the seller buying minimum insurance cover (Institute Cargo Clauses C).", tip: "Minimum cover may be too little for valuable goods; broader cover can be agreed in the contract.", wording: "CIF [named port of destination], Incoterms® 2020" },
  },
};

export const incotermsUi: Record<Locale, {
  anyMode: string; seaOnly: string; seller: string; buyer: string; sellerShort: string; buyerShort: string; none: string; noneDetail: (party: string) => string;
  obligations: Record<ObligationKey, string>; journey: string[]; riskPasses: string; costPasses: string;
  delivery: string; tip: string; wording: string; responsibilities: string; insuranceA: string; insuranceC: string;
  choose: string; compare: string; rule: string; disclaimer: string; copy: string; copied: string;
}> = {
  ar: {
    anyMode: "لجميع وسائل النقل", seaOnly: "للنقل البحري والنهري فقط", seller: "البائع", buyer: "المشتري", sellerShort: "بائع", buyerShort: "مشترٍ", none: "غير إلزامي",
    noneDetail: (p) => `لا التزام، والمخاطر أثناء النقل على ${p}`,
    obligations: { exportClearance: "التخليص للتصدير", loading: "التحميل على وسيلة النقل الرئيسية", mainCarriage: "النقل الرئيسي (أجرة الشحن)", insurance: "التأمين", unloading: "التفريغ في الوجهة", importClearance: "التخليص للاستيراد والحقوق والرسوم" },
    journey: ["مقر البائع", "محطة المنشأ", "على متن الناقل", "الوجهة", "مقر المشتري"],
    riskPasses: "انتقال المخاطر", costPasses: "انتقال التكاليف", delivery: "نقطة التسليم", tip: "نصيحة الخبير", wording: "الصياغة الصحيحة في العقد",
    responsibilities: "توزيع الالتزامات", insuranceA: "تغطية واسعة (ICC A)", insuranceC: "تغطية دنيا (ICC C)",
    choose: "اختر شرط التسليم", compare: "جدول المقارنة الكامل", rule: "الشرط",
    disclaimer: "ملخص توضيحي لقواعد Incoterms® 2020 الصادرة عن غرفة التجارة الدولية. النص الرسمي والعقد هما المرجع.",
    copy: "نسخ", copied: "تم النسخ",
  },
  fr: {
    anyMode: "Tous modes de transport", seaOnly: "Maritime et fluvial uniquement", seller: "Vendeur", buyer: "Acheteur", sellerShort: "V", buyerShort: "A", none: "Non obligatoire",
    noneDetail: (p) => `Aucune obligation ; risque en transit : ${p}`,
    obligations: { exportClearance: "Dédouanement export", loading: "Chargement sur le transport principal", mainCarriage: "Transport principal (fret)", insurance: "Assurance", unloading: "Déchargement à destination", importClearance: "Dédouanement import, droits et taxes" },
    journey: ["Locaux du vendeur", "Terminal de départ", "À bord / transporteur", "Destination", "Locaux de l'acheteur"],
    riskPasses: "Transfert des risques", costPasses: "Transfert des frais", delivery: "Point de livraison", tip: "Conseil d'expert", wording: "Rédaction correcte dans le contrat",
    responsibilities: "Répartition des obligations", insuranceA: "Couverture étendue (ICC A)", insuranceC: "Couverture minimale (ICC C)",
    choose: "Choisissez une règle", compare: "Tableau comparatif complet", rule: "Règle",
    disclaimer: "Synthèse indicative des règles Incoterms® 2020 de la Chambre de commerce internationale. Le texte officiel et le contrat font foi.",
    copy: "Copier", copied: "Copié",
  },
  en: {
    anyMode: "Any mode of transport", seaOnly: "Sea and inland waterway only", seller: "Seller", buyer: "Buyer", sellerShort: "S", buyerShort: "B", none: "Not required",
    noneDetail: (p) => `No obligation; risk in transit: ${p}`,
    obligations: { exportClearance: "Export clearance", loading: "Loading onto main transport", mainCarriage: "Main carriage (freight)", insurance: "Insurance", unloading: "Unloading at destination", importClearance: "Import clearance, duties & taxes" },
    journey: ["Seller's premises", "Origin terminal", "On board / carrier", "Destination", "Buyer's premises"],
    riskPasses: "Risk transfers", costPasses: "Cost transfers", delivery: "Delivery point", tip: "Expert tip", wording: "Correct contract wording",
    responsibilities: "Who does what", insuranceA: "Broad cover (ICC A)", insuranceC: "Minimum cover (ICC C)",
    choose: "Choose a rule", compare: "Full comparison table", rule: "Rule",
    disclaimer: "An explanatory summary of the ICC's Incoterms® 2020 rules. The official text and your contract prevail.",
    copy: "Copy", copied: "Copied",
  },
};
