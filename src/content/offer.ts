import type { Localized } from "@/lib/page";

// Service offer: customs representation and legal advisory (from the company's offer letter).
type Offer = {
  meta: { title: string; description: string };
  header: { eyebrow: string; title: string; subtitle: string };
  home: { eyebrow: string; title: string; text: string; cta: string; secondary: string };
  highlights: { value: string; label: string }[];
  intro: { eyebrow: string; title: string; paragraphs: string[] };
  location: { eyebrow: string; title: string; items: { key: string; title: string; text: string }[] };
  network: { title: string; text: string; regions: { label: string; places: string[] }[] };
  commitments: { eyebrow: string; title: string; items: { key: string; title: string; text: string }[] };
  delay: { value: string; title: string; text: string; note: string };
  projects: { eyebrow: string; title: string; text: string; items: string[] };
  band: { eyebrow: string; title: string };
  cta: { title: string; text: string; primary: string; secondary: string };
  company: { name: string; role: string };
};

export const offer: Localized<Offer> = {
  ar: {
    meta: {
      title: "عرض خدمات: التمثيل الجمركي والاستشارة القانونية",
      description:
        "عرض CADET TRANSIT للتكفل بكافة عمليات التخليص الجمركي والمرافقة القانونية: خبرة منذ 1996، موقع على بعد 5 دقائق من المطار، وآجال تخليص لا تتجاوز 4 أيام.",
    },
    header: {
      eyebrow: "عرض خدمات",
      title: "التمثيل الجمركي والاستشارة القانونية: نتكفل بعملياتك من الألف إلى الياء",
      subtitle:
        "نضع بين أيديكم عرضنا للتكفل بمجمل عمليات التخليص الجمركي، مع مرافقة شخصية في اليقظة والاستشارة القانونية الجمركية.",
    },
    home: {
      eyebrow: "عرض خدمات",
      title: "تخليص جمركي في 4 أيام كحد أقصى، مع مرافقة قانونية شخصية",
      text: "منذ 1996، نتكفل بعمليات التخليص الجمركي للمؤسسات الصناعية ومشاريع البنية التحتية الكبرى، من موقع استراتيجي على بعد دقائق من المطار والميناء، وبتدخل مباشر لدى مكاتب الجمارك عبر الوطن.",
      cta: "اطلع على العرض",
      secondary: "اطلب عرض سعر",
    },
    highlights: [
      { value: "1996", label: "سنة التأسيس" },
      { value: "≤ 4", label: "أيام كحد أقصى للتخليص" },
      { value: "5 min", label: "من مطار الجزائر الدولي" },
      { value: "+10", label: "موانئ ومنافذ نتدخل فيها" },
    ],
    intro: {
      eyebrow: "عرضنا",
      title: "شريك جمركي وقانوني واحد لكل عملياتكم",
      paragraphs: [
        "بكل اهتمام نقدم لكم عرض خدماتنا للتكفل بمجمل عمليات التخليص الجمركي الخاصة بكم، إلى جانب مرافقة شخصية في اليقظة التنظيمية والاستشارة القانونية الجمركية.",
        "تأسست CADET TRANSIT سنة 1996، وتستفيد من خبرة معترف بها ومن موقع استراتيجي على مقربة مباشرة من أهم المحاور اللوجستية.",
        "يحرص فريقنا من المهنيين المؤهلين على تقديم خدمات قائمة على التحكم في التكاليف، وأمن التدفقات، وسرعة الاستجابة، والاحترافية، بما يضمن شراكة دائمة وناجعة.",
      ],
    },
    location: {
      eyebrow: "موقع استراتيجي",
      title: "على بعد دقائق من أهم المحاور اللوجستية",
      items: [
        { key: "airport", title: "الدار البيضاء", text: "على بعد 5 دقائق من مطار الجزائر الدولي، و15 دقيقة من ميناء الجزائر." },
        { key: "warehouse", title: "المناطق اللوجستية والمستودعات العمومية", text: "على بعد 15 دقيقة فقط من مقرنا." },
        { key: "network", title: "شبكة وطنية", text: "تدخل مباشر لدى مكاتب الجمارك خارج ولاية الجزائر، شرقاً وغرباً، وكذلك في المراكز الحدودية البرية." },
      ],
    },
    network: {
      title: "مكاتب الجمارك التي نتدخل فيها مباشرة",
      text: "بالإضافة إلى ميناء ومطار الجزائر العاصمة:",
      regions: [
        { label: "الشرق", places: ["بجاية", "جن جن", "عنابة", "سكيكدة", "المراكز الحدودية البرية"] },
        { label: "الغرب", places: ["تنس", "مستغانم", "الغزوات", "وهران"] },
      ],
    },
    commitments: {
      eyebrow: "التزاماتنا",
      title: "أربعة التزامات في كل ملف",
      items: [
        { key: "cost", title: "التحكم في التكاليف", text: "تقدير واضح للرسوم والمصاريف قبل وصول البضاعة." },
        { key: "security", title: "أمن التدفقات", text: "ملفات مطابقة ومتابعة دقيقة تحمي بضاعتكم من التوقف." },
        { key: "speed", title: "سرعة الاستجابة", text: "تنظيم داخلي يختصر آجال الإفراج إلى أدنى حد." },
        { key: "pro", title: "الاحترافية", text: "فريق مختار وفق معايير أخلاقية صارمة." },
      ],
    },
    delay: {
      value: "4",
      title: "أيام كحد أقصى للتخليص الجمركي",
      text: "بفضل تنظيمنا الداخلي، تم تحسين آجال التخليص لتصل إلى 4 أيام كحد أقصى.",
      note: "شريطة مطابقة الملف الوثائقي واستلامه في الآجال.",
    },
    projects: {
      eyebrow: "مراجعنا",
      title: "رافقنا بنجاح مشاريع صناعية ومنشآت ذات بعد وطني",
      text: "فريقنا، المختار وفق معايير أخلاقية صارمة، رافق بنجاح مشاريع كبرى، من بينها:",
      items: ["مشروع الفوسفات المدمج ببلاد الحدبة", "المشروع المنجمي غار جبيلات", "مشروع البنية التحتية الاستراتيجية: طريق تندوف – الزويرات"],
    },
    band: { eyebrow: "شركاؤنا", title: "يثق بنا العديد من الفاعلين الكبار" },
    cta: {
      title: "لنتحدث عن احتياجاتكم الخاصة",
      text: "نبقى تحت تصرفكم الكامل لأي معلومة إضافية، أو لتحديد موعد لمناقشة احتياجاتكم.",
      primary: "اطلب موعداً",
      secondary: "تواصل عبر واتساب",
    },
    company: { name: "الشركة الجزائرية للتخليص الجمركي والنقل ش.ذ.م.م", role: "وكيل معتمد لدى الجمارك" },
  },

  fr: {
    meta: {
      title: "Offre de service : représentation en douane et conseil juridique",
      description:
        "L'offre CADET TRANSIT pour la prise en charge de vos opérations de dédouanement et un accompagnement juridique : depuis 1996, à 5 minutes de l'aéroport, dédouanement en 4 jours maximum.",
    },
    header: {
      eyebrow: "Offre de service",
      title: "Représentation en douane et conseil juridique : nous prenons en charge vos opérations de bout en bout",
      subtitle:
        "Nous vous présentons notre offre pour la prise en charge de l'ensemble de vos opérations de dédouanement, avec un accompagnement personnalisé en veille et conseil juridique douanier.",
    },
    home: {
      eyebrow: "Offre de service",
      title: "Dédouanement en 4 jours maximum, avec un accompagnement juridique personnalisé",
      text: "Depuis 1996, nous dédouanons pour des industriels et de grands projets d'infrastructure, depuis un emplacement stratégique à quelques minutes de l'aéroport et du port, avec une intervention directe auprès des bureaux de douane de tout le pays.",
      cta: "Découvrir l'offre",
      secondary: "Demander un devis",
    },
    highlights: [
      { value: "1996", label: "année de fondation" },
      { value: "≤ 4", label: "jours de dédouanement maximum" },
      { value: "5 min", label: "de l'aéroport international d'Alger" },
      { value: "10+", label: "ports et postes couverts" },
    ],
    intro: {
      eyebrow: "Notre offre",
      title: "Un seul partenaire douanier et juridique pour toutes vos opérations",
      paragraphs: [
        "C'est avec un vif intérêt que nous vous présentons notre offre de service pour la prise en charge de l'ensemble de vos opérations de dédouanement, ainsi que pour un accompagnement personnalisé en veille et conseil juridique douanier.",
        "Fondée en 1996, CADET TRANSIT bénéficie d'une expertise reconnue et d'un emplacement stratégique à proximité immédiate des grands axes logistiques.",
        "Notre équipe de professionnels qualifiés met un point d'honneur à fournir des prestations axées sur la maîtrise des coûts, la sécurité des flux, la réactivité et le professionnalisme, garantissant ainsi un partenariat durable et performant.",
      ],
    },
    location: {
      eyebrow: "Emplacement stratégique",
      title: "À quelques minutes des grands axes logistiques",
      items: [
        { key: "airport", title: "Dar El Beida", text: "À 5 minutes de l'aéroport international, à 15 minutes du port d'Alger." },
        { key: "warehouse", title: "Zones logistiques et entrepôts publics", text: "À seulement 15 minutes de nos bureaux." },
        { key: "network", title: "Réseau national", text: "Intervention directe auprès des bureaux de douane hors wilaya, à l'Est comme à l'Ouest, ainsi qu'aux postes frontaliers terrestres." },
      ],
    },
    network: {
      title: "Bureaux de douane où nous intervenons directement",
      text: "En plus du port et de l'aéroport d'Alger :",
      regions: [
        { label: "Est", places: ["Béjaïa", "Djen Djen", "Annaba", "Skikda", "Postes frontaliers terrestres"] },
        { label: "Ouest", places: ["Ténès", "Mostaganem", "Ghazaouet", "Oran"] },
      ],
    },
    commitments: {
      eyebrow: "Nos engagements",
      title: "Quatre engagements sur chaque dossier",
      items: [
        { key: "cost", title: "Maîtrise des coûts", text: "Une estimation claire des droits et frais avant l'arrivée de la marchandise." },
        { key: "security", title: "Sécurité des flux", text: "Des dossiers conformes et un suivi rigoureux qui évitent les blocages." },
        { key: "speed", title: "Réactivité", text: "Une organisation interne qui réduit les délais de mainlevée au minimum." },
        { key: "pro", title: "Professionnalisme", text: "Une équipe sélectionnée selon des critères éthiques stricts." },
      ],
    },
    delay: {
      value: "4",
      title: "jours maximum de dédouanement",
      text: "Grâce à notre organisation interne, nos délais de dédouanement sont optimisés à un maximum de 4 jours.",
      note: "Sous réserve de la conformité et de la réception dans les délais du dossier documentaire.",
    },
    projects: {
      eyebrow: "Références",
      title: "Des projets industriels et d'infrastructure d'envergure nationale",
      text: "Rigoureusement sélectionnée selon des critères éthiques stricts, notre équipe a accompagné avec succès de grands projets, notamment :",
      items: ["Le projet de phosphate intégré de Bled El Hadba", "Le projet minier de Gara Djebilet", "Le projet d'infrastructure stratégique de la route Tindouf – Zouérate"],
    },
    band: { eyebrow: "Nos références", title: "De nombreux acteurs majeurs nous font déjà confiance" },
    cta: {
      title: "Parlons de vos besoins spécifiques",
      text: "Nous restons à votre entière disposition pour toute information complémentaire ou pour convenir d'un entretien.",
      primary: "Prendre rendez-vous",
      secondary: "Écrire sur WhatsApp",
    },
    company: { name: "Compagnie Algérienne de Dédouanement et de Transport SARL", role: "Commissionnaire en douane agréé" },
  },

  en: {
    meta: {
      title: "Service offer: customs representation and legal advisory",
      description:
        "CADET TRANSIT's offer to handle all your customs clearance with personalised legal support: since 1996, 5 minutes from the airport, clearance in 4 days maximum.",
    },
    header: {
      eyebrow: "Service offer",
      title: "Customs representation and legal advisory: we handle your operations end to end",
      subtitle:
        "Our offer to take charge of all your customs clearance operations, with personalised regulatory monitoring and customs legal advice.",
    },
    home: {
      eyebrow: "Service offer",
      title: "Customs clearance in 4 days maximum, with personal legal support",
      text: "Since 1996 we have cleared goods for manufacturers and major infrastructure projects, from a strategic location minutes from the airport and port, working directly with customs offices across the country.",
      cta: "See the offer",
      secondary: "Request a quote",
    },
    highlights: [
      { value: "1996", label: "year founded" },
      { value: "≤ 4", label: "days maximum to clear" },
      { value: "5 min", label: "from Algiers International Airport" },
      { value: "10+", label: "ports and border posts covered" },
    ],
    intro: {
      eyebrow: "Our offer",
      title: "One customs and legal partner for all your operations",
      paragraphs: [
        "We are pleased to present our offer to handle all of your customs clearance operations, together with personalised support in regulatory monitoring and customs legal advice.",
        "Founded in 1996, CADET TRANSIT brings recognised expertise and a strategic location right next to the country's main logistics hubs.",
        "Our team of qualified professionals is committed to services built on cost control, secure flows, responsiveness and professionalism, for a lasting and effective partnership.",
      ],
    },
    location: {
      eyebrow: "Strategic location",
      title: "Minutes from the main logistics hubs",
      items: [
        { key: "airport", title: "Dar El Beida", text: "5 minutes from the international airport, 15 minutes from the Port of Algiers." },
        { key: "warehouse", title: "Logistics zones and public warehouses", text: "Only 15 minutes from our offices." },
        { key: "network", title: "National network", text: "Direct handling at customs offices outside Algiers, east and west, and at land border posts." },
      ],
    },
    network: {
      title: "Customs offices where we work directly",
      text: "In addition to the port and airport of Algiers:",
      regions: [
        { label: "East", places: ["Béjaïa", "Djen Djen", "Annaba", "Skikda", "Land border posts"] },
        { label: "West", places: ["Ténès", "Mostaganem", "Ghazaouet", "Oran"] },
      ],
    },
    commitments: {
      eyebrow: "Our commitments",
      title: "Four commitments on every file",
      items: [
        { key: "cost", title: "Cost control", text: "A clear estimate of duties and fees before your goods arrive." },
        { key: "security", title: "Secure flows", text: "Compliant files and close follow-up that keep your cargo moving." },
        { key: "speed", title: "Responsiveness", text: "An internal organisation that keeps release times to a minimum." },
        { key: "pro", title: "Professionalism", text: "A team selected against strict ethical criteria." },
      ],
    },
    delay: {
      value: "4",
      title: "days maximum for customs clearance",
      text: "Thanks to our internal organisation, our clearance times are optimised to a maximum of 4 days.",
      note: "Provided the documents are compliant and received on time.",
    },
    projects: {
      eyebrow: "References",
      title: "Industrial and infrastructure projects of national scale",
      text: "Selected against strict ethical criteria, our team has successfully supported major projects, including:",
      items: ["The Bled El Hadba integrated phosphate project", "The Gara Djebilet mining project", "The strategic Tindouf – Zouerate road infrastructure project"],
    },
    band: { eyebrow: "Our clients", title: "Many major players already trust us" },
    cta: {
      title: "Let's talk about your specific needs",
      text: "We remain fully available for any further information or to arrange a meeting.",
      primary: "Book a meeting",
      secondary: "Message us on WhatsApp",
    },
    company: { name: "Compagnie Algérienne de Dédouanement et de Transport SARL", role: "Licensed customs broker" },
  },
};
