import type { Locale } from "@/i18n/config";
import type { Localized } from "@/lib/page";

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "tip"; title: string; text: string }
  | { type: "warn"; title: string; text: string };

export type PostSlug = "customs-clearance-mistakes" | "incoterms-for-algeria-imports" | "eur1-gzale-preferential-duty";

export type Post = {
  slug: PostSlug;
  date: string; // ISO
  readMin: number;
  category: "customs" | "trade" | "agreements";
  cover: "containers" | "route" | "documents";
  title: string;
  excerpt: string;
  body: Block[];
};

export const postSlugs: PostSlug[] = ["customs-clearance-mistakes", "incoterms-for-algeria-imports", "eur1-gzale-preferential-duty"];

export const blogUi: Localized<{
  metaTitle: string;
  metaDescription: string;
  title: string;
  subtitle: string;
  categories: Record<Post["category"], string>;
  all: string;
  readMore: string;
  minutes: (n: number) => string;
  published: string;
  back: string;
  related: string;
  toc: string;
  share: string;
  helpTitle: string;
  helpText: string;
  helpCta: string;
  disclaimer: string;
  comingTitle: string;
  coming: string[];
}> = {
  ar: {
    metaTitle: "المدونة: دليل الجمارك والتجارة الدولية في الجزائر",
    metaDescription: "مقالات عملية عن التخليص الجمركي في الجزائر، قواعد Incoterms® 2020 واتفاقيات التبادل الحر، يكتبها فريق CADET TRANSIT.",
    title: "مدونة CADET TRANSIT",
    subtitle: "خلاصة أكثر من 30 سنة في الميدان: نصائح عملية تساعدك على الاستيراد والتصدير بثقة، دون غرامات ولا تأخير.",
    categories: { customs: "الجمارك", trade: "عقود التجارة", agreements: "الاتفاقيات التجارية" },
    all: "الكل",
    readMore: "اقرأ المقال",
    minutes: (n) => `${n} دقائق قراءة`,
    published: "نُشر في",
    back: "العودة إلى المدونة",
    related: "مقالات ذات صلة",
    toc: "محتوى المقال",
    share: "شارك المقال",
    helpTitle: "لديك شحنة أو ملف عالق؟",
    helpText: "صف لنا وضعك وسنرد عليك بخطة عمل واضحة.",
    helpCta: "اطلب استشارة",
    disclaimer: "هذا المقال للتوعية العامة ولا يغني عن استشارة مختصة لحالتك، فالأنظمة والنسب قابلة للتغيير.",
    comingTitle: "قريبًا في المدونة",
    coming: ["كيف تحسب الرسوم والحقوق الجمركية لشحنتك قبل وصولها", "الاستيراد إلى الجزائر خطوة بخطوة: دليل المستورد الجديد"],
  },
  fr: {
    metaTitle: "Blog : douane et commerce international en Algérie",
    metaDescription: "Articles pratiques sur le dédouanement en Algérie, les Incoterms® 2020 et les accords de libre-échange, par l'équipe CADET TRANSIT.",
    title: "Le blog CADET TRANSIT",
    subtitle: "Plus de 30 ans de terrain résumés en conseils pratiques pour importer et exporter sereinement, sans amendes ni retards.",
    categories: { customs: "Douane", trade: "Contrats", agreements: "Accords commerciaux" },
    all: "Tous",
    readMore: "Lire l'article",
    minutes: (n) => `${n} min de lecture`,
    published: "Publié le",
    back: "Retour au blog",
    related: "Articles liés",
    toc: "Sommaire",
    share: "Partager",
    helpTitle: "Un dossier ou une marchandise bloquée ?",
    helpText: "Décrivez-nous votre situation, nous revenons vers vous avec un plan d'action clair.",
    helpCta: "Demander une consultation",
    disclaimer: "Cet article est informatif et ne remplace pas un conseil adapté à votre cas : les règles et les taux peuvent évoluer.",
    comingTitle: "Bientôt sur le blog",
    coming: ["Comment estimer les droits et taxes de votre envoi avant son arrivée", "Importer en Algérie pas à pas : le guide du nouvel importateur"],
  },
  en: {
    metaTitle: "Blog: customs and international trade in Algeria",
    metaDescription: "Practical articles on customs clearance in Algeria, Incoterms® 2020 and free trade agreements, written by the CADET TRANSIT team.",
    title: "The CADET TRANSIT blog",
    subtitle: "Over 30 years in the field, distilled into practical advice to import and export with confidence, without fines or delays.",
    categories: { customs: "Customs", trade: "Contracts", agreements: "Trade agreements" },
    all: "All",
    readMore: "Read article",
    minutes: (n) => `${n} min read`,
    published: "Published",
    back: "Back to the blog",
    related: "Related articles",
    toc: "In this article",
    share: "Share",
    helpTitle: "Got a shipment or file stuck?",
    helpText: "Tell us what is happening and we will come back with a clear action plan.",
    helpCta: "Request a consultation",
    disclaimer: "This article is general information and does not replace advice on your specific case: rules and rates can change.",
    comingTitle: "Coming soon",
    coming: ["How to estimate duties and taxes on your shipment before it arrives", "Importing into Algeria step by step: a guide for new importers"],
  },
};

const meta: Record<PostSlug, Pick<Post, "date" | "readMin" | "category" | "cover">> = {
  "customs-clearance-mistakes": { date: "2026-10-12", readMin: 8, category: "customs", cover: "containers" },
  "incoterms-for-algeria-imports": { date: "2026-10-05", readMin: 6, category: "trade", cover: "route" },
  "eur1-gzale-preferential-duty": { date: "2026-09-28", readMin: 6, category: "agreements", cover: "documents" },
};

type Text = Omit<Post, "slug" | keyof (typeof meta)[PostSlug]>;

const texts: Localized<Record<PostSlug, Text>> = {
  ar: {
    "customs-clearance-mistakes": {
      title: "أخطاء التخليص الجمركي الشائعة في الجزائر وكيف تتجنب الغرامات والتأخير",
      excerpt: "فاتورة غير مطابقة، توطين بنكي متأخر أو رمز تعريفي خاطئ: أخطاء صغيرة تكلّف غرامات وأيام تخزين في الميناء. إليك أكثرها تكرارًا وطريقة تفاديها.",
      body: [
        { type: "p", text: "في أغلب الملفات التي تصلنا متأخرة، لا يكون السبب الجمارك نفسها بل خطأ وقع قبل وصول البضاعة بأسابيع: في العقد، في الفاتورة أو في ترتيب الإجراءات البنكية. وكل يوم انتظار في الميناء يعني رسوم تخزين وغرامات تأخير الحاوية (Surestaries) تُضاف إلى تكلفة الشحنة." },
        { type: "p", text: "جمعنا هنا الأخطاء الأكثر تكرارًا التي نراها في الميدان منذ أكثر من 30 سنة، مع الحل العملي لكل منها." },
        { type: "h2", text: "1. الشحن قبل إتمام التوطين البنكي" },
        { type: "p", text: "التوطين البنكي للعملية شرط أساسي قبل الاستيراد. شحن البضاعة قبل إتمامه يعرّض الملف لرفض التسديد أو للتعطيل عند التخليص، وقد تبقى البضاعة في الميناء إلى حين التسوية." },
        { type: "tip", title: "الحل", text: "افتح التوطين لدى بنكك فور توقيع العقد أو الفاتورة الأولية، ولا تعطِ المورد الضوء الأخضر للشحن إلا بعد الحصول على رقم التوطين." },
        { type: "h2", text: "2. فاتورة لا تطابق الواقع" },
        { type: "p", text: "اختلاف الكميات أو الأوزان أو الوصف بين الفاتورة وقائمة التعبئة ووثيقة النقل من أكثر أسباب التوقف شيوعًا. وكذلك الوصف العام مثل \"قطع غيار\" أو \"مواد متنوعة\" الذي لا يسمح بتحديد البند التعريفي." },
        { type: "ul", items: ["وصف دقيق لكل صنف: الطبيعة، المادة، الاستعمال، المرجع.", "كميات وأوزان صافية وإجمالية متطابقة في كل الوثائق.", "شرط Incoterms® ومكانه مذكوران بوضوح، مثل FOB Shanghai.", "القيمة والعملة مطابقة لما في التوطين البنكي."] },
        { type: "h2", text: "3. التصريح تحت رمز تعريفي خاطئ" },
        { type: "p", text: "الرمز التعريفي (البند في التعريفة الجمركية) يحدد نسبة الحقوق والرسوم والوثائق المطلوبة وأي قيود على الاستيراد. الخطأ فيه، ولو بحسن نية، قد يؤدي إلى إعادة التقييم ودفع الفارق مع غرامة، أو إلى اكتشاف شرط رخصة لم تكن تتوقعه." },
        { type: "tip", title: "الحل", text: "حدد الرمز قبل الطلب من المورد، لا بعد وصول البضاعة. أرسل لنا البطاقة التقنية للمنتج ونؤكد لك البند والنسب المطبقة مسبقًا." },
        { type: "h2", text: "4. التصريح بقيمة غير صحيحة" },
        { type: "p", text: "القيمة الجمركية تُحسب على أساس القيمة المصرّح بها مضافًا إليها النقل والتأمين حتى الحدود الجزائرية حسب شرط التسليم. التصريح بقيمة منخفضة عن الواقع يعرّضك لإعادة التقييم وغرامات قد تفوق بكثير ما كنت تظن أنك توفّره، فضلًا عن تسجيل المؤسسة كملف عالي المخاطر في التدقيقات المقبلة." },
        { type: "h2", text: "5. نسيان شهادة المنشأ أو إعدادها بشكل خاطئ" },
        { type: "p", text: "للاستفادة من الإعفاء أو التخفيض في إطار اتفاق الشراكة مع الاتحاد الأوروبي أو منطقة التبادل الحر العربية الكبرى (GZALE)، يجب أن تكون شهادة المنشأ (EUR.1 أو شهادة GZALE) صحيحة ومطابقة للفاتورة. شهادة ناقصة أو غير موقعة أو مقدمة متأخرة تعني دفع الحقوق كاملة." },
        { type: "h2", text: "6. تجاهل رقابة المطابقة والوثائق الخاصة" },
        { type: "p", text: "بعض المنتجات (الغذائية، النباتية، الكهربائية، مستحضرات التجميل…) تخضع لرقابة المطابقة أو لشهادات صحية أو نباتية قبل رفع اليد عنها. غياب هذه الوثائق يُبقي البضاعة في الميناء رغم إتمام الإجراء الجمركي." },
        { type: "tip", title: "الحل", text: "استعمل قائمة الوثائق التفاعلية في موقعنا لتعرف ما يلزم شحنتك حسب طبيعتها، وتأكد منه قبل الشحن." },
        { type: "h2", text: "7. التأخر في سحب البضاعة" },
        { type: "p", text: "بعد وصول السفينة، تبدأ أيام التخزين المجانية بالنفاد بسرعة، وتليها رسوم الميناء وغرامات إرجاع الحاوية الفارغة. التحضير المسبق للملف وإيداع التصريح في نظام ALCES فور وصول الوثائق يختصر هذه الأيام." },
        { type: "warn", title: "انتبه", text: "البضاعة التي تبقى طويلًا دون تصريح قد تُحوَّل إلى وضعية البضائع المتروكة، وتصبح استعادتها أكثر تعقيدًا وتكلفة." },
        { type: "h2", text: "قائمة تحقق سريعة قبل كل شحنة" },
        { type: "ol", items: ["عقد أو فاتورة أولية بشرط Incoterms® واضح.", "توطين بنكي مفتوح قبل الشحن.", "رمز تعريفي مؤكد ونسب الحقوق معروفة.", "فاتورة وقائمة تعبئة ووثيقة نقل متطابقة.", "شهادة المنشأ المناسبة إن كانت هناك أفضلية.", "شهادات المطابقة أو الصحة إن كانت مطلوبة.", "مُصرّح جمركي معتمد جاهز لإيداع التصريح فور الوصول."] },
        { type: "p", text: "التخليص الجمركي السريع يُحضَّر قبل الشحن، لا بعد الوصول. إذا أردت أن نراجع ملفك قبل أن يغادر بلد المورد، فنحن هنا لذلك." },
      ],
    },
    "incoterms-for-algeria-imports": {
      title: "FOB أم CIF أم FCA؟ اختيار شرط Incoterms® المناسب لوارداتك إلى الجزائر",
      excerpt: "شرط التسليم ليس تفصيلًا في العقد: هو الذي يحدد من يدفع النقل والتأمين، ومتى تنتقل المخاطر إليك، وكيف تُحسب القيمة الجمركية.",
      body: [
        { type: "p", text: "يطلب معظم المستوردين الجزائريين أسعارهم من المورد بشرط CIF أو FOB بحكم العادة. لكن الاختيار الصحيح يتعلق بنوع النقل، وبمن يتحكم في الشحن، وبمستوى الحماية الذي تريده خلال الرحلة." },
        { type: "h2", text: "FOB: أنت تتحكم في الشحن البحري" },
        { type: "p", text: "مع FOB، يسلّم المورد البضاعة على متن السفينة في ميناء الشحن، ومن تلك اللحظة تنتقل إليك المخاطر والتكاليف. أنت من يختار شركة الشحن ويتفاوض على سعر النقل ويؤمّن البضاعة." },
        { type: "ul", items: ["ميزة: تحكم كامل في النقل والأسعار والمواعيد.", "ميزة: شفافية في تكاليف الشحن عند حساب القيمة الجمركية.", "عيب: تحتاج إلى وكيل شحن موثوق في بلد المورد (وهذا ما نوفره لك)."] },
        { type: "h2", text: "CIF: الراحة مقابل تحكم أقل" },
        { type: "p", text: "مع CIF، يدفع المورد النقل والتأمين حتى ميناء الوصول، لكن المخاطر تنتقل إليك منذ تحميل البضاعة على السفينة في بلده. والتأمين المطلوب منه هو الحد الأدنى فقط (البنود C)، وهو لا يغطي كل الأخطار." },
        { type: "warn", title: "انتبه", text: "مع CIF، قد يختار المورد ناقلًا أرخص أو أبطأ، وقد تُفاجأ برسوم محلية مرتفعة عند الوصول لم تكن في حسابك." },
        { type: "h2", text: "FCA: الخيار الأنسب للحاويات والنقل الجوي" },
        { type: "p", text: "صُممت FOB وCIF أصلًا للبضائع التي تُشحن مباشرة على متن السفينة. أما الحاويات فتُسلَّم عادة في محطة قبل التحميل بأيام. لذلك تنصح غرفة التجارة الدولية بشرط FCA للحاويات، وبشرط CPT أو CIP بدل CFR أو CIF." },
        { type: "tip", title: "نصيحتنا", text: "للحاويات: FCA مع وكيل شحن تختاره أنت. للبضائع السائبة: FOB. وإن أردت أن يتكفل المورد بالنقل، ففضّل CIP على CIF لأن التأمين فيه أوسع (البنود A)." },
        { type: "h2", text: "تجنّب EXW وDDP في الاستيراد إلى الجزائر" },
        { type: "p", text: "مع EXW يكون عليك إتمام إجراءات التصدير في بلد المورد، وهذا صعب عمليًا. ومع DDP يكون على المورد أن يتخلص جمركيًا داخل الجزائر وأن يدفع الحقوق والرسوم، وهو أمر لا يستطيعه غالبًا مورد أجنبي غير مقيم." },
        { type: "p", text: "جرّب دليل Incoterms® التفاعلي في موقعنا لترى بالتفصيل من يتحمل كل تكلفة وكل خطر في كل شرط، وانسخ الصيغة الصحيحة لعقدك." },
      ],
    },
    "eur1-gzale-preferential-duty": {
      title: "EUR.1 وGZALE: كيف تستفيد من الإعفاءات الجمركية باتفاقيات التبادل الحر",
      excerpt: "الاستيراد من الاتحاد الأوروبي أو من دولة عربية قد يعفيك من الحقوق الجمركية أو يخفضها. لكن بشرط واحد: إثبات منشأ صحيح.",
      body: [
        { type: "p", text: "ترتبط الجزائر بعدة اتفاقيات تجارية تمنح أفضلية جمركية للسلع ذات المنشأ المؤهل، أهمها اتفاق الشراكة مع الاتحاد الأوروبي، ومنطقة التبادل الحر العربية الكبرى (GZALE)، والاتفاقيات الثنائية مع تونس والأردن." },
        { type: "h2", text: "ما المقصود بالمنشأ التفضيلي؟" },
        { type: "p", text: "المنشأ ليس بلد الشحن ولا جنسية المورد. السلعة يجب أن تكون منتجة بالكامل أو محوّلة تحويلًا كافيًا في البلد الشريك وفق قواعد المنشأ في الاتفاق. سلعة صينية مشحونة من ميناء أوروبي لا تستفيد من أي أفضلية." },
        { type: "h2", text: "الوثيقة المطلوبة لكل اتفاق" },
        { type: "ul", items: ["الاتحاد الأوروبي: شهادة حركة EUR.1، أو تصريح بالمنشأ على الفاتورة من مصدّر معتمد حسب الحالة.", "GZALE والدول العربية: شهادة المنشأ العربية الخاصة بالمنطقة.", "تونس والأردن: شهادة المنشأ المنصوص عليها في الاتفاق الثنائي."] },
        { type: "h2", text: "الأخطاء التي تُسقط الأفضلية" },
        { type: "ol", items: ["شهادة لا تطابق الفاتورة في الوصف أو الكمية أو الوزن.", "شهادة غير مختومة أو ناقصة البيانات.", "تقديم الشهادة بعد إتمام التصريح دون الاحتفاظ بحق الأفضلية.", "سلعة لا تستوفي قواعد المنشأ رغم وجود الشهادة، وهذا قد يُكتشف في رقابة لاحقة."] },
        { type: "warn", title: "انتبه للرقابة اللاحقة", text: "يمكن للجمارك التحقق من صحة الشهادة لدى سلطات بلد التصدير بعد رفع اليد. إذا ثبت أن المنشأ غير مؤهل، تُطالب بالحقوق كاملة مع الغرامات." },
        { type: "tip", title: "للمصدّرين الجزائريين", text: "المنتج الجزائري المؤهل يمكنه أيضًا دخول أسواق الاتحاد الأوروبي والدول العربية بأفضلية. شهادات المنشأ تُستخرج لدى الغرفة الجزائرية للتجارة والصناعة (CACI)، ونرافقك في إعداد الملف." },
        { type: "p", text: "قبل أن تطلب عرض سعر من مورد أوروبي أو عربي، اطلب منه تأكيد قدرته على إصدار إثبات المنشأ. قد يكون هذا الفرق هو ما يجعل الصفقة مربحة." },
      ],
    },
  },
  fr: {
    "customs-clearance-mistakes": {
      title: "Erreurs courantes de dédouanement en Algérie : comment éviter amendes et retards",
      excerpt: "Facture non conforme, domiciliation bancaire tardive, mauvaise position tarifaire : de petites erreurs qui coûtent des amendes et des jours de stationnement au port. Voici les plus fréquentes et comment les éviter.",
      body: [
        { type: "p", text: "Dans la plupart des dossiers qui nous arrivent bloqués, la cause n'est pas la douane elle-même mais une erreur commise des semaines avant l'arrivée : dans le contrat, la facture ou l'ordre des démarches bancaires. Chaque jour d'attente au port ajoute des frais de magasinage et des surestaries au coût de la marchandise." },
        { type: "p", text: "Voici les erreurs que nous voyons le plus souvent sur le terrain depuis plus de 30 ans, avec la solution pratique pour chacune." },
        { type: "h2", text: "1. Expédier avant la domiciliation bancaire" },
        { type: "p", text: "La domiciliation bancaire de l'opération est un préalable à l'importation. Expédier avant expose le dossier à un refus de paiement ou à un blocage au dédouanement, et la marchandise peut rester au port jusqu'à régularisation." },
        { type: "tip", title: "La solution", text: "Ouvrez la domiciliation dès la signature du contrat ou de la facture pro forma, et ne donnez le feu vert d'expédition au fournisseur qu'une fois le numéro de domiciliation obtenu." },
        { type: "h2", text: "2. Une facture qui ne correspond pas à la réalité" },
        { type: "p", text: "Des écarts de quantité, de poids ou de description entre la facture, la liste de colisage et le document de transport sont parmi les causes de blocage les plus fréquentes. Tout comme les désignations vagues (« pièces de rechange », « articles divers ») qui ne permettent pas de déterminer la position tarifaire." },
        { type: "ul", items: ["Une description précise de chaque article : nature, matière, usage, référence.", "Des quantités et des poids nets et bruts identiques sur tous les documents.", "La règle Incoterms® et son lieu clairement indiqués, par exemple FOB Shanghai.", "Une valeur et une devise conformes à la domiciliation bancaire."] },
        { type: "h2", text: "3. Déclarer sous une mauvaise position tarifaire" },
        { type: "p", text: "La position tarifaire détermine les droits et taxes, les documents exigés et d'éventuelles restrictions. Une erreur, même de bonne foi, peut entraîner un redressement avec amende, ou révéler une licence que vous n'aviez pas prévue." },
        { type: "tip", title: "La solution", text: "Fixez la position avant de passer commande, pas à l'arrivée. Envoyez-nous la fiche technique du produit : nous confirmons la position et les taux applicables à l'avance." },
        { type: "h2", text: "4. Déclarer une valeur inexacte" },
        { type: "p", text: "La valeur en douane correspond à la valeur déclarée, augmentée du transport et de l'assurance jusqu'à la frontière algérienne selon l'Incoterm. Sous-évaluer expose à un redressement et à des amendes bien supérieures à l'économie espérée, et classe l'entreprise comme profil à risque pour les contrôles suivants." },
        { type: "h2", text: "5. Oublier ou mal établir le certificat d'origine" },
        { type: "p", text: "Pour bénéficier de l'exonération ou de la réduction prévue par l'accord d'association avec l'UE ou la GZALE, le certificat (EUR.1 ou certificat GZALE) doit être valable et conforme à la facture. Incomplet, non visé ou présenté trop tard, il entraîne le paiement des droits pleins." },
        { type: "h2", text: "6. Négliger les contrôles de conformité" },
        { type: "p", text: "Certains produits (alimentaires, végétaux, électriques, cosmétiques…) sont soumis à un contrôle de conformité ou à des certificats sanitaires ou phytosanitaires avant mainlevée. Sans ces documents, la marchandise reste au port même si la déclaration est faite." },
        { type: "tip", title: "La solution", text: "Utilisez notre checklist interactive des documents pour savoir ce dont votre envoi a besoin selon sa nature, et vérifiez-le avant l'expédition." },
        { type: "h2", text: "7. Tarder à enlever la marchandise" },
        { type: "p", text: "Après l'arrivée du navire, les jours de franchise s'épuisent vite, suivis des frais portuaires et des surestaries conteneur. Préparer le dossier à l'avance et déposer la déclaration dans ALCES dès réception des documents réduit ces délais." },
        { type: "warn", title: "Attention", text: "Une marchandise qui reste trop longtemps sans déclaration peut basculer en marchandise en souffrance, et sa récupération devient plus longue et plus coûteuse." },
        { type: "h2", text: "Check-list rapide avant chaque envoi" },
        { type: "ol", items: ["Contrat ou pro forma avec une règle Incoterms® claire.", "Domiciliation bancaire ouverte avant l'expédition.", "Position tarifaire confirmée et taux connus.", "Facture, liste de colisage et document de transport concordants.", "Certificat d'origine adapté en cas de préférence.", "Certificats de conformité ou sanitaires si requis.", "Un commissionnaire agréé prêt à déclarer dès l'arrivée."] },
        { type: "p", text: "Un dédouanement rapide se prépare avant l'expédition, pas après l'arrivée. Si vous souhaitez que nous revoyions votre dossier avant que la marchandise ne quitte le pays du fournisseur, nous sommes là pour ça." },
      ],
    },
    "incoterms-for-algeria-imports": {
      title: "FOB, CIF ou FCA ? Choisir la bonne règle Incoterms® pour importer en Algérie",
      excerpt: "La règle de livraison n'est pas un détail du contrat : elle fixe qui paie le transport et l'assurance, quand le risque vous est transféré, et comment se calcule la valeur en douane.",
      body: [
        { type: "p", text: "La plupart des importateurs algériens demandent leurs prix en CIF ou en FOB par habitude. Pourtant, le bon choix dépend du mode de transport, de qui maîtrise l'expédition et du niveau de protection souhaité pendant le voyage." },
        { type: "h2", text: "FOB : vous maîtrisez le fret maritime" },
        { type: "p", text: "En FOB, le fournisseur livre la marchandise à bord du navire au port d'embarquement ; à partir de là, risques et frais vous incombent. Vous choisissez l'armateur, négociez le fret et assurez la marchandise." },
        { type: "ul", items: ["Avantage : maîtrise totale du transport, des tarifs et des délais.", "Avantage : transparence du fret pour le calcul de la valeur en douane.", "Inconvénient : il faut un transitaire fiable dans le pays du fournisseur (c'est ce que nous vous apportons)."] },
        { type: "h2", text: "CIF : le confort contre moins de contrôle" },
        { type: "p", text: "En CIF, le fournisseur paie le fret et l'assurance jusqu'au port d'arrivée, mais le risque vous est transféré dès le chargement à bord dans son pays. Et l'assurance exigée n'est que minimale (clauses C)." },
        { type: "warn", title: "Attention", text: "En CIF, le fournisseur peut choisir un transporteur moins cher ou plus lent, et vous pouvez découvrir à l'arrivée des frais locaux élevés que vous n'aviez pas prévus." },
        { type: "h2", text: "FCA : le bon choix pour les conteneurs et l'aérien" },
        { type: "p", text: "FOB et CIF sont conçus pour des marchandises chargées directement à bord. Les conteneurs, eux, sont remis à un terminal plusieurs jours avant le chargement. La CCI recommande donc FCA pour les conteneurs, et CPT ou CIP plutôt que CFR ou CIF." },
        { type: "tip", title: "Notre conseil", text: "Conteneurs : FCA avec un transitaire de votre choix. Vrac : FOB. Si vous voulez que le fournisseur organise le transport, préférez CIP à CIF : la couverture d'assurance est plus large (clauses A)." },
        { type: "h2", text: "Évitez EXW et DDP pour importer en Algérie" },
        { type: "p", text: "En EXW, c'est à vous d'accomplir le dédouanement export dans le pays du fournisseur, ce qui est difficile en pratique. En DDP, le fournisseur devrait dédouaner en Algérie et payer droits et taxes, ce qu'un vendeur étranger non résident ne peut généralement pas faire." },
        { type: "p", text: "Essayez notre guide Incoterms® interactif pour voir en détail qui supporte chaque frais et chaque risque selon la règle, et copier la bonne formulation pour votre contrat." },
      ],
    },
    "eur1-gzale-preferential-duty": {
      title: "EUR.1 et GZALE : profiter des exonérations douanières des accords de libre-échange",
      excerpt: "Importer depuis l'UE ou un pays arabe peut vous exonérer de droits de douane ou les réduire. À une condition : une preuve d'origine valable.",
      body: [
        { type: "p", text: "L'Algérie est liée par plusieurs accords commerciaux accordant une préférence tarifaire aux marchandises d'origine qualifiée : l'accord d'association avec l'Union européenne, la Grande zone arabe de libre-échange (GZALE) et les accords bilatéraux avec la Tunisie et la Jordanie." },
        { type: "h2", text: "Qu'est-ce que l'origine préférentielle ?" },
        { type: "p", text: "L'origine n'est ni le pays d'expédition ni la nationalité du fournisseur. La marchandise doit être entièrement obtenue ou suffisamment transformée dans le pays partenaire selon les règles d'origine de l'accord. Un produit chinois expédié depuis un port européen ne bénéficie d'aucune préférence." },
        { type: "h2", text: "Le document requis par accord" },
        { type: "ul", items: ["Union européenne : certificat de circulation EUR.1, ou déclaration d'origine sur facture par un exportateur agréé selon le cas.", "GZALE et pays arabes : certificat d'origine propre à la zone.", "Tunisie et Jordanie : le certificat d'origine prévu par l'accord bilatéral."] },
        { type: "h2", text: "Les erreurs qui font perdre la préférence" },
        { type: "ol", items: ["Certificat non conforme à la facture (désignation, quantité, poids).", "Certificat non visé ou incomplet.", "Présentation après la déclaration sans réserve du droit à la préférence.", "Marchandise ne respectant pas les règles d'origine malgré le certificat, ce qui peut être découvert lors d'un contrôle a posteriori."] },
        { type: "warn", title: "Attention au contrôle a posteriori", text: "La douane peut faire vérifier l'authenticité du certificat auprès des autorités du pays d'exportation après la mainlevée. Si l'origine n'est pas qualifiée, les droits pleins sont réclamés avec des amendes." },
        { type: "tip", title: "Pour les exportateurs algériens", text: "Un produit algérien qualifié peut aussi entrer en préférence dans l'UE et les pays arabes. Les certificats d'origine sont délivrés par la Chambre algérienne de commerce et d'industrie (CACI) ; nous vous accompagnons dans la constitution du dossier." },
        { type: "p", text: "Avant de demander une offre à un fournisseur européen ou arabe, demandez-lui de confirmer qu'il peut délivrer la preuve d'origine. Cette différence peut rendre l'opération rentable." },
      ],
    },
  },
  en: {
    "customs-clearance-mistakes": {
      title: "Common customs clearance mistakes in Algeria and how to avoid fines and delays",
      excerpt: "A mismatched invoice, late bank domiciliation or the wrong tariff code: small mistakes that cost fines and days of port storage. Here are the most frequent ones and how to avoid them.",
      body: [
        { type: "p", text: "In most of the files that reach us already stuck, the cause is not customs itself but a mistake made weeks before arrival: in the contract, the invoice or the order of the banking steps. Every day of waiting at the port adds storage charges and container demurrage to the cost of the goods." },
        { type: "p", text: "These are the mistakes we see most often in the field after more than 30 years, with the practical fix for each." },
        { type: "h2", text: "1. Shipping before bank domiciliation" },
        { type: "p", text: "Bank domiciliation of the transaction is a prerequisite for importing. Shipping before it is done exposes the file to payment refusal or a block at clearance, and the goods can stay at the port until it is regularised." },
        { type: "tip", title: "The fix", text: "Open the domiciliation as soon as the contract or pro forma invoice is signed, and only give your supplier the go-ahead to ship once you have the domiciliation number." },
        { type: "h2", text: "2. An invoice that does not match reality" },
        { type: "p", text: "Differences in quantity, weight or description between the invoice, packing list and transport document are among the most common causes of a hold. So are vague descriptions such as \"spare parts\" or \"various items\", which make it impossible to determine the tariff heading." },
        { type: "ul", items: ["A precise description of each item: nature, material, use, reference.", "Net and gross quantities and weights that match across every document.", "The Incoterms® rule and place clearly stated, for example FOB Shanghai.", "Value and currency consistent with the bank domiciliation."] },
        { type: "h2", text: "3. Declaring under the wrong tariff code" },
        { type: "p", text: "The tariff code sets the duties and taxes, the documents required and any import restrictions. A mistake, even in good faith, can lead to a reassessment with a fine, or reveal a licence requirement you did not expect." },
        { type: "tip", title: "The fix", text: "Settle the code before you order, not when the goods arrive. Send us the product's technical sheet and we will confirm the heading and applicable rates in advance." },
        { type: "h2", text: "4. Declaring an incorrect value" },
        { type: "p", text: "Customs value is the declared value plus transport and insurance up to the Algerian border, depending on the Incoterm. Under-declaring exposes you to reassessment and fines far larger than the saving you hoped for, and flags the company as a higher risk in future checks." },
        { type: "h2", text: "5. Missing or incorrect certificate of origin" },
        { type: "p", text: "To benefit from the exemption or reduction under the EU Association Agreement or GAFTA (GZALE), the certificate (EUR.1 or GZALE certificate) must be valid and match the invoice. Incomplete, unstamped or late, it means paying full duty." },
        { type: "h2", text: "6. Overlooking conformity checks" },
        { type: "p", text: "Some products (food, plants, electrical goods, cosmetics…) are subject to conformity control or sanitary or phytosanitary certificates before release. Without these documents the goods stay at the port even after the declaration is filed." },
        { type: "tip", title: "The fix", text: "Use our interactive document checklist to see what your shipment needs according to its nature, and check it before shipping." },
        { type: "h2", text: "7. Collecting the goods late" },
        { type: "p", text: "Once the vessel arrives, free storage days run out quickly, followed by port charges and container demurrage. Preparing the file in advance and filing the declaration in ALCES as soon as documents arrive shortens these delays." },
        { type: "warn", title: "Watch out", text: "Goods left too long without a declaration can be classed as abandoned, and getting them back becomes slower and more expensive." },
        { type: "h2", text: "Quick checklist before every shipment" },
        { type: "ol", items: ["Contract or pro forma with a clear Incoterms® rule.", "Bank domiciliation opened before shipping.", "Tariff code confirmed and rates known.", "Matching invoice, packing list and transport document.", "The right certificate of origin when a preference applies.", "Conformity or health certificates where required.", "A licensed customs broker ready to file as soon as the goods arrive."] },
        { type: "p", text: "Fast clearance is prepared before shipment, not after arrival. If you would like us to review your file before the goods leave the supplier's country, that is exactly what we are here for." },
      ],
    },
    "incoterms-for-algeria-imports": {
      title: "FOB, CIF or FCA? Choosing the right Incoterms® rule for imports into Algeria",
      excerpt: "The delivery rule is not a contract detail: it decides who pays freight and insurance, when the risk passes to you, and how customs value is calculated.",
      body: [
        { type: "p", text: "Most Algerian importers ask for CIF or FOB prices out of habit. The right choice, though, depends on the mode of transport, who controls the shipment and how much protection you want during the journey." },
        { type: "h2", text: "FOB: you control the sea freight" },
        { type: "p", text: "Under FOB, the supplier delivers the goods on board the vessel at the port of loading; from that point risks and costs are yours. You choose the carrier, negotiate the freight and insure the cargo." },
        { type: "ul", items: ["Pro: full control over transport, rates and timing.", "Pro: transparent freight costs for the customs value calculation.", "Con: you need a reliable forwarder in the supplier's country (which is what we provide)."] },
        { type: "h2", text: "CIF: convenience in exchange for less control" },
        { type: "p", text: "Under CIF, the supplier pays freight and insurance to the port of arrival, but the risk passes to you once the goods are loaded on board in their country. And the insurance required is only the minimum (Clauses C)." },
        { type: "warn", title: "Watch out", text: "Under CIF, the supplier may pick a cheaper or slower carrier, and you may face high local charges on arrival that you had not budgeted for." },
        { type: "h2", text: "FCA: the right choice for containers and air freight" },
        { type: "p", text: "FOB and CIF were designed for goods loaded directly on board. Containers are handed over at a terminal days before loading. That is why the ICC recommends FCA for containers, and CPT or CIP rather than CFR or CIF." },
        { type: "tip", title: "Our advice", text: "Containers: FCA with a forwarder you choose. Bulk cargo: FOB. If you want the supplier to arrange transport, prefer CIP over CIF: the insurance cover is broader (Clauses A)." },
        { type: "h2", text: "Avoid EXW and DDP when importing into Algeria" },
        { type: "p", text: "Under EXW you must handle export clearance in the supplier's country, which is hard in practice. Under DDP the supplier would have to clear customs in Algeria and pay duties and taxes, which a non-resident foreign seller usually cannot do." },
        { type: "p", text: "Try our interactive Incoterms® guide to see exactly who bears each cost and risk under each rule, and copy the right wording for your contract." },
      ],
    },
    "eur1-gzale-preferential-duty": {
      title: "EUR.1 and GZALE: how to benefit from duty exemptions under free trade agreements",
      excerpt: "Importing from the EU or an Arab country can exempt you from customs duty or reduce it. On one condition: valid proof of origin.",
      body: [
        { type: "p", text: "Algeria is party to several trade agreements that grant tariff preference to goods of qualifying origin: the Association Agreement with the European Union, the Greater Arab Free Trade Area (GAFTA, known locally as GZALE), and bilateral agreements with Tunisia and Jordan." },
        { type: "h2", text: "What is preferential origin?" },
        { type: "p", text: "Origin is neither the country of shipment nor the supplier's nationality. The goods must be wholly obtained or sufficiently processed in the partner country under the agreement's rules of origin. A Chinese product shipped from a European port gets no preference." },
        { type: "h2", text: "The document each agreement requires" },
        { type: "ul", items: ["European Union: EUR.1 movement certificate, or an origin declaration on the invoice by an approved exporter where applicable.", "GZALE and Arab countries: the area's own certificate of origin.", "Tunisia and Jordan: the certificate of origin set by the bilateral agreement."] },
        { type: "h2", text: "Mistakes that lose the preference" },
        { type: "ol", items: ["A certificate that does not match the invoice (description, quantity, weight).", "An unstamped or incomplete certificate.", "Presenting it after the declaration without reserving the right to preference.", "Goods that do not meet the rules of origin despite the certificate, which can surface in a post-clearance audit."] },
        { type: "warn", title: "Beware of post-clearance checks", text: "Customs can have the certificate verified by the exporting country's authorities after release. If the origin is not qualifying, full duty is claimed with fines." },
        { type: "tip", title: "For Algerian exporters", text: "Qualifying Algerian products can also enter the EU and Arab markets at preferential rates. Certificates of origin are issued by the Algerian Chamber of Commerce and Industry (CACI), and we help you put the file together." },
        { type: "p", text: "Before asking a European or Arab supplier for a quote, ask them to confirm they can issue proof of origin. That difference can be what makes the deal profitable." },
      ],
    },
  },
};

export function getPosts(locale: Locale): Post[] {
  return postSlugs
    .map((slug) => ({ slug, ...meta[slug], ...texts[locale][slug] }))
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(locale: Locale, slug: string): Post | undefined {
  return getPosts(locale).find((p) => p.slug === slug);
}

export function isPostSlug(s: string): s is PostSlug {
  return (postSlugs as string[]).includes(s);
}
