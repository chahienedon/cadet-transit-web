import type { Localized } from "@/lib/page";

export type ServiceSlug = "customs-clearance" | "trade-legal-consulting" | "freight-logistics";
export const serviceSlugs: ServiceSlug[] = ["customs-clearance", "trade-legal-consulting", "freight-logistics"];

export type ServiceDetail = {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  introTitle: string;
  intro: string;
  featuresTitle: string;
  features: { title: string; text: string }[];
  outcomeTitle: string;
  outcome: string;
  faqTitle: string;
  faq: { q: string; a: string }[];
  cta: string;
  disclaimer?: string;
  modes?: { id: string; title: string; text: string; points: string[] }[];
  incotermsTitle?: string;
  incotermsText?: string;
  safeguardsTitle?: string;
  safeguards?: string[];
};

type ServicesContent = {
  overview: {
    metaTitle: string;
    metaDescription: string;
    title: string;
    subtitle: string;
    cardsTitle: string;
    industriesEyebrow: string;
    industriesTitle: string;
    industries: string[];
    explore: string;
  };
  details: Record<ServiceSlug, ServiceDetail>;
};

export const services: Localized<ServicesContent> = {
  ar: {
    overview: {
      metaTitle: "الخدمات",
      metaDescription: "التخليص الجمركي عبر ALCES، الاستشارات القانونية في التجارة الدولية، والشحن البحري والجوي والبري والتخزين في الجزائر.",
      title: "خدمات متكاملة لكل مرحلة من رحلة بضاعتك",
      subtitle: "من لحظة توقيع العقد مع المورّد حتى وصول البضاعة إلى مستودعك، نغطي الجوانب اللوجستية والجمركية والقانونية بفريق واحد ومسؤولية واحدة.",
      cardsTitle: "اختر الخدمة التي تحتاجها",
      industriesEyebrow: "القطاعات",
      industriesTitle: "قطاعات نخدمها",
      industries: ["المواد الغذائية والسلع الاستهلاكية", "قطع الغيار والمعدات الصناعية", "مواد البناء", "الأدوية والأجهزة الطبية", "الإلكترونيات", "الملابس والنسيج", "التجارة الإلكترونية العابرة للحدود", "المواد الأولية والكيماويات"],
      explore: "تفاصيل الخدمة",
    },
    details: {
      "customs-clearance": {
        metaTitle: "التخليص الجمركي",
        metaDescription: "تخليص جمركي للاستيراد والتصدير والعبور عبر نظام ALCES: التصنيف، التقييم، شهادات المنشأ EUR.1 وGZALE، والأنظمة الجمركية الخاصة.",
        eyebrow: "التخليص الجمركي",
        title: "إفراج أسرع، وامتثال كامل",
        subtitle: "مخلصونا يتولون كامل الإجراءات الجمركية نيابة عنك، استيراداً وتصديراً وعبوراً، عبر نظام ALCES للجمارك الجزائرية.",
        introTitle: "لماذا يكلّفك التأخير في الجمارك أكثر مما تظن؟",
        intro: "التأخير في الجمارك لا يكلّفك الوقت فقط، بل رسوم الأرضيات والتخزين، وغرامات التصريح الخاطئ، وفرص البيع الضائعة. لذلك نراجع ملفك قبل وصول البضاعة: التصنيف والقيمة والمنشأ والمستندات الرقابية، حتى يمرّ التصريح من المرة الأولى.",
        featuresTitle: "ما نقدمه",
        features: [
          { title: "التصنيف الجمركي الدقيق (HS)", text: "تحديد البند التعريفي الصحيح وفق النظام المنسق، مع طلب قرارات تصنيف مسبقة عند الحاجة." },
          { title: "التصريح الإلكتروني عبر ALCES", text: "إعداد وتقديم التصريح الجمركي ومتابعته حتى رفع اليد عن البضاعة." },
          { title: "التقييم الجمركي", text: "تحديد القيمة وفق اتفاقية التقييم لمنظمة التجارة العالمية (قيمة الصفقة) وحساب الحقوق والرسوم المستحقة." },
          { title: "شهادات المنشأ والأفضليات", text: "الاستفادة من الإعفاءات والتخفيضات في اتفاق الشراكة مع الاتحاد الأوروبي (EUR.1) ومنطقة GZALE والاتفاقين مع الأردن وتونس." },
          { title: "الأنظمة الجمركية الخاصة", text: "العبور، القبول المؤقت، المستودعات الجمركية، وإعادة التصدير." },
          { title: "التنسيق مع جهات الرقابة", text: "رقابة الجودة وقمع الغش، المصالح الصحية والبيطرية والنباتية، وكل جهة معنية بالمطابقة." },
          { title: "معالجة النزاعات الجمركية", text: "الطعن في قرارات التقييم أو التصنيف، ومتابعة الحجوزات والمخالفات." },
          { title: "الأرشفة والتدقيق اللاحق", text: "حفظ منظم لكل المستندات لتكون جاهزاً لأي مراقبة بعدية." },
        ],
        outcomeTitle: "النتيجة لك",
        outcome: "شحنة تُفرج في أقصر وقت ممكن، ومستندات سليمة تصمد أمام أي تدقيق لاحق.",
        faqTitle: "أسئلة شائعة",
        faq: [
          { q: "ما المستندات الأساسية لتخليص شحنة استيراد؟", a: "عادة الفاتورة التجارية، قائمة التعبئة، مستند النقل (B/L أو AWB أو CMR)، شهادة المنشأ عند طلب الأفضلية، ووثائق التوطين البنكي والمطابقة حسب نوع البضاعة. استخدم أداة قائمة المستندات للحصول على قائمة مفصلة." },
          { q: "كيف أستفيد من الإعفاء في إطار اتفاق الشراكة مع الاتحاد الأوروبي؟", a: "يجب أن تستوفي البضاعة قواعد المنشأ الأوروبية وأن تُرفق بشهادة EUR.1 أو تصريح منشأ صالح. نراجع المستندات قبل الشحن لتجنب رفض الأفضلية." },
          { q: "هل يمكنكم التدخل بعد احتجاز الشحنة؟", a: "نعم، نحلل سبب الاحتجاز، ونصحح الملف أو نقدّم الطعن المناسب، ونتابع مع المصالح المعنية حتى الإفراج." },
        ],
        cta: "اطلب تخليص شحنتك",
      },
      "trade-legal-consulting": {
        metaTitle: "الاستشارات القانونية في التجارة الدولية",
        metaDescription: "صياغة عقود البيع الدولي، اختيار شروط Incoterms® 2020، الاعتمادات المستندية UCP 600، الامتثال التجاري والنزاعات والتحكيم.",
        eyebrow: "الاستشارات القانونية",
        title: "العقد الجيد يمنع النزاع قبل أن يبدأ",
        subtitle: "مستشارون يجمعون بين الخبرة القانونية والفهم العملي للشحن والجمارك، لحماية معاملاتك الدولية من البداية.",
        introTitle: "أين تبدأ أغلب خسائر التجارة الدولية؟",
        intro: "كثير من الخسائر لا تبدأ في الميناء، بل في بند غامض داخل العقد: شرط تسليم غير محدد، تأمين غير كافٍ، أو مستندات لا تطابق الاعتماد المستندي. نراجع العقد والمعاملة كاملة قبل التوقيع، ونربط كل بند بما سيحدث فعلاً على أرض الواقع.",
        featuresTitle: "ما نقدمه",
        features: [
          { title: "عقود البيع الدولي", text: "صياغة ومراجعة العقود وفق اتفاقية الأمم المتحدة للبيع الدولي للبضائع (CISG) حيث تنطبق، والقانون الواجب التطبيق المتفق عليه." },
          { title: "اختيار شرط Incoterms® 2020", text: "تحديد الشرط المناسب وصياغته بدقة (مثال: FCA Shanghai Port, Incoterms® 2020) مع شرح أثره على المخاطر والتكاليف والتأمين والتخليص." },
          { title: "وسائل الدفع الدولية", text: "مراجعة الاعتمادات المستندية وفق UCP 600 لتجنب أسباب رفض المستندات، وخطابات الضمان، والتحصيل المستندي." },
          { title: "الامتثال التجاري", text: "قيود الاستيراد والتصدير، التراخيص، والتحقق من التزامات الأطراف التنظيمية." },
          { title: "عقود النقل والوكالة والتوزيع", text: "عقود الشحن، الوكالة التجارية، والتوزيع الحصري." },
          { title: "المطالبات والنزاعات", text: "مطالبات التلف والفقد والتأخير، المطالبات التأمينية، والوساطة والتحكيم التجاري الدولي." },
          { title: "التدريب", text: "ورش عمل لفرق المشتريات والمبيعات حول Incoterms® والامتثال الجمركي." },
        ],
        outcomeTitle: "النتيجة لك",
        outcome: "عقود واضحة توزّع المخاطر بعدل، ومعاملات محمية من الثغرات القانونية والجمركية.",
        faqTitle: "أسئلة شائعة",
        faq: [
          { q: "هل تكفي الإشارة إلى FOB أو CIF في الفاتورة؟", a: "لا. يجب ذكر الشرط مع المكان الدقيق والإصدار، مثل: CIF Algiers Port, Incoterms® 2020، وإلا قد يُفسَّر الشرط بشكل مختلف عند النزاع." },
          { q: "لماذا تُرفض مستندات الاعتماد المستندي؟", a: "غالباً بسبب اختلافات بسيطة: وصف البضاعة، التواريخ، أو عدم مطابقة مستند النقل لشروط الاعتماد. مراجعة الشروط قبل الشحن تمنع أغلب هذه الحالات." },
          { q: "هل تمثلوننا في التحكيم؟", a: "نرافقك في إعداد الملف والمطالبة والتفاوض، وننسق مع المحامين المختصين عند الحاجة لتمثيل رسمي." },
        ],
        cta: "احجز استشارة قانونية",
        disclaimer: "المعلومات المنشورة على الموقع لأغراض توعوية ولا تُعد استشارة قانونية ملزمة إلا بموجب اتفاق خدمة مكتوب.",
      },
      "freight-logistics": {
        metaTitle: "الشحن الدولي واللوجستيات",
        metaDescription: "شحن بحري FCL وLCL، شحن جوي، نقل بري دولي، تخزين وتوزيع، وتأمين البضائع وفق جميع شروط Incoterms® 2020.",
        eyebrow: "الشحن الدولي واللوجستيات",
        title: "الطريق الأذكى لبضاعتك، بحراً وجواً وبراً",
        subtitle: "نصمم لكل شحنة المسار الأنسب من حيث التكلفة والوقت، ونديرها من الباب إلى الباب أو من ميناء إلى ميناء، حسب شرط التسليم المتفق عليه.",
        introTitle: "شحنة واحدة، منسق واحد",
        intro: "نحجز مع الناقلين، ونجهز مستندات النقل، ونتابع الشحنة حتى وصولها، ثم يتسلمها فريق التخليص لدينا مباشرة دون فجوات أو تأخير بين الشحن والجمارك.",
        featuresTitle: "خدمات مرافقة",
        features: [
          { title: "النقل متعدد الوسائط", text: "دمج البحري والبري والجوي تحت مستند نقل واحد." },
          { title: "تأمين البضائع", text: "تغطية وفق شروط معهد لندن (Institute Cargo Clauses A/B/C)." },
          { title: "مستندات الشحن", text: "بوليصة الشحن البحري (B/L)، بوليصة الشحن الجوي (AWB)، وسند النقل البري (CMR)." },
          { title: "التتبع والتقارير", text: "تحديثات منتظمة بحالة الشحنة عبر البريد وواتساب." },
        ],
        modes: [
          { id: "sea", title: "الشحن البحري", text: "حاويات كاملة ومجمّعة من وإلى الموانئ الجزائرية الرئيسية.", points: ["حاويات كاملة FCL ‏20 و40 قدم", "شحنات مجمّعة LCL", "حاويات مبردة", "بضائع عامة ومعدات ثقيلة"] },
          { id: "air", title: "الشحن الجوي", text: "للشحنات العاجلة وعالية القيمة.", points: ["شحن سريع", "شحن مجمّع", "بوليصة الشحن الجوي AWB", "تنسيق الاستلام والتسليم"] },
          { id: "road", title: "الشحن البري", text: "نقل دولي بالشاحنات مع التخليص في المنافذ البرية.", points: ["شاحنة كاملة أو جزئية", "سند النقل CMR", "التخليص الحدودي", "نحو تونس وما بعدها"] },
          { id: "warehouse", title: "التخزين والتوزيع", text: "حلول تخزين مرنة قبل التخليص وبعده.", points: ["مستودعات جمركية", "تجميع وفرز", "تخزين قصير وطويل المدى", "توصيل الميل الأخير"] },
        ],
        incotermsTitle: "نعمل بجميع شروط Incoterms® 2020",
        incotermsText: "سواء كنت مشترياً يريد السيطرة على الشحن من مصنع المورّد أو بائعاً يسلّم عميله حتى الباب، ننفّذ التزاماتك بدقة. اختر شرطاً لترى توزيع المسؤوليات.",
        safeguardsTitle: "تنبيهات مهنية نطبقها لحمايتك",
        safeguards: [
          "للبضائع في حاويات، نوصي غالباً بـ FCA أو CPT أو CIP بدل FOB أو CFR أو CIF، لأن المخاطر يجب أن تنتقل عند تسليم الحاوية للناقل.",
          "في CIF يلتزم البائع بحد أدنى من التأمين (شروط C)، بينما في CIP يلتزم بتغطية أوسع (شروط A) وفق Incoterms® 2020.",
          "في DDP يتحمل البائع رسوم الاستيراد والتخليص في بلد المشتري، لذا نتحقق مسبقاً من قدرته القانونية على ذلك.",
          "في EXW لا يلتزم البائع بالتخليص للتصدير، لذلك نوصي غالباً بـ FCA بدلاً منه.",
        ],
        outcomeTitle: "النتيجة لك",
        outcome: "شحنة تصل في الموعد، بتكلفة محسوبة، ومسؤوليات واضحة بينك وبين شريكك التجاري.",
        faqTitle: "أسئلة شائعة",
        faq: [
          { q: "متى أختار FCL بدل LCL؟", a: "عندما يقترب حجم البضاعة من نصف حاوية أو أكثر، تصبح الحاوية الكاملة غالباً أوفر وأسرع وأقل عرضة للتلف." },
          { q: "هل تتولون الشحن والتخليص معاً؟", a: "نعم، وهذه ميزتنا الأساسية: منسق واحد يدير الشحن ثم يسلّم الملف لفريق التخليص لدينا دون انقطاع." },
          { q: "هل التأمين على البضاعة إلزامي؟", a: "يعتمد على شرط Incoterms® والعقد. في CIF وCIP يلتزم البائع به، وفي باقي الشروط ننصحك بتأمين مناسب لحجم المخاطر." },
        ],
        cta: "اطلب عرض سعر للشحن",
      },
    },
  },
  fr: {
    overview: {
      metaTitle: "Services",
      metaDescription: "Dédouanement via ALCES, conseil juridique en commerce international, fret maritime, aérien et routier et entreposage en Algérie.",
      title: "Des services intégrés à chaque étape du parcours de vos marchandises",
      subtitle: "De la signature avec votre fournisseur jusqu'à l'arrivée dans votre entrepôt, nous couvrons la logistique, la douane et le juridique avec une seule équipe et un seul interlocuteur.",
      cardsTitle: "Choisissez le service dont vous avez besoin",
      industriesEyebrow: "Secteurs",
      industriesTitle: "Les secteurs que nous servons",
      industries: ["Agroalimentaire et grande consommation", "Pièces détachées et équipements industriels", "Matériaux de construction", "Pharmacie et dispositifs médicaux", "Électronique", "Textile et habillement", "E-commerce transfrontalier", "Matières premières et chimie"],
      explore: "Voir le service",
    },
    details: {
      "customs-clearance": {
        metaTitle: "Dédouanement",
        metaDescription: "Dédouanement import, export et transit via ALCES : classement tarifaire, valeur en douane, certificats d'origine EUR.1 et GZALE, régimes économiques.",
        eyebrow: "Dédouanement",
        title: "Mainlevée plus rapide, conformité totale",
        subtitle: "Nos déclarants prennent en charge l'ensemble des formalités douanières pour vous, à l'import, à l'export et en transit, via le système ALCES des Douanes algériennes.",
        introTitle: "Pourquoi un retard en douane coûte plus cher qu'on ne le pense",
        intro: "Un retard en douane ne coûte pas que du temps : frais de magasinage et de surestaries, pénalités pour fausse déclaration et ventes perdues. C'est pourquoi nous vérifions votre dossier avant l'arrivée de la marchandise : classement, valeur, origine et documents de contrôle, pour que la déclaration passe du premier coup.",
        featuresTitle: "Ce que nous faisons",
        features: [
          { title: "Classement tarifaire précis (SH)", text: "Détermination de la bonne position tarifaire selon le Système harmonisé, avec demandes de renseignements tarifaires préalables si nécessaire." },
          { title: "Déclaration électronique sur ALCES", text: "Préparation, dépôt et suivi de la déclaration jusqu'à la mainlevée." },
          { title: "Valeur en douane", text: "Détermination de la valeur selon l'Accord de l'OMC sur l'évaluation (valeur transactionnelle) et calcul des droits et taxes." },
          { title: "Origine et préférences", text: "Exonérations et réductions dans le cadre de l'Accord d'association UE (EUR.1), de la GZALE et des accords avec la Jordanie et la Tunisie." },
          { title: "Régimes économiques", text: "Transit, admission temporaire, entrepôt sous douane et réexportation." },
          { title: "Coordination avec les services de contrôle", text: "Contrôle de la qualité et répression des fraudes, services sanitaires, vétérinaires et phytosanitaires." },
          { title: "Contentieux douanier", text: "Contestation des décisions de valeur ou de classement, suivi des saisies et infractions." },
          { title: "Archivage et contrôle a posteriori", text: "Conservation organisée de tous les documents pour tout contrôle ultérieur." },
        ],
        outcomeTitle: "Votre résultat",
        outcome: "Une marchandise libérée dans les meilleurs délais et un dossier solide face à tout contrôle a posteriori.",
        faqTitle: "Questions fréquentes",
        faq: [
          { q: "Quels documents faut-il pour dédouaner une importation ?", a: "Généralement la facture commerciale, la liste de colisage, le titre de transport (B/L, LTA ou CMR), le certificat d'origine pour bénéficier d'une préférence, ainsi que la domiciliation bancaire et les documents de conformité selon le produit. Utilisez notre checklist pour une liste détaillée." },
          { q: "Comment bénéficier de l'exonération prévue par l'Accord d'association UE ?", a: "La marchandise doit respecter les règles d'origine préférentielle et être accompagnée d'un EUR.1 ou d'une déclaration d'origine valable. Nous vérifions les documents avant expédition pour éviter le refus de la préférence." },
          { q: "Pouvez-vous intervenir après un blocage ?", a: "Oui. Nous analysons le motif, régularisons le dossier ou introduisons le recours adapté, et suivons avec les services concernés jusqu'à la mainlevée." },
        ],
        cta: "Dédouaner mon expédition",
      },
      "trade-legal-consulting": {
        metaTitle: "Conseil juridique en commerce international",
        metaDescription: "Contrats de vente internationale, choix des Incoterms® 2020, crédits documentaires RUU 600, conformité, litiges et arbitrage.",
        eyebrow: "Conseil juridique",
        title: "Un bon contrat évite le litige avant qu'il ne commence",
        subtitle: "Des conseillers qui allient expertise juridique et connaissance pratique du transport et de la douane, pour protéger vos opérations dès le départ.",
        introTitle: "Où commencent la plupart des pertes ?",
        intro: "Beaucoup de pertes ne commencent pas au port, mais dans une clause floue du contrat : Incoterm mal défini, assurance insuffisante ou documents non conformes au crédit documentaire. Nous examinons le contrat et l'opération dans leur ensemble avant signature, en reliant chaque clause à ce qui se passera réellement sur le terrain.",
        featuresTitle: "Ce que nous faisons",
        features: [
          { title: "Contrats de vente internationale", text: "Rédaction et revue selon la Convention de Vienne (CVIM) lorsqu'elle s'applique et la loi applicable convenue." },
          { title: "Choix de l'Incoterm® 2020", text: "Choix de la règle adaptée et rédaction précise (ex. FCA Shanghai Port, Incoterms® 2020), avec son impact sur risques, coûts, assurance et formalités." },
          { title: "Moyens de paiement internationaux", text: "Revue des crédits documentaires selon les RUU 600 pour éviter les réserves, garanties bancaires et remises documentaires." },
          { title: "Conformité commerciale", text: "Restrictions à l'import et à l'export, licences et obligations réglementaires des parties." },
          { title: "Contrats de transport, d'agence et de distribution", text: "Contrats de transport, agence commerciale et distribution exclusive." },
          { title: "Réclamations et litiges", text: "Avaries, pertes, retards, recours d'assurance, médiation et arbitrage commercial international." },
          { title: "Formation", text: "Ateliers pour les équipes achats et ventes sur les Incoterms® et la conformité douanière." },
        ],
        outcomeTitle: "Votre résultat",
        outcome: "Des contrats clairs qui répartissent équitablement les risques, et des opérations protégées des failles juridiques et douanières.",
        faqTitle: "Questions fréquentes",
        faq: [
          { q: "Suffit-il d'indiquer FOB ou CIF sur la facture ?", a: "Non. Il faut préciser la règle, le lieu exact et la version : par exemple CIF Algiers Port, Incoterms® 2020. À défaut, l'interprétation peut diverger en cas de litige." },
          { q: "Pourquoi des documents de crédit documentaire sont-ils refusés ?", a: "Souvent pour de petites divergences : désignation, dates ou titre de transport non conforme aux conditions du crédit. Une revue avant expédition évite la plupart des réserves." },
          { q: "Nous représentez-vous en arbitrage ?", a: "Nous vous accompagnons dans la constitution du dossier, la réclamation et la négociation, et coordonnons avec des avocats spécialisés pour une représentation formelle." },
        ],
        cta: "Réserver une consultation juridique",
        disclaimer: "Les informations publiées sur ce site sont fournies à titre indicatif et ne constituent pas un conseil juridique engageant sans convention de service écrite.",
      },
      "freight-logistics": {
        metaTitle: "Transport international et logistique",
        metaDescription: "Fret maritime FCL et LCL, fret aérien, transport routier international, entreposage, assurance marchandises et toutes les règles Incoterms® 2020.",
        eyebrow: "Transport & logistique",
        title: "Le meilleur itinéraire pour vos marchandises, par mer, air et route",
        subtitle: "Nous concevons pour chaque expédition l'itinéraire le plus efficace en coût et en délai, en porte-à-porte ou de port à port selon l'Incoterm convenu.",
        introTitle: "Une expédition, un interlocuteur",
        intro: "Nous réservons auprès des transporteurs, préparons les titres de transport et suivons l'expédition jusqu'à l'arrivée ; notre équipe de dédouanement prend ensuite le relais directement, sans rupture entre transport et douane.",
        featuresTitle: "Services associés",
        features: [
          { title: "Transport multimodal", text: "Mer, route et air combinés sous un seul titre de transport." },
          { title: "Assurance marchandises", text: "Couverture selon les Institute Cargo Clauses (A/B/C)." },
          { title: "Documents de transport", text: "Connaissement (B/L), lettre de transport aérien (LTA) et lettre de voiture CMR." },
          { title: "Suivi et reporting", text: "Mises à jour régulières de statut par e-mail et WhatsApp." },
        ],
        modes: [
          { id: "sea", title: "Fret maritime", text: "Conteneurs complets et groupage depuis et vers les principaux ports algériens.", points: ["FCL 20' et 40'", "Groupage LCL", "Conteneurs frigorifiques", "Conventionnel et colis lourds"] },
          { id: "air", title: "Fret aérien", text: "Pour les envois urgents et de grande valeur.", points: ["Express", "Groupage aérien", "Lettre de transport aérien (LTA)", "Enlèvement et livraison coordonnés"] },
          { id: "road", title: "Transport routier", text: "Transport international par camion avec dédouanement aux postes frontaliers.", points: ["Complet ou groupage", "Lettre de voiture CMR", "Dédouanement frontalier", "Vers la Tunisie et au-delà"] },
          { id: "warehouse", title: "Entreposage & distribution", text: "Solutions de stockage flexibles avant et après dédouanement.", points: ["Entrepôts sous douane", "Groupage et tri", "Stockage court et long terme", "Livraison du dernier kilomètre"] },
        ],
        incotermsTitle: "Nous opérons avec toutes les règles Incoterms® 2020",
        incotermsText: "Que vous soyez acheteur souhaitant maîtriser le transport dès l'usine du fournisseur ou vendeur livrant jusqu'à la porte de votre client, nous exécutons vos obligations avec précision. Choisissez une règle pour voir la répartition.",
        safeguardsTitle: "Les garde-fous que nous appliquons",
        safeguards: [
          "Pour les marchandises conteneurisées, nous recommandons souvent FCA, CPT ou CIP plutôt que FOB, CFR ou CIF : le risque doit passer à la remise du conteneur au transporteur.",
          "En CIF, le vendeur doit une assurance minimale (clauses C) ; en CIP, Incoterms® 2020 exige une couverture plus large (clauses A).",
          "En DDP, le vendeur supporte les droits et formalités d'import dans le pays de l'acheteur : nous vérifions d'abord qu'il peut légalement agir comme importateur.",
          "En EXW, le vendeur n'a pas à dédouaner à l'export ; nous recommandons souvent FCA à la place.",
        ],
        outcomeTitle: "Votre résultat",
        outcome: "Une marchandise livrée dans les délais, à un coût maîtrisé, avec des responsabilités claires entre vous et votre partenaire.",
        faqTitle: "Questions fréquentes",
        faq: [
          { q: "Quand choisir FCL plutôt que LCL ?", a: "Dès que le volume approche la moitié d'un conteneur, le conteneur complet devient souvent plus économique, plus rapide et moins exposé aux avaries." },
          { q: "Gérez-vous transport et dédouanement ensemble ?", a: "Oui, c'est notre principal atout : un seul coordinateur gère le transport puis transmet le dossier à notre équipe de dédouanement, sans rupture." },
          { q: "L'assurance marchandises est-elle obligatoire ?", a: "Cela dépend de l'Incoterm® et du contrat. En CIF et CIP, le vendeur doit l'assurer ; dans les autres cas, nous vous conseillons une couverture adaptée au risque." },
        ],
        cta: "Demander un devis transport",
      },
    },
  },
  en: {
    overview: {
      metaTitle: "Services",
      metaDescription: "Customs clearance via ALCES, international trade legal consulting, ocean, air and road freight, and warehousing in Algeria.",
      title: "Integrated services for every stage of your cargo's journey",
      subtitle: "From the moment you sign with your supplier until the goods reach your warehouse, we cover logistics, customs and legal with one team and one point of accountability.",
      cardsTitle: "Choose the service you need",
      industriesEyebrow: "Industries",
      industriesTitle: "Industries we serve",
      industries: ["Food & FMCG", "Automotive parts & industrial equipment", "Construction materials", "Pharmaceuticals & medical devices", "Electronics", "Apparel & textiles", "Cross-border e-commerce", "Raw materials & chemicals"],
      explore: "View service",
    },
    details: {
      "customs-clearance": {
        metaTitle: "Customs clearance",
        metaDescription: "Import, export and transit customs clearance through ALCES: HS classification, valuation, EUR.1 and GAFTA certificates of origin, special procedures.",
        eyebrow: "Customs clearance",
        title: "Faster release, full compliance",
        subtitle: "Our customs brokers handle every formality for you, on imports, exports and transit, through Algerian Customs' ALCES system.",
        introTitle: "Why a customs delay costs more than you think",
        intro: "A customs delay costs more than time: demurrage and storage charges, penalties for incorrect declarations and lost sales. That's why we review your file before the goods arrive, covering classification, value, origin and control documents, so the declaration clears first time.",
        featuresTitle: "What we do",
        features: [
          { title: "Accurate HS classification", text: "The right tariff line under the Harmonized System, with advance classification rulings where needed." },
          { title: "Electronic declaration on ALCES", text: "Preparing, filing and following the declaration through to release." },
          { title: "Customs valuation", text: "Value determined under the WTO Valuation Agreement (transaction value) and duties and taxes calculated." },
          { title: "Origin and preferences", text: "Duty relief under the EU–Algeria Association Agreement (EUR.1), GAFTA/GZALE and the agreements with Jordan and Tunisia." },
          { title: "Special customs procedures", text: "Transit, temporary admission, bonded warehousing and re-export." },
          { title: "Coordination with control agencies", text: "Quality control and fraud prevention, health, veterinary and phytosanitary services." },
          { title: "Customs disputes", text: "Challenging valuation or classification decisions, and resolving seizures and violations." },
          { title: "Archiving and post-clearance audit", text: "Organised record-keeping so you are ready for any later audit." },
        ],
        outcomeTitle: "Your outcome",
        outcome: "Cargo released in the shortest possible time, with clean documentation that holds up to any post-clearance audit.",
        faqTitle: "Frequently asked questions",
        faq: [
          { q: "Which documents do I need to clear an import?", a: "Usually the commercial invoice, packing list, transport document (B/L, AWB or CMR), a certificate of origin when claiming preference, plus bank domiciliation and conformity documents depending on the product. Use our checklist tool for a detailed list." },
          { q: "How do I benefit from duty relief under the EU Association Agreement?", a: "The goods must meet the preferential rules of origin and be covered by an EUR.1 or a valid origin declaration. We check the documents before shipment to avoid the preference being refused." },
          { q: "Can you step in after a shipment is held?", a: "Yes. We analyse the reason, correct the file or lodge the appropriate appeal, and follow up with the services involved until release." },
        ],
        cta: "Clear my shipment",
      },
      "trade-legal-consulting": {
        metaTitle: "International trade legal consulting",
        metaDescription: "International sale contracts, choosing Incoterms® 2020, letters of credit under UCP 600, trade compliance, disputes and arbitration.",
        eyebrow: "Trade legal consulting",
        title: "A good contract prevents a dispute before it starts",
        subtitle: "Advisers who combine legal expertise with hands-on knowledge of shipping and customs, protecting your international deals from the outset.",
        introTitle: "Where do most trade losses begin?",
        intro: "Many losses don't begin at the port, but with a vague clause in the contract: an undefined delivery term, insufficient insurance or documents that don't match the letter of credit. We review the contract and the whole transaction before signature, linking each clause to what will actually happen on the ground.",
        featuresTitle: "What we do",
        features: [
          { title: "International sale contracts", text: "Drafting and review under the UN Convention on Contracts for the International Sale of Goods (CISG) where applicable, and the agreed governing law." },
          { title: "Choosing the Incoterms® 2020 rule", text: "The right rule, worded precisely (e.g. FCA Shanghai Port, Incoterms® 2020), with its effect on risk, cost, insurance and clearance explained." },
          { title: "International payment instruments", text: "Letters of credit reviewed under UCP 600 to avoid discrepancies, plus bank guarantees and documentary collections." },
          { title: "Trade compliance", text: "Import and export restrictions, licences and the parties' regulatory obligations." },
          { title: "Transport, agency and distribution agreements", text: "Carriage contracts, commercial agency and exclusive distribution." },
          { title: "Claims and disputes", text: "Damage, loss and delay claims, insurance claims, mediation and international commercial arbitration." },
          { title: "Training", text: "Workshops for purchasing and sales teams on Incoterms® and customs compliance." },
        ],
        outcomeTitle: "Your outcome",
        outcome: "Clear contracts that allocate risk fairly, and transactions protected from legal and customs loopholes.",
        faqTitle: "Frequently asked questions",
        faq: [
          { q: "Is writing FOB or CIF on the invoice enough?", a: "No. State the rule, the exact place and the version, for example CIF Algiers Port, Incoterms® 2020. Otherwise the term may be interpreted differently in a dispute." },
          { q: "Why are letter of credit documents rejected?", a: "Usually over small discrepancies: the description of goods, dates, or a transport document that doesn't meet the credit's terms. Reviewing the terms before shipment prevents most of these." },
          { q: "Do you represent us in arbitration?", a: "We support you in preparing the file, the claim and negotiations, and coordinate with specialist lawyers when formal representation is needed." },
        ],
        cta: "Book a legal consultation",
        disclaimer: "Information published on this website is for general guidance and does not constitute binding legal advice unless covered by a written service agreement.",
      },
      "freight-logistics": {
        metaTitle: "International freight & logistics",
        metaDescription: "FCL and LCL ocean freight, air freight, international road transport, warehousing, cargo insurance and every Incoterms® 2020 rule.",
        eyebrow: "Freight & logistics",
        title: "The smartest route for your cargo, by sea, air and land",
        subtitle: "We design the most cost- and time-efficient route for every shipment and manage it door-to-door or port-to-port, according to the agreed delivery term.",
        introTitle: "One shipment, one coordinator",
        intro: "We book with carriers, prepare transport documents and track the shipment to arrival; our clearance team then takes over directly, with no gap or delay between freight and customs.",
        featuresTitle: "Supporting services",
        features: [
          { title: "Multimodal transport", text: "Sea, road and air combined under a single transport document." },
          { title: "Cargo insurance", text: "Cover under the Institute Cargo Clauses (A/B/C)." },
          { title: "Shipping documents", text: "Bill of Lading (B/L), Air Waybill (AWB) and CMR road consignment note." },
          { title: "Tracking and reporting", text: "Regular status updates by email and WhatsApp." },
        ],
        modes: [
          { id: "sea", title: "Ocean freight", text: "Full and consolidated containers to and from Algeria's main ports.", points: ["FCL 20' and 40'", "LCL consolidation", "Reefer containers", "Breakbulk and heavy equipment"] },
          { id: "air", title: "Air freight", text: "For urgent and high-value shipments.", points: ["Express", "Consolidated air freight", "Air Waybill (AWB)", "Coordinated pickup and delivery"] },
          { id: "road", title: "Road freight", text: "International trucking with clearance at land border posts.", points: ["FTL or LTL", "CMR consignment note", "Border clearance", "To Tunisia and beyond"] },
          { id: "warehouse", title: "Warehousing & distribution", text: "Flexible storage before and after clearance.", points: ["Bonded warehouses", "Consolidation and sorting", "Short and long-term storage", "Last-mile delivery"] },
        ],
        incotermsTitle: "We operate under every Incoterms® 2020 rule",
        incotermsText: "Whether you're a buyer who wants control from the supplier's factory or a seller delivering to your customer's door, we execute your obligations precisely. Pick a rule to see how responsibilities split.",
        safeguardsTitle: "Professional safeguards we apply for you",
        safeguards: [
          "For containerised goods we usually recommend FCA, CPT or CIP instead of FOB, CFR or CIF, because risk should pass when the container is handed to the carrier.",
          "Under CIF the seller owes only minimum insurance (Clauses C), while under CIP Incoterms® 2020 requires broader cover (Clauses A).",
          "Under DDP the seller bears import duties and clearance in the buyer's country, so we first confirm they can legally act as importer there.",
          "Under EXW the seller has no duty to clear goods for export, so we often recommend FCA instead.",
        ],
        outcomeTitle: "Your outcome",
        outcome: "Cargo that arrives on schedule, at a predictable cost, with clear responsibilities between you and your trading partner.",
        faqTitle: "Frequently asked questions",
        faq: [
          { q: "When should I choose FCL over LCL?", a: "Once your volume approaches half a container or more, a full container is usually cheaper, faster and less exposed to damage." },
          { q: "Do you handle freight and clearance together?", a: "Yes, and that's our core advantage: one coordinator runs the shipment and hands the file straight to our clearance team." },
          { q: "Is cargo insurance mandatory?", a: "It depends on the Incoterms® rule and the contract. Under CIF and CIP the seller must insure; for other rules we recommend cover suited to the risk." },
        ],
        cta: "Get a freight quote",
      },
    },
  },
};
