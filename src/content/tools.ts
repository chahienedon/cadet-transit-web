import type { Localized } from "@/lib/page";

type ToolsPages = {
  hub: { metaTitle: string; metaDescription: string; title: string; subtitle: string; open: string;
    cards: { href: string; key: "calculator" | "tracking" | "incoterms" | "checklist" | "glossary" | "consultation"; title: string; text: string }[] };
  incoterms: { metaTitle: string; metaDescription: string; title: string; subtitle: string;
    howTitle: string; how: string[]; needHelp: string; needHelpText: string; needHelpCta: string };
  checklist: { metaTitle: string; metaDescription: string; title: string; subtitle: string; flowLabel: string; import: string; export: string;
    optionsLabel: string; options: { preferential: string; agrifood: string; regulated: string };
    groups: Record<DocGroup, string>; progress: (done: number, total: number) => string; print: string; reset: string;
    disclaimer: string; helpTitle: string; helpText: string; helpCta: string };
};

export type DocGroup = "company" | "commercial" | "bank" | "transport" | "customs" | "origin" | "control";
export type Flow = "import" | "export";
export type DocCondition = "preferential" | "agrifood" | "regulated";
export type Doc = { id: string; group: DocGroup; flows: Flow[]; when?: DocCondition; title: string; note: string };

export const tools: Localized<ToolsPages> = {
  ar: {
    hub: {
      metaTitle: "حاسبة ودليل التجارة", metaDescription: "أدوات مجانية للمستوردين والمصدرين في الجزائر: دليل Incoterms® 2020، قائمة المستندات الجمركية، قاموس المصطلحات، وطلب استشارة.",
      title: "حاسبة ودليل التجارة الدولية", subtitle: "أدوات مجانية وعملية تساعدك على اتخاذ القرار الصحيح قبل الشحن: من يتحمل ماذا، وأي مستندات تحتاج، وما معنى كل مصطلح.", open: "افتح الأداة",
      cards: [
        { href: "/trade-tools/cost-calculator", key: "calculator", title: "حاسبة تكلفة الاستيراد", text: "قدّر القيمة الجمركية والحقوق والرسم على القيمة المضافة والتكلفة الإجمالية لبضاعتك بالدينار قبل أن تشحن." },
        { href: "/trade-tools/shipment-tracking", key: "tracking", title: "متابعة الشحنات", text: "تابع ملفك لدينا من استلام الوثائق إلى رفع اليد والتسليم، أو تتبع شحنتك لدى أكثر من 35 شركة نقل بحري وجوي وبري." },
        { href: "/trade-tools/incoterms", key: "incoterms", title: "دليل Incoterms® 2020 التفاعلي", text: "اختر الشرط وشاهد فوراً توزيع التكاليف والمخاطر والتأمين والتخليص بين البائع والمشتري." },
        { href: "/trade-tools/customs-checklist", key: "checklist", title: "قائمة التثبت من المستندات الجمركية", text: "حدّد استيراد أو تصدير وطبيعة بضاعتك، واحصل على قائمة مستندات قابلة للطباعة." },
        { href: "/trade-tools/glossary", key: "glossary", title: "قاموس مصطلحات التجارة الدولية", text: "تعريفات واضحة لأكثر المصطلحات استعمالاً في الشحن والجمارك والعقود." },
        { href: "/trade-tools/consultation-request", key: "consultation", title: "طلب استشارة جمركية وقانونية", text: "أرسل بيانات شحنتك أو عقدك ويعود إليك خبير بتقييم مبدئي خلال 24 ساعة عمل." },
      ],
    },
    incoterms: {
      metaTitle: "دليل Incoterms® 2020", metaDescription: "أداة تفاعلية تشرح قواعد Incoterms® 2020 الإحدى عشرة: EXW وFCA وFOB وCIF وDDP وغيرها، ومن يتحمل التكاليف والمخاطر والتخليص.",
      title: "دليل Incoterms® 2020 التفاعلي", subtitle: "اختر شرط التسليم لترى نقطة انتقال المخاطر والتكاليف، ومن يتحمل التخليص والنقل والتأمين، والصياغة الصحيحة في العقد.",
      howTitle: "كيف تستخدم الدليل", how: ["اختر الشرط المتفق عليه أو الذي تفكر فيه.", "لاحظ الفرق بين نقطة انتقال المخاطر ونقطة انتقال التكاليف.", "راجع توزيع الالتزامات وانسخ الصياغة الصحيحة إلى عقدك."],
      needHelp: "غير متأكد من الشرط المناسب لصفقتك؟", needHelpText: "نساعدك على اختيار الشرط وصياغته بما يحمي مصالحك ويتوافق مع التخليص في الجزائر.", needHelpCta: "اطلب رأي خبير",
    },
    checklist: {
      metaTitle: "قائمة المستندات الجمركية", metaDescription: "قائمة تفاعلية بالمستندات التجارية والبنكية والنقل والجمارك المطلوبة للاستيراد والتصدير في الجزائر.",
      title: "قائمة التثبت من المستندات الجمركية", subtitle: "اختر نوع العملية وطبيعة البضاعة، ثم أشّر على المستندات المتوفرة لديك لتعرف ما ينقص ملفك قبل الشحن.",
      flowLabel: "نوع العملية", import: "استيراد إلى الجزائر", export: "تصدير من الجزائر",
      optionsLabel: "خصائص الشحنة", options: { preferential: "أطلب الاستفادة من تخفيض جمركي (الاتحاد الأوروبي، GZALE، الأردن، تونس)", agrifood: "منتجات غذائية أو فلاحية أو حيوانية", regulated: "بضائع خاضعة لرقابة تقنية أو ترخيص (كهربائية، طبية، تجميل...)" },
      groups: { company: "وثائق المؤسسة", commercial: "المستندات التجارية", bank: "المستندات البنكية", transport: "النقل والتأمين", customs: "التصريح الجمركي", origin: "المنشأ والأفضلية", control: "الرقابة والمطابقة" },
      progress: (d, t) => `${d} من ${t} مستندات جاهزة`, print: "طباعة القائمة", reset: "إعادة تعيين",
      disclaimer: "قائمة استرشادية عامة. قد تختلف المتطلبات حسب البند التعريفي وبلد المنشأ والتنظيم الساري، ونؤكدها لك لكل شحنة.",
      helpTitle: "تريد مراجعة ملفك قبل الشحن؟", helpText: "أرسل لنا قائمة مستنداتك ونخبرك بما ينقص وبالمخاطر المحتملة.", helpCta: "اطلب مراجعة الملف",
    },
  },
  fr: {
    hub: {
      metaTitle: "Outils et guide du commerce", metaDescription: "Outils gratuits pour importateurs et exportateurs en Algérie : guide Incoterms® 2020, checklist des documents douaniers, glossaire et demande de consultation.",
      title: "Outils et guide du commerce international", subtitle: "Des outils gratuits et pratiques pour bien décider avant d'expédier : qui supporte quoi, quels documents préparer et que signifie chaque terme.", open: "Ouvrir l'outil",
      cards: [
        { href: "/trade-tools/cost-calculator", key: "calculator", title: "Simulateur de coût d’importation", text: "Estimez la valeur en douane, les droits, la TVA et le coût de revient total en dinars avant d’expédier." },
        { href: "/trade-tools/shipment-tracking", key: "tracking", title: "Suivi des expéditions", text: "Suivez votre dossier, de la réception des documents à la mainlevée et la livraison, ou votre envoi chez plus de 35 transporteurs maritimes, aériens et routiers." },
        { href: "/trade-tools/incoterms", key: "incoterms", title: "Guide interactif Incoterms® 2020", text: "Choisissez une règle et visualisez la répartition des coûts, risques, assurance et formalités." },
        { href: "/trade-tools/customs-checklist", key: "checklist", title: "Checklist des documents douaniers", text: "Indiquez import ou export et la nature des marchandises pour obtenir une liste imprimable." },
        { href: "/trade-tools/glossary", key: "glossary", title: "Glossaire du commerce international", text: "Des définitions claires des termes les plus utilisés en transport, douane et contrats." },
        { href: "/trade-tools/consultation-request", key: "consultation", title: "Demande de consultation douanière et juridique", text: "Envoyez les données de votre expédition ou contrat : un expert vous répond sous 24 heures ouvrées." },
      ],
    },
    incoterms: {
      metaTitle: "Guide Incoterms® 2020", metaDescription: "Outil interactif expliquant les 11 règles Incoterms® 2020 : EXW, FCA, FOB, CIF, DDP… qui paie, qui supporte le risque et qui dédouane.",
      title: "Guide interactif Incoterms® 2020", subtitle: "Choisissez une règle pour voir où passent les risques et les frais, qui assure le dédouanement, le transport et l'assurance, et la bonne rédaction contractuelle.",
      howTitle: "Comment utiliser le guide", how: ["Choisissez la règle convenue ou envisagée.", "Repérez la différence entre transfert des risques et transfert des frais.", "Vérifiez la répartition des obligations et copiez la rédaction correcte dans votre contrat."],
      needHelp: "Pas sûr de la règle adaptée à votre opération ?", needHelpText: "Nous vous aidons à choisir et rédiger l'Incoterm qui protège vos intérêts et s'articule avec le dédouanement en Algérie.", needHelpCta: "Demander l'avis d'un expert",
    },
    checklist: {
      metaTitle: "Checklist des documents douaniers", metaDescription: "Checklist interactive des documents commerciaux, bancaires, de transport et douaniers pour importer et exporter en Algérie.",
      title: "Checklist des documents douaniers", subtitle: "Choisissez le type d'opération et la nature des marchandises, puis cochez les documents dont vous disposez pour voir ce qui manque avant l'expédition.",
      flowLabel: "Type d'opération", import: "Importation en Algérie", export: "Exportation depuis l'Algérie",
      optionsLabel: "Caractéristiques de l'expédition", options: { preferential: "Je demande un tarif préférentiel (UE, GZALE, Jordanie, Tunisie)", agrifood: "Produits alimentaires, agricoles ou d'origine animale", regulated: "Marchandises soumises à contrôle technique ou autorisation (électrique, médical, cosmétique…)" },
      groups: { company: "Documents de l'entreprise", commercial: "Documents commerciaux", bank: "Documents bancaires", transport: "Transport et assurance", customs: "Déclaration en douane", origin: "Origine et préférence", control: "Contrôle et conformité" },
      progress: (d, t) => `${d} documents prêts sur ${t}`, print: "Imprimer la liste", reset: "Réinitialiser",
      disclaimer: "Liste indicative. Les exigences varient selon la position tarifaire, l'origine et la réglementation en vigueur ; nous les confirmons pour chaque expédition.",
      helpTitle: "Faire vérifier votre dossier avant l'expédition ?", helpText: "Envoyez-nous votre liste de documents : nous vous indiquons ce qui manque et les risques éventuels.", helpCta: "Faire vérifier mon dossier",
    },
  },
  en: {
    hub: {
      metaTitle: "Trade tools & guide", metaDescription: "Free tools for importers and exporters in Algeria: Incoterms® 2020 guide, customs document checklist, trade glossary and consultation request.",
      title: "International trade tools & guide", subtitle: "Free, practical tools to help you decide before you ship: who bears what, which documents you need, and what every term means.", open: "Open tool",
      cards: [
        { href: "/trade-tools/cost-calculator", key: "calculator", title: "Import cost calculator", text: "Estimate customs value, duty, VAT and total landed cost in dinars before you ship." },
        { href: "/trade-tools/shipment-tracking", key: "tracking", title: "Shipment tracking", text: "Follow your file from document receipt to customs release and delivery, or track it with 35+ sea, air and road carriers." },
        { href: "/trade-tools/incoterms", key: "incoterms", title: "Interactive Incoterms® 2020 guide", text: "Pick a rule and instantly see how costs, risk, insurance and clearance split between buyer and seller." },
        { href: "/trade-tools/customs-checklist", key: "checklist", title: "Customs document checklist", text: "Choose import or export and the nature of your goods to get a printable document list." },
        { href: "/trade-tools/glossary", key: "glossary", title: "International trade glossary", text: "Clear definitions of the terms most used in shipping, customs and contracts." },
        { href: "/trade-tools/consultation-request", key: "consultation", title: "Customs & legal consultation request", text: "Send your shipment or contract details and an expert replies within 24 business hours." },
      ],
    },
    incoterms: {
      metaTitle: "Incoterms® 2020 guide", metaDescription: "An interactive tool explaining the 11 Incoterms® 2020 rules: EXW, FCA, FOB, CIF, DDP and more, and who bears cost, risk and clearance.",
      title: "Interactive Incoterms® 2020 guide", subtitle: "Pick a rule to see where risk and cost transfer, who handles clearance, carriage and insurance, and the correct contract wording.",
      howTitle: "How to use the guide", how: ["Pick the rule you've agreed or are considering.", "Note the difference between where risk transfers and where cost transfers.", "Check who does what and copy the correct wording into your contract."],
      needHelp: "Not sure which rule fits your deal?", needHelpText: "We help you choose and word the rule that protects your interests and works with clearance in Algeria.", needHelpCta: "Ask an expert",
    },
    checklist: {
      metaTitle: "Customs document checklist", metaDescription: "An interactive checklist of the commercial, banking, transport and customs documents needed to import into and export from Algeria.",
      title: "Customs document checklist", subtitle: "Choose the type of operation and the nature of your goods, then tick the documents you have to see what's missing before you ship.",
      flowLabel: "Type of operation", import: "Import into Algeria", export: "Export from Algeria",
      optionsLabel: "Shipment characteristics", options: { preferential: "I'm claiming a preferential duty rate (EU, GAFTA, Jordan, Tunisia)", agrifood: "Food, agricultural or animal products", regulated: "Goods under technical control or licensing (electrical, medical, cosmetics…)" },
      groups: { company: "Company documents", commercial: "Commercial documents", bank: "Banking documents", transport: "Transport & insurance", customs: "Customs declaration", origin: "Origin & preference", control: "Control & conformity" },
      progress: (d, t) => `${d} of ${t} documents ready`, print: "Print list", reset: "Reset",
      disclaimer: "An indicative list. Requirements vary with the tariff line, origin and regulations in force; we confirm them for every shipment.",
      helpTitle: "Want your file checked before shipping?", helpText: "Send us your document list and we'll tell you what's missing and any risks.", helpCta: "Have my file checked",
    },
  },
};

export const documents: Localized<Doc[]> = {
  ar: [
    { id: "rc", group: "company", flows: ["import", "export"], title: "مستخرج السجل التجاري", note: "يجب أن يتضمن النشاط المناسب (استيراد أو تصدير) للبضاعة المعنية." },
    { id: "nif", group: "company", flows: ["import", "export"], title: "رقم التعريف الجبائي (NIF)", note: "مع بطاقة التعريف الإحصائي ووثائق المؤسسة المحيّنة." },
    { id: "contract", group: "commercial", flows: ["import", "export"], title: "العقد أو الفاتورة الأولية (Proforma)", note: "يحدد البضاعة والسعر وشرط Incoterms® وطريقة الدفع." },
    { id: "invoice", group: "commercial", flows: ["import", "export"], title: "الفاتورة التجارية", note: "مفصلة: الوصف الدقيق، الكمية، السعر الوحدوي، القيمة الإجمالية، شرط التسليم، والمنشأ." },
    { id: "packing", group: "commercial", flows: ["import", "export"], title: "قائمة التعبئة (Packing list)", note: "عدد الطرود، الأوزان الصافية والإجمالية، والأبعاد." },
    { id: "domiciliation", group: "bank", flows: ["import"], title: "التوطين البنكي لعملية الاستيراد", note: "يتم لدى البنك قبل الشحن، وهو شرط لتسديد قيمة الاستيراد." },
    { id: "domiciliationExport", group: "bank", flows: ["export"], title: "التوطين البنكي لعملية التصدير", note: "مع الالتزام بإعادة تحويل العائدات وفق التنظيم الساري." },
    { id: "transportDoc", group: "transport", flows: ["import", "export"], title: "مستند النقل: B/L أو AWB أو CMR", note: "بوليصة الشحن البحري أو الجوي أو سند النقل البري حسب وسيلة النقل." },
    { id: "freight", group: "transport", flows: ["import"], title: "إثبات تكاليف الشحن والتأمين", note: "ضروري لتحديد القيمة الجمركية عند الشراء بشروط EXW أو FCA أو FOB." },
    { id: "insurance", group: "transport", flows: ["import", "export"], title: "شهادة أو وثيقة التأمين", note: "حسب شرط Incoterms® والتزامات التأمين المعمول بها." },
    { id: "declaration", group: "customs", flows: ["import"], title: "التصريح الجمركي للاستيراد عبر ALCES", note: "يعدّه ويودعه الوكيل لدى الجمارك (المعشّر) على أساس المستندات أعلاه." },
    { id: "declarationExport", group: "customs", flows: ["export"], title: "التصريح الجمركي للتصدير عبر ALCES", note: "يودَع قبل الشحن لدى مكتب الجمارك المختص." },
    { id: "origin", group: "origin", flows: ["export"], title: "شهادة المنشأ", note: "تصدرها الغرفة الجزائرية للتجارة والصناعة عند طلب بلد الاستيراد." },
    { id: "eur1", group: "origin", flows: ["import", "export"], when: "preferential", title: "شهادة EUR.1 أو تصريح المنشأ (الاتحاد الأوروبي)", note: "لازمة للاستفادة من الأفضلية في إطار اتفاق الشراكة الجزائر–الاتحاد الأوروبي." },
    { id: "gzale", group: "origin", flows: ["import", "export"], when: "preferential", title: "شهادة منشأ عربية (GZALE / الأردن / تونس)", note: "وفق نموذج الاتفاق المعني وقواعد المنشأ الخاصة به." },
    { id: "phyto", group: "control", flows: ["import", "export"], when: "agrifood", title: "الشهادة الصحية النباتية أو البيطرية", note: "للمنتجات النباتية والحيوانية، صادرة عن السلطة المختصة في بلد التصدير." },
    { id: "analysis", group: "control", flows: ["import"], when: "agrifood", title: "شهادة التحليل أو المطابقة الغذائية", note: "قد تطلبها مصالح رقابة الجودة وقمع الغش عند الحدود." },
    { id: "conformity", group: "control", flows: ["import"], when: "regulated", title: "شهادة المطابقة أو الاعتماد التقني", note: "للمنتجات الخاضعة لمعايير تقنية أو صحية (كهربائية، طبية، تجميل...)." },
    { id: "licence", group: "control", flows: ["import", "export"], when: "regulated", title: "الترخيص أو الرخصة المسبقة", note: "للبضائع التي يشترط التنظيم ترخيصاً لاستيرادها أو تصديرها." },
  ],
  fr: [
    { id: "rc", group: "company", flows: ["import", "export"], title: "Extrait du registre du commerce", note: "Il doit couvrir l'activité adéquate (import ou export) pour la marchandise concernée." },
    { id: "nif", group: "company", flows: ["import", "export"], title: "Numéro d'identification fiscale (NIF)", note: "Avec la carte d'identification statistique et les documents de l'entreprise à jour." },
    { id: "contract", group: "commercial", flows: ["import", "export"], title: "Contrat ou facture proforma", note: "Précise la marchandise, le prix, l'Incoterm® et le mode de paiement." },
    { id: "invoice", group: "commercial", flows: ["import", "export"], title: "Facture commerciale", note: "Détaillée : désignation précise, quantités, prix unitaire, valeur totale, Incoterm et origine." },
    { id: "packing", group: "commercial", flows: ["import", "export"], title: "Liste de colisage", note: "Nombre de colis, poids nets et bruts, dimensions." },
    { id: "domiciliation", group: "bank", flows: ["import"], title: "Domiciliation bancaire de l'importation", note: "Réalisée auprès de la banque avant l'expédition ; condition du règlement de l'importation." },
    { id: "domiciliationExport", group: "bank", flows: ["export"], title: "Domiciliation bancaire de l'exportation", note: "Avec l'engagement de rapatriement des recettes selon la réglementation en vigueur." },
    { id: "transportDoc", group: "transport", flows: ["import", "export"], title: "Titre de transport : B/L, LTA ou CMR", note: "Connaissement maritime, lettre de transport aérien ou lettre de voiture selon le mode." },
    { id: "freight", group: "transport", flows: ["import"], title: "Justificatifs du fret et de l'assurance", note: "Nécessaires pour établir la valeur en douane en cas d'achat EXW, FCA ou FOB." },
    { id: "insurance", group: "transport", flows: ["import", "export"], title: "Certificat ou police d'assurance", note: "Selon l'Incoterm® et les obligations d'assurance applicables." },
    { id: "declaration", group: "customs", flows: ["import"], title: "Déclaration en douane à l'import sur ALCES", note: "Établie et déposée par le commissionnaire en douane sur la base des documents ci-dessus." },
    { id: "declarationExport", group: "customs", flows: ["export"], title: "Déclaration en douane à l'export sur ALCES", note: "Déposée avant l'embarquement auprès du bureau de douane compétent." },
    { id: "origin", group: "origin", flows: ["export"], title: "Certificat d'origine", note: "Délivré par la Chambre algérienne de commerce et d'industrie à la demande du pays importateur." },
    { id: "eur1", group: "origin", flows: ["import", "export"], when: "preferential", title: "EUR.1 ou déclaration d'origine (UE)", note: "Indispensable pour la préférence prévue par l'Accord d'association Algérie–UE." },
    { id: "gzale", group: "origin", flows: ["import", "export"], when: "preferential", title: "Certificat d'origine arabe (GZALE / Jordanie / Tunisie)", note: "Selon le modèle de l'accord concerné et ses règles d'origine." },
    { id: "phyto", group: "control", flows: ["import", "export"], when: "agrifood", title: "Certificat phytosanitaire ou vétérinaire", note: "Pour les produits végétaux et animaux, délivré par l'autorité compétente du pays exportateur." },
    { id: "analysis", group: "control", flows: ["import"], when: "agrifood", title: "Bulletin d'analyse ou certificat de conformité alimentaire", note: "Peut être exigé par les services de contrôle de la qualité aux frontières." },
    { id: "conformity", group: "control", flows: ["import"], when: "regulated", title: "Certificat de conformité ou homologation technique", note: "Pour les produits soumis à des normes techniques ou sanitaires (électrique, médical, cosmétique…)." },
    { id: "licence", group: "control", flows: ["import", "export"], when: "regulated", title: "Licence ou autorisation préalable", note: "Pour les marchandises dont l'import ou l'export est soumis à autorisation." },
  ],
  en: [
    { id: "rc", group: "company", flows: ["import", "export"], title: "Commercial register extract", note: "Must cover the right activity (import or export) for the goods concerned." },
    { id: "nif", group: "company", flows: ["import", "export"], title: "Tax identification number (NIF)", note: "Together with the statistical ID card and up-to-date company documents." },
    { id: "contract", group: "commercial", flows: ["import", "export"], title: "Contract or proforma invoice", note: "States the goods, price, Incoterms® rule and payment method." },
    { id: "invoice", group: "commercial", flows: ["import", "export"], title: "Commercial invoice", note: "Detailed: precise description, quantities, unit price, total value, delivery term and origin." },
    { id: "packing", group: "commercial", flows: ["import", "export"], title: "Packing list", note: "Number of packages, net and gross weights, dimensions." },
    { id: "domiciliation", group: "bank", flows: ["import"], title: "Bank domiciliation of the import", note: "Completed with the bank before shipment; a condition for paying for the import." },
    { id: "domiciliationExport", group: "bank", flows: ["export"], title: "Bank domiciliation of the export", note: "With the commitment to repatriate proceeds under the regulations in force." },
    { id: "transportDoc", group: "transport", flows: ["import", "export"], title: "Transport document: B/L, AWB or CMR", note: "Bill of lading, air waybill or road consignment note, depending on the mode." },
    { id: "freight", group: "transport", flows: ["import"], title: "Proof of freight and insurance costs", note: "Needed to establish customs value when buying EXW, FCA or FOB." },
    { id: "insurance", group: "transport", flows: ["import", "export"], title: "Insurance certificate or policy", note: "According to the Incoterms® rule and applicable insurance obligations." },
    { id: "declaration", group: "customs", flows: ["import"], title: "Import customs declaration on ALCES", note: "Prepared and filed by the customs broker based on the documents above." },
    { id: "declarationExport", group: "customs", flows: ["export"], title: "Export customs declaration on ALCES", note: "Filed before loading at the competent customs office." },
    { id: "origin", group: "origin", flows: ["export"], title: "Certificate of origin", note: "Issued by the Algerian Chamber of Commerce and Industry when the importing country requires it." },
    { id: "eur1", group: "origin", flows: ["import", "export"], when: "preferential", title: "EUR.1 or origin declaration (EU)", note: "Required for preference under the EU–Algeria Association Agreement." },
    { id: "gzale", group: "origin", flows: ["import", "export"], when: "preferential", title: "Arab certificate of origin (GAFTA / Jordan / Tunisia)", note: "On the form of the agreement concerned, meeting its rules of origin." },
    { id: "phyto", group: "control", flows: ["import", "export"], when: "agrifood", title: "Phytosanitary or veterinary certificate", note: "For plant and animal products, issued by the competent authority of the exporting country." },
    { id: "analysis", group: "control", flows: ["import"], when: "agrifood", title: "Analysis report or food conformity certificate", note: "May be required by border quality-control services." },
    { id: "conformity", group: "control", flows: ["import"], when: "regulated", title: "Certificate of conformity or technical approval", note: "For products subject to technical or health standards (electrical, medical, cosmetics…)." },
    { id: "licence", group: "control", flows: ["import", "export"], when: "regulated", title: "Licence or prior authorisation", note: "For goods whose import or export requires authorisation." },
  ],
};
