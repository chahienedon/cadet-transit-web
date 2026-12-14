import type { Localized } from "@/lib/page";

type About = {
  meta: { title: string; description: string };
  header: { title: string; subtitle: string };
  story: { eyebrow: string; title: string; paragraphs: string[] };
  numbers: { value: string; label: string }[];
  values: { eyebrow: string; title: string; items: { key: string; title: string; text: string }[] };
  coverage: { eyebrow: string; title: string; text: string; points: string[] };
  team: { eyebrow: string; title: string; text: string; roles: { title: string; text: string }[] };
};

export const about: Localized<About> = {
  ar: {
    meta: {
      title: "عن الشركة",
      description: "تعرّف على ش.ذ.م.م كاديت: أكثر من 30 سنة في العبور والشحن الدولي والتخليص الجمركي والاستشارات القانونية في الجزائر.",
    },
    header: {
      title: "شريك التجار في الجزائر منذ أكثر من 30 سنة",
      subtitle: "نجمع تحت سقف واحد العبور والشحن الدولي، والتخليص الجمركي، والاستشارة القانونية في التجارة الدولية، لنرافق شحنتك من عقد الشراء حتى باب مستودعك.",
    },
    story: {
      eyebrow: "قصتنا",
      title: "من مكتب تخليص في الدار البيضاء إلى شريك متكامل للتجارة الدولية",
      paragraphs: [
        "انطلقت ش.ذ.م.م كاديت (CADET TRANSIT) من الدار البيضاء بالجزائر العاصمة، على مقربة من الميناء والمطار الدولي، بمهمة واضحة: تسهيل عبور البضائع عبر الحدود الجزائرية بأقل تكلفة وأعلى درجة من الامتثال.",
        "على مدى أكثر من ثلاثة عقود، رافقنا تطور الإجراءات الجمركية في الجزائر، من الملفات الورقية إلى التصريح الإلكتروني عبر نظام ALCES، ومن السوق المحلية إلى اتفاقيات التبادل الحر مع الاتحاد الأوروبي والدول العربية.",
        "اليوم، يجمع فريقنا بين المعرفة الميدانية بالموانئ والمنافذ، والخبرة القانونية في العقود الدولية وشروط Incoterms®، ليقدّم للمستورد والمصدّر حلاً واحداً يحمي شحنته من الغرامات والتأخير.",
      ],
    },
    numbers: [
      { value: "+30", label: "سنة من الخبرة الميدانية" },
      { value: "3", label: "تخصصات تحت سقف واحد" },
      { value: "4", label: "اتفاقيات تجارية نستثمرها لعملائنا" },
      { value: "24h", label: "لتقييم مبدئي لطلبك" },
    ],
    values: {
      eyebrow: "قيمنا",
      title: "مبادئ نلتزم بها في كل ملف",
      items: [
        { key: "integrity", title: "النزاهة والامتثال", text: "نصرّح بالحقيقة ونطبّق القانون حرفياً، لأن الامتثال هو أقصر طريق للإفراج عن البضاعة." },
        { key: "transparency", title: "الشفافية", text: "أسعار مفصلة، وتحديثات منتظمة، ولا مفاجآت في الفاتورة النهائية." },
        { key: "responsiveness", title: "سرعة الاستجابة", text: "مدير حساب يعرف ملفك ويرد عليك بالهاتف أو واتساب في الوقت المناسب." },
        { key: "expertise", title: "الخبرة المتخصصة", text: "معرفة دقيقة بالتعريفة الجمركية والتقييم وقواعد المنشأ والعقود الدولية." },
      ],
    },
    coverage: {
      eyebrow: "نطاق عملنا",
      title: "حاضرون حيث تعبر بضاعتك",
      text: "من مقرنا في الدار البيضاء بالجزائر العاصمة، ننسّق عمليات العبور والتخليص لعملائنا عبر الموانئ البحرية والمطارات والمنافذ البرية الجزائرية، ونعمل مع شبكة شركاء ووكلاء في بلدان المنشأ والوجهة.",
      points: [
        "الاستيراد والتصدير والعبور (الترانزيت)",
        "الشحن البحري والجوي والبري ومتعدد الوسائط",
        "الأنظمة الجمركية الخاصة: القبول المؤقت، المستودعات الجمركية، إعادة التصدير",
        "مرافقة المؤسسات الصغيرة والمتوسطة والشركات الكبرى",
      ],
    },
    team: {
      eyebrow: "فريقنا",
      title: "خبرات متكاملة في فريق واحد",
      text: "يعمل كل ملف لدينا بتنسيق بين ثلاث خبرات، حتى لا تضيع أي تفصيلة بين الشحن والجمارك والقانون.",
      roles: [
        { title: "المخلصون الجمركيون", text: "التصنيف والتقييم وإعداد التصاريح عبر ALCES والتعامل مع مصالح الجمارك." },
        { title: "منسقو الشحن", text: "الحجز مع الناقلين، متابعة الشحنات، والتنسيق مع الموانئ والمستودعات." },
        { title: "المستشارون القانونيون", text: "العقود الدولية، الاعتمادات المستندية، الامتثال والنزاعات التجارية." },
      ],
    },
  },
  fr: {
    meta: {
      title: "À propos",
      description: "Découvrez la SARL CADET : plus de 30 ans de transit international, dédouanement et conseil juridique en commerce international en Algérie.",
    },
    header: {
      title: "Le partenaire des opérateurs en Algérie depuis plus de 30 ans",
      subtitle: "Transit international, dédouanement et conseil juridique en commerce international réunis sous un même toit, pour accompagner votre marchandise du contrat d'achat jusqu'à votre entrepôt.",
    },
    story: {
      eyebrow: "Notre histoire",
      title: "D'un bureau de dédouanement à Dar El Beida à un partenaire global du commerce international",
      paragraphs: [
        "La SARL CADET (CADET TRANSIT) est née à Dar El Beida, à Alger, à proximité du port et de l'aéroport international, avec une mission claire : faciliter le passage des marchandises aux frontières algériennes au meilleur coût et en toute conformité.",
        "En plus de trente ans, nous avons accompagné l'évolution des procédures douanières en Algérie, du dossier papier à la déclaration électronique sur ALCES, et du marché local aux accords de libre-échange avec l'Union européenne et les pays arabes.",
        "Aujourd'hui, notre équipe associe la connaissance terrain des ports et postes frontaliers à l'expertise juridique des contrats internationaux et des Incoterms®, pour offrir aux importateurs et exportateurs une solution unique qui protège leurs expéditions des pénalités et des retards.",
      ],
    },
    numbers: [
      { value: "30+", label: "ans d'expérience terrain" },
      { value: "3", label: "métiers sous un même toit" },
      { value: "4", label: "accords commerciaux exploités pour nos clients" },
      { value: "24h", label: "pour une première évaluation" },
    ],
    values: {
      eyebrow: "Nos valeurs",
      title: "Des principes appliqués à chaque dossier",
      items: [
        { key: "integrity", title: "Intégrité et conformité", text: "Nous déclarons la réalité et appliquons la loi à la lettre : la conformité est le chemin le plus court vers la mainlevée." },
        { key: "transparency", title: "Transparence", text: "Des devis détaillés, des mises à jour régulières et aucune surprise sur la facture finale." },
        { key: "responsiveness", title: "Réactivité", text: "Un chargé de compte qui connaît votre dossier et vous répond par téléphone ou WhatsApp." },
        { key: "expertise", title: "Expertise", text: "Une maîtrise fine du tarif douanier, de la valeur en douane, des règles d'origine et des contrats internationaux." },
      ],
    },
    coverage: {
      eyebrow: "Notre périmètre",
      title: "Présents là où passent vos marchandises",
      text: "Depuis notre siège à Dar El Beida, Alger, nous coordonnons le transit et le dédouanement de nos clients dans les ports, aéroports et postes frontaliers terrestres algériens, avec un réseau de partenaires et d'agents dans les pays d'origine et de destination.",
      points: [
        "Import, export et transit",
        "Fret maritime, aérien, routier et multimodal",
        "Régimes économiques : admission temporaire, entrepôt sous douane, réexportation",
        "Accompagnement des PME comme des grandes entreprises",
      ],
    },
    team: {
      eyebrow: "Notre équipe",
      title: "Des expertises complémentaires dans une seule équipe",
      text: "Chaque dossier est piloté conjointement par trois expertises, pour qu'aucun détail ne se perde entre transport, douane et droit.",
      roles: [
        { title: "Déclarants en douane", text: "Classement, valeur, déclarations sur ALCES et relation avec les services des Douanes." },
        { title: "Coordinateurs transport", text: "Réservations auprès des transporteurs, suivi des expéditions, coordination avec ports et entrepôts." },
        { title: "Conseillers juridiques", text: "Contrats internationaux, crédits documentaires, conformité et litiges commerciaux." },
      ],
    },
  },
  en: {
    meta: {
      title: "About us",
      description: "Meet SARL CADET: 30+ years of international freight forwarding, customs clearance and international trade legal advisory in Algeria.",
    },
    header: {
      title: "Algeria's traders' partner for more than 30 years",
      subtitle: "Freight forwarding, customs clearance and international trade legal advice under one roof, supporting your cargo from the purchase contract to your warehouse door.",
    },
    story: {
      eyebrow: "Our story",
      title: "From a customs office in Dar El Beida to an end-to-end trade partner",
      paragraphs: [
        "SARL CADET (CADET TRANSIT) started in Dar El Beida, Algiers, close to the port and the international airport, with a clear mission: to move goods across Algeria's borders at the lowest cost and with full compliance.",
        "Over more than three decades we have followed every change in Algerian customs procedures, from paper files to electronic declarations on ALCES, and from the domestic market to free trade agreements with the European Union and Arab countries.",
        "Today our team combines on-the-ground knowledge of ports and border posts with legal expertise in international contracts and Incoterms®, giving importers and exporters one solution that protects their shipments from penalties and delays.",
      ],
    },
    numbers: [
      { value: "30+", label: "years of field experience" },
      { value: "3", label: "disciplines under one roof" },
      { value: "4", label: "trade agreements leveraged for clients" },
      { value: "24h", label: "for a preliminary assessment" },
    ],
    values: {
      eyebrow: "Our values",
      title: "Principles we apply to every file",
      items: [
        { key: "integrity", title: "Integrity and compliance", text: "We declare the facts and apply the law to the letter, because compliance is the shortest route to release." },
        { key: "transparency", title: "Transparency", text: "Itemised quotes, regular updates and no surprises on the final invoice." },
        { key: "responsiveness", title: "Responsiveness", text: "An account manager who knows your file and answers by phone or WhatsApp." },
        { key: "expertise", title: "Expertise", text: "Deep knowledge of the tariff, customs valuation, rules of origin and international contracts." },
      ],
    },
    coverage: {
      eyebrow: "Where we work",
      title: "Present wherever your goods cross",
      text: "From our head office in Dar El Beida, Algiers, we coordinate transit and clearance for our clients through Algeria's sea ports, airports and land border posts, working with a network of partners and agents in origin and destination countries.",
      points: [
        "Imports, exports and transit",
        "Ocean, air, road and multimodal freight",
        "Special procedures: temporary admission, bonded warehousing, re-export",
        "Support for SMEs and large companies alike",
      ],
    },
    team: {
      eyebrow: "Our team",
      title: "Complementary expertise in one team",
      text: "Every file is run jointly by three disciplines, so no detail is lost between freight, customs and law.",
      roles: [
        { title: "Customs brokers", text: "Classification, valuation, ALCES declarations and liaison with Customs services." },
        { title: "Freight coordinators", text: "Carrier bookings, shipment tracking and coordination with ports and warehouses." },
        { title: "Legal advisers", text: "International contracts, letters of credit, compliance and trade disputes." },
      ],
    },
  },
};
