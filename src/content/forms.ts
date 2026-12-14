import type { Localized } from "@/lib/page";

export type FormCopy = {
  required: string;
  invalidEmail: string;
  invalidPhone: string;
  fields: {
    name: string; company: string; email: string; phone: string; service: string; flow: string; goods: string; hs: string;
    origin: string; destination: string; incoterm: string; mode: string; date: string; message: string; consent: string; subject: string;
  };
  placeholders: { goods: string; message: string; hs: string; origin: string; destination: string };
  serviceOptions: { value: string; label: string }[];
  flowOptions: { value: string; label: string }[];
  modeOptions: { value: string; label: string }[];
  unknown: string;
  sections: { contact: string; shipment: string; details: string };
  submit: string;
  success: { title: string; text: string; email: string; whatsapp: string; again: string };
  emailSubject: { consultation: string; contact: string };
};

const incotermValues = ["EXW", "FCA", "CPT", "CIP", "DAP", "DPU", "DDP", "FAS", "FOB", "CFR", "CIF"];
export { incotermValues };

export const forms: Localized<FormCopy> = {
  ar: {
    required: "هذا الحقل مطلوب", invalidEmail: "أدخل بريداً إلكترونياً صحيحاً", invalidPhone: "أدخل رقم هاتف صحيحاً",
    fields: { name: "الاسم الكامل", company: "المؤسسة", email: "البريد الإلكتروني", phone: "الهاتف / واتساب", service: "الخدمة المطلوبة", flow: "نوع العملية", goods: "وصف البضاعة", hs: "البند التعريفي (إن وجد)", origin: "بلد المنشأ / الانطلاق", destination: "بلد الوجهة", incoterm: "شرط Incoterms®", mode: "وسيلة النقل", date: "التاريخ المتوقع للشحن", message: "تفاصيل إضافية", consent: "أوافق على استعمال بياناتي للرد على طلبي فقط، وفق سياسة الخصوصية.", subject: "الموضوع" },
    placeholders: { goods: "مثال: قطع غيار سيارات، 2 حاوية 40 قدم", message: "اشرح وضعك أو سؤالك بالتفصيل...", hs: "مثال: 8708.99", origin: "مثال: الصين", destination: "مثال: الجزائر" },
    serviceOptions: [ { value: "customs-clearance", label: "التخليص الجمركي" }, { value: "trade-legal-consulting", label: "استشارة قانونية" }, { value: "freight-logistics", label: "الشحن واللوجستيات" }, { value: "other", label: "أخرى / لست متأكداً" } ],
    flowOptions: [ { value: "import", label: "استيراد" }, { value: "export", label: "تصدير" }, { value: "transit", label: "عبور" } ],
    modeOptions: [ { value: "sea", label: "بحري" }, { value: "air", label: "جوي" }, { value: "road", label: "بري" }, { value: "multimodal", label: "متعدد الوسائط" } ],
    unknown: "غير محدد",
    sections: { contact: "بيانات الاتصال", shipment: "بيانات الشحنة", details: "تفاصيل الطلب" },
    submit: "تجهيز الطلب وإرساله",
    success: { title: "طلبك جاهز للإرسال", text: "اختر الطريقة الأنسب لإرسال طلبك إلينا. سيصلنا بكل البيانات التي أدخلتها، ونرد عليك خلال 24 ساعة عمل.", email: "إرسال عبر البريد", whatsapp: "إرسال عبر واتساب", again: "تعديل الطلب" },
    emailSubject: { consultation: "طلب استشارة", contact: "رسالة من الموقع" },
  },
  fr: {
    required: "Ce champ est obligatoire", invalidEmail: "Saisissez une adresse e-mail valide", invalidPhone: "Saisissez un numéro valide",
    fields: { name: "Nom complet", company: "Entreprise", email: "E-mail", phone: "Téléphone / WhatsApp", service: "Service souhaité", flow: "Type d'opération", goods: "Description de la marchandise", hs: "Position tarifaire (si connue)", origin: "Pays d'origine / départ", destination: "Pays de destination", incoterm: "Incoterm®", mode: "Mode de transport", date: "Date d'expédition prévue", message: "Précisions", consent: "J'accepte que mes données soient utilisées uniquement pour répondre à ma demande, conformément à la politique de confidentialité.", subject: "Objet" },
    placeholders: { goods: "Ex. : pièces automobiles, 2 conteneurs 40'", message: "Décrivez votre situation ou votre question…", hs: "Ex. : 8708.99", origin: "Ex. : Chine", destination: "Ex. : Algérie" },
    serviceOptions: [ { value: "customs-clearance", label: "Dédouanement" }, { value: "trade-legal-consulting", label: "Conseil juridique" }, { value: "freight-logistics", label: "Transport & logistique" }, { value: "other", label: "Autre / je ne sais pas" } ],
    flowOptions: [ { value: "import", label: "Importation" }, { value: "export", label: "Exportation" }, { value: "transit", label: "Transit" } ],
    modeOptions: [ { value: "sea", label: "Maritime" }, { value: "air", label: "Aérien" }, { value: "road", label: "Routier" }, { value: "multimodal", label: "Multimodal" } ],
    unknown: "Non précisé",
    sections: { contact: "Vos coordonnées", shipment: "Votre expédition", details: "Votre demande" },
    submit: "Préparer et envoyer la demande",
    success: { title: "Votre demande est prête", text: "Choisissez comment nous l'envoyer. Elle nous parviendra avec toutes les informations saisies ; nous répondons sous 24 heures ouvrées.", email: "Envoyer par e-mail", whatsapp: "Envoyer par WhatsApp", again: "Modifier la demande" },
    emailSubject: { consultation: "Demande de consultation", contact: "Message depuis le site" },
  },
  en: {
    required: "This field is required", invalidEmail: "Enter a valid email address", invalidPhone: "Enter a valid phone number",
    fields: { name: "Full name", company: "Company", email: "Email", phone: "Phone / WhatsApp", service: "Service needed", flow: "Type of operation", goods: "Description of goods", hs: "HS code (if known)", origin: "Country of origin / departure", destination: "Destination country", incoterm: "Incoterms® rule", mode: "Transport mode", date: "Expected shipping date", message: "Additional details", consent: "I agree that my data is used only to answer my request, in line with the privacy policy.", subject: "Subject" },
    placeholders: { goods: "E.g. car parts, 2 × 40' containers", message: "Describe your situation or question in detail…", hs: "E.g. 8708.99", origin: "E.g. China", destination: "E.g. Algeria" },
    serviceOptions: [ { value: "customs-clearance", label: "Customs clearance" }, { value: "trade-legal-consulting", label: "Legal consulting" }, { value: "freight-logistics", label: "Freight & logistics" }, { value: "other", label: "Other / not sure" } ],
    flowOptions: [ { value: "import", label: "Import" }, { value: "export", label: "Export" }, { value: "transit", label: "Transit" } ],
    modeOptions: [ { value: "sea", label: "Sea" }, { value: "air", label: "Air" }, { value: "road", label: "Road" }, { value: "multimodal", label: "Multimodal" } ],
    unknown: "Not specified",
    sections: { contact: "Your details", shipment: "Your shipment", details: "Your request" },
    submit: "Prepare and send request",
    success: { title: "Your request is ready", text: "Choose how to send it to us. It will reach us with everything you entered, and we reply within 24 business hours.", email: "Send by email", whatsapp: "Send via WhatsApp", again: "Edit request" },
    emailSubject: { consultation: "Consultation request", contact: "Website message" },
  },
};

type ContactPage = {
  meta: { title: string; description: string };
  title: string; subtitle: string;
  channelsTitle: string; call: string; whatsapp: string; email: string; visit: string; directions: string;
  formTitle: string; formText: string; hoursTitle: string; mapTitle: string;
};
type ConsultationPage = {
  meta: { title: string; description: string };
  title: string; subtitle: string; whyTitle: string; why: string[]; privacy: string;
};

export const contactPage: Localized<ContactPage> = {
  ar: { meta: { title: "اتصل بنا", description: "تواصل مع CADET TRANSIT في الدار البيضاء، الجزائر العاصمة: الهاتف 0555 05 01 36، واتساب، والبريد sarlcadet@yahoo.fr." }, title: "تحدّث مع فريقنا", subtitle: "سؤال عن شحنة، طلب عرض سعر، أو استشارة قانونية؟ نحن هنا للرد عليك بالطريقة التي تفضلها.", channelsTitle: "قنوات التواصل", call: "اتصل بنا", whatsapp: "واتساب", email: "البريد الإلكتروني", visit: "زرنا", directions: "الاتجاهات على الخريطة", formTitle: "أرسل لنا رسالة", formText: "املأ النموذج ونعود إليك خلال 24 ساعة عمل.", hoursTitle: "ساعات العمل", mapTitle: "موقعنا على الخريطة" },
  fr: { meta: { title: "Contact", description: "Contactez CADET TRANSIT à Dar El Beida, Alger : téléphone 0555 05 01 36, WhatsApp et e-mail sarlcadet@yahoo.fr." }, title: "Parlez à notre équipe", subtitle: "Une question sur une expédition, une demande de devis ou un conseil juridique ? Nous vous répondons par le canal de votre choix.", channelsTitle: "Nos canaux", call: "Appelez-nous", whatsapp: "WhatsApp", email: "E-mail", visit: "Rendez-nous visite", directions: "Itinéraire sur la carte", formTitle: "Envoyez-nous un message", formText: "Remplissez le formulaire, nous revenons vers vous sous 24 heures ouvrées.", hoursTitle: "Horaires", mapTitle: "Notre emplacement" },
  en: { meta: { title: "Contact us", description: "Contact CADET TRANSIT in Dar El Beida, Algiers: phone 0555 05 01 36, WhatsApp and email sarlcadet@yahoo.fr." }, title: "Talk to our team", subtitle: "A question about a shipment, a quote request or legal advice? We'll answer through whichever channel you prefer.", channelsTitle: "Ways to reach us", call: "Call us", whatsapp: "WhatsApp", email: "Email", visit: "Visit us", directions: "Directions on the map", formTitle: "Send us a message", formText: "Fill in the form and we'll get back to you within 24 business hours.", hoursTitle: "Working hours", mapTitle: "Find us on the map" },
};

export const consultationPage: Localized<ConsultationPage> = {
  ar: { meta: { title: "طلب استشارة جمركية وقانونية", description: "أرسل بيانات شحنتك أو عقدك واحصل على تقييم مبدئي مجاني من خبير جمركي وقانوني خلال 24 ساعة عمل." }, title: "طلب استشارة جمركية وقانونية", subtitle: "كلما كانت بياناتك أدق، كان تقييمنا المبدئي أسرع وأكثر فائدة. التقييم الأولي مجاني ودون التزام.", whyTitle: "ماذا يحدث بعد إرسال الطلب؟", why: ["يراجع خبير ملفك ويحدد الخدمة المناسبة.", "نتصل بك خلال 24 ساعة عمل بتقييم مبدئي وأسئلة إن لزم.", "نرسل لك عرضاً واضحاً بالتكاليف والمستندات والآجال."], privacy: "بياناتك سرية وتُستعمل فقط لمعالجة طلبك." },
  fr: { meta: { title: "Demande de consultation douanière et juridique", description: "Envoyez les données de votre expédition ou contrat et recevez une évaluation préliminaire gratuite d'un expert sous 24 heures ouvrées." }, title: "Demande de consultation douanière et juridique", subtitle: "Plus vos informations sont précises, plus notre première évaluation sera rapide et utile. L'évaluation initiale est gratuite et sans engagement.", whyTitle: "Que se passe-t-il ensuite ?", why: ["Un expert examine votre dossier et identifie le service adapté.", "Nous vous contactons sous 24 heures ouvrées avec une première évaluation et, si besoin, des questions.", "Nous vous adressons une offre claire : coûts, documents et délais."], privacy: "Vos données sont confidentielles et utilisées uniquement pour traiter votre demande." },
  en: { meta: { title: "Customs & legal consultation request", description: "Send your shipment or contract details and get a free preliminary assessment from a customs and legal expert within 24 business hours." }, title: "Customs & legal consultation request", subtitle: "The more precise your details, the faster and more useful our preliminary assessment. The first assessment is free and without commitment.", whyTitle: "What happens next?", why: ["An expert reviews your file and identifies the right service.", "We contact you within 24 business hours with a preliminary assessment and any questions.", "We send you a clear offer covering costs, documents and timelines."], privacy: "Your data is confidential and used only to handle your request." },
};
