import type { Localized } from "@/lib/page";

export type Stage = "docs" | "departed" | "arrived" | "declared" | "inspection" | "released" | "delivered";
/** Order of the stages; a shipment's `stage` (1–7) points into this list. */
export const stages: Stage[] = ["docs", "departed", "arrived", "declared", "inspection", "released", "delivered"];
export type Mode = "sea" | "air" | "road";

export type Carrier = {
  name: string;
  mode: Mode;
  /** Sea: container owner codes and B/L prefixes (4 letters). Air: IATA air waybill prefixes (3 digits). */
  prefixes?: string[];
  /** Express and road: tracking number formats that identify the carrier on their own. */
  pattern?: RegExp;
  url: (n: string) => string;
};

/** Major carriers, recognised from the start of a container, B/L, air waybill or parcel number. */
export const carriers: Carrier[] = [
  // Ocean lines, largest fleets first
  { name: "MSC", mode: "sea", prefixes: ["MSCU", "MEDU", "MSDU", "MSMU", "MSBU"], url: () => "https://www.msc.com/en/track-a-shipment" },
  { name: "Maersk", mode: "sea", prefixes: ["MAEU", "MSKU", "MRKU", "MRSU", "MNBU"], url: (n) => `https://www.maersk.com/tracking/${encodeURIComponent(n)}` },
  { name: "CMA CGM", mode: "sea", prefixes: ["CMAU", "CGMU", "ECMU", "CMDU", "APZU", "APLU", "ANNU"], url: () => "https://www.cma-cgm.com/ebusiness/tracking" },
  { name: "COSCO", mode: "sea", prefixes: ["CSNU", "CBHU", "CCLU", "COSU"], url: () => "https://elines.coscoshipping.com/ebusiness/cargoTracking" },
  { name: "Hapag-Lloyd", mode: "sea", prefixes: ["HLCU", "HLXU", "HAMU", "UACU"], url: () => "https://www.hapag-lloyd.com/en/online-business/track/track-by-container-solution.html" },
  { name: "ONE", mode: "sea", prefixes: ["ONEU", "ONEY"], url: () => "https://ecomm.one-line.com/one-ecom/manage-shipment/cargo-tracking" },
  { name: "Evergreen", mode: "sea", prefixes: ["EGHU", "EMCU", "EGSU", "EISU", "EGLV"], url: () => "https://ct.shipmentlink.com/servlet/TDB1_CargoTracking.do" },
  { name: "HMM", mode: "sea", prefixes: ["HDMU", "HMMU"], url: () => "https://www.hmm21.com/e-service/general/DashBoard.do" },
  { name: "OOCL", mode: "sea", prefixes: ["OOLU", "OOCU"], url: () => "https://www.oocl.com/" },
  { name: "ZIM", mode: "sea", prefixes: ["ZIMU", "ZCSU", "ZILU"], url: () => "https://www.zim.com/tools/track-a-shipment" },
  { name: "Yang Ming", mode: "sea", prefixes: ["YMLU", "YMMU", "YMJA"], url: () => "https://www.yangming.com/en/esolution/cargo_tracking" },
  { name: "Wan Hai", mode: "sea", prefixes: ["WHLU", "WHSU", "WHLC"], url: () => "https://www.wanhai.com/views/cargoTrack/CargoTrack.xhtml" },
  { name: "PIL", mode: "sea", prefixes: ["PCIU", "PILU"], url: () => "https://www.pilship.com/digital-solutions/" },
  { name: "Arkas", mode: "sea", prefixes: ["ARKU"], url: () => "https://www.arkasline.com.tr/" },
  // Air cargo serving Algeria
  { name: "Air Algérie Cargo", mode: "air", prefixes: ["124"], url: () => "https://airalgeriecargo.dz/en/" },
  { name: "Turkish Cargo", mode: "air", prefixes: ["235"], url: () => "https://www.turkishcargo.com/en/cargo-tracking" },
  { name: "Emirates SkyCargo", mode: "air", prefixes: ["176"], url: () => "https://www.skycargo.com/" },
  { name: "Qatar Airways Cargo", mode: "air", prefixes: ["157"], url: () => "https://www.qrcargo.com/s/" },
  { name: "Air France KLM Cargo", mode: "air", prefixes: ["057", "074"], url: () => "https://www.afklcargo.com/" },
  { name: "Lufthansa Cargo", mode: "air", prefixes: ["020"], url: () => "https://www.lufthansa-cargo.com/en/eservices/etracking" },
  { name: "Saudia Cargo", mode: "air", prefixes: ["065"], url: () => "https://www.saudiacargo.com/en/digital-services?tab=trackShipment" },
  { name: "Etihad Cargo", mode: "air", prefixes: ["607"], url: () => "https://www.etihadcargo.com/en" },
  { name: "Ethiopian Cargo", mode: "air", prefixes: ["071"], url: () => "https://cargo.ethiopianairlines.com/" },
  { name: "Royal Air Maroc Cargo", mode: "air", prefixes: ["147"], url: () => "https://cargo.royalairmaroc.com/" },
  { name: "Cargolux", mode: "air", prefixes: ["172"], url: () => "https://www.cargolux.com/track-and-Trace" },
  // Express, road freight and domestic delivery
  { name: "DHL Express", mode: "road", url: (n) => `https://www.dhl.com/dz-en/home/tracking.html?tracking-id=${encodeURIComponent(n)}&submit=1` },
  { name: "UPS", mode: "road", pattern: /^1Z[0-9A-Z]{16}$/, url: (n) => `https://www.ups.com/track?tracknum=${encodeURIComponent(n)}` },
  { name: "FedEx / TNT", mode: "road", url: (n) => `https://www.fedex.com/fedextrack/?trknbr=${encodeURIComponent(n)}` },
  { name: "Aramex", mode: "road", url: (n) => `https://www.aramex.com/track/results?ShipmentNumber=${encodeURIComponent(n)}` },
  { name: "DB Schenker", mode: "road", url: () => "https://www.dbschenker.com/app/tracking-public/" },
  { name: "Kuehne+Nagel", mode: "road", url: () => "https://mykn.kuehne-nagel.com/public-tracking/" },
  { name: "GEODIS", mode: "road", url: () => "https://geodis.com/us-en/track-your-shipment" },
  { name: "EMS Algérie Poste", mode: "road", url: () => "https://www.ems.dz/en/" },
  { name: "Yalidine", mode: "road", url: () => "https://track.yalidine.com/" },
  { name: "ZR Express", mode: "road", url: () => "https://zrexpress.dz/suivi" },
];

/** Finds the carrier from a cleaned number: container/B/L letters, air waybill digits, or a parcel format. */
export function detectCarrier(n: string): Carrier | undefined {
  const awb = n.match(/^(\d{3})\d{8}$/);
  if (awb) return carriers.find((c) => c.mode === "air" && c.prefixes?.includes(awb[1]));
  return carriers.find((c) => c.pattern?.test(n)) ?? (n.length >= 4 ? carriers.find((c) => c.mode === "sea" && c.prefixes?.includes(n.slice(0, 4))) : undefined);
}

type TrackingPage = {
  metaTitle: string; metaDescription: string; title: string; subtitle: string;
  tabs: { file: string; container: string };
  file: {
    intro: string; ref: string; code: string; codeHint: string; submit: string; loading: string;
    notFound: string; error: string; demo: (ref: string, code: string) => string;
  };
  result: {
    mode: Record<Mode, string>; container: string; eta: string; updated: string; current: string; note: string;
    stages: Record<Stage, string>; ask: string; askMessage: (ref: string) => string;
  };
  container: {
    intro: string; label: string; placeholder: string; detected: string; badCheck: string;
    badAwb: string; unknown: string; directory: string; open: string; note: string;
  };
};

export const tracking: Localized<TrackingPage> = {
  ar: {
    metaTitle: "متابعة الشحنات",
    metaDescription: "تابع حالة ملفك لدى CADET TRANSIT من استلام الوثائق إلى رفع اليد الجمركي والتسليم، أو تتبع حاويتك مباشرة لدى الخط الملاحي.",
    title: "تتبّع شحنتك",
    subtitle: "اعرف أين وصلت بضاعتك في أي وقت: من استلام الوثائق والشحن إلى التصريح الجمركي ورفع اليد والتسليم.",
    tabs: { file: "ملف لدى CADET", container: "حاوية، بوليصة أو طرد" },
    file: {
      intro: "أدخل رقم ملفك ورمز المتابعة المرسلين إليك عند فتح الملف.",
      ref: "رقم الملف", code: "رمز المتابعة", codeHint: "4 أرقام تصلك مع رقم الملف، لحماية بيانات شحنتك.",
      submit: "تتبّع الملف", loading: "جارٍ البحث…",
      notFound: "لم نجد ملفاً بهذا الرقم والرمز. تحقق منهما، أو تواصل معنا وسنساعدك.",
      error: "تعذّر الاتصال الآن. أعد المحاولة بعد قليل.",
      demo: (r, c) => `للتجربة: الملف ${r} والرمز ${c}`,
    },
    result: {
      mode: { sea: "شحن بحري", air: "شحن جوي", road: "شحن بري" },
      container: "الحاوية / البوليصة", eta: "الوصول المتوقع", updated: "آخر تحديث", current: "المرحلة الحالية", note: "ملاحظة من فريقنا",
      stages: { docs: "استلام الوثائق وفتح الملف", departed: "الشحن من بلد المنشأ", arrived: "الوصول إلى الجزائر", declared: "إيداع التصريح الجمركي", inspection: "المعاينة والمراقبة", released: "رفع اليد الجمركي", delivered: "التسليم" },
      ask: "اسأل عن ملفك عبر واتساب", askMessage: (r) => `السلام عليكم، أريد معلومات عن الملف ${r}`,
    },
    container: {
      intro: "تتبّع شحنتك مباشرة لدى شركة النقل: حاوية أو بوليصة بحرية، رسالة نقل جوي من 11 رقماً، أو رقم طرد سريع. نتعرف على الشركة من بداية الرقم.",
      label: "رقم الحاوية، البوليصة، رسالة النقل الجوي أو الطرد", placeholder: "MSCU1234566",
      detected: "شركة النقل", badCheck: "رقم الحاوية لا يطابق رقم التحقق في آخره. تأكد من كتابته.",
      badAwb: "رقم رسالة النقل الجوي لا يطابق رقم التحقق في آخره. تأكد من كتابته.",
      unknown: "لم نتعرف على الشركة من هذا الرقم. اختر شركة النقل:", directory: "أو اختر شركة النقل مباشرة:", open: "افتح صفحة التتبع لدى",
      note: "يفتح موقع شركة النقل في نافذة جديدة، وقد يُطلب منك إدخال الرقم هناك. للشحنات التي نتولى تخليصها، استعمل تبويب «ملف لدى CADET» لترى المراحل الجمركية أيضاً.",
    },
  },
  fr: {
    metaTitle: "Suivi des expéditions",
    metaDescription: "Suivez l’état de votre dossier chez CADET TRANSIT, de la réception des documents à la mainlevée et la livraison, ou suivez votre conteneur auprès de la compagnie maritime.",
    title: "Suivez votre expédition",
    subtitle: "Sachez à tout moment où en est votre marchandise : documents, expédition, déclaration en douane, mainlevée et livraison.",
    tabs: { file: "Dossier CADET", container: "Conteneur, B/L, LTA ou colis" },
    file: {
      intro: "Saisissez votre numéro de dossier et le code de suivi reçus à l’ouverture du dossier.",
      ref: "Numéro de dossier", code: "Code de suivi", codeHint: "4 chiffres communiqués avec le numéro de dossier, pour protéger vos données.",
      submit: "Suivre le dossier", loading: "Recherche…",
      notFound: "Aucun dossier ne correspond à ce numéro et ce code. Vérifiez-les ou contactez-nous.",
      error: "Connexion impossible pour le moment. Réessayez dans un instant.",
      demo: (r, c) => `Pour essayer : dossier ${r}, code ${c}`,
    },
    result: {
      mode: { sea: "Fret maritime", air: "Fret aérien", road: "Fret routier" },
      container: "Conteneur / B/L", eta: "Arrivée prévue", updated: "Dernière mise à jour", current: "Étape actuelle", note: "Message de notre équipe",
      stages: { docs: "Réception des documents", departed: "Départ du pays d’origine", arrived: "Arrivée en Algérie", declared: "Dépôt de la déclaration en douane", inspection: "Visite et contrôle", released: "Mainlevée douanière", delivered: "Livraison" },
      ask: "Poser une question sur WhatsApp", askMessage: (r) => `Bonjour, je souhaite des informations sur le dossier ${r}`,
    },
    container: {
      intro: "Suivez votre envoi directement chez le transporteur : conteneur ou connaissement maritime, LTA aérienne à 11 chiffres ou numéro de colis express. Le transporteur est reconnu d’après le début du numéro.",
      label: "Numéro de conteneur, de B/L, de LTA ou de colis", placeholder: "MSCU1234566",
      detected: "Transporteur", badCheck: "Le chiffre de contrôle ne correspond pas. Vérifiez le numéro.",
      badAwb: "Le chiffre de contrôle de la LTA ne correspond pas. Vérifiez le numéro.",
      unknown: "Transporteur non reconnu d’après ce numéro. Choisissez-le :", directory: "Ou choisissez directement le transporteur :", open: "Ouvrir le suivi chez",
      note: "Le site du transporteur s’ouvre dans un nouvel onglet ; il peut vous demander d’y saisir à nouveau le numéro. Pour les expéditions que nous dédouanons, utilisez l’onglet « Dossier CADET » pour voir aussi les étapes douanières.",
    },
  },
  en: {
    metaTitle: "Shipment tracking",
    metaDescription: "Track your CADET TRANSIT file from document receipt to customs release and delivery, or track your container directly with the shipping line.",
    title: "Track your shipment",
    subtitle: "Know where your goods are at any time: documents, departure, customs declaration, release and delivery.",
    tabs: { file: "CADET file", container: "Container, B/L, AWB or parcel" },
    file: {
      intro: "Enter the file number and tracking code we sent you when your file was opened.",
      ref: "File number", code: "Tracking code", codeHint: "4 digits sent with your file number, to protect your shipment data.",
      submit: "Track file", loading: "Searching…",
      notFound: "No file matches this number and code. Check them, or contact us and we will help.",
      error: "We can’t connect right now. Please try again shortly.",
      demo: (r, c) => `To try it: file ${r}, code ${c}`,
    },
    result: {
      mode: { sea: "Sea freight", air: "Air freight", road: "Road freight" },
      container: "Container / B/L", eta: "Expected arrival", updated: "Last update", current: "Current stage", note: "Note from our team",
      stages: { docs: "Documents received", departed: "Departed origin", arrived: "Arrived in Algeria", declared: "Customs declaration lodged", inspection: "Inspection and checks", released: "Customs release", delivered: "Delivered" },
      ask: "Ask about your file on WhatsApp", askMessage: (r) => `Hello, I would like information about file ${r}`,
    },
    container: {
      intro: "Track your shipment directly with the carrier: ocean container or bill of lading, 11-digit air waybill, or express parcel number. We recognise the carrier from the start of the number.",
      label: "Container, B/L, air waybill or parcel number", placeholder: "MSCU1234566",
      detected: "Carrier", badCheck: "The check digit doesn’t match. Please check the number.",
      badAwb: "The air waybill check digit doesn’t match. Please check the number.",
      unknown: "We don’t recognise the carrier from this number. Choose it:", directory: "Or choose the carrier directly:", open: "Open tracking at",
      note: "The carrier’s site opens in a new tab and may ask you to enter the number again. For shipments we clear, use the “CADET file” tab to see the customs stages too.",
    },
  },
};
