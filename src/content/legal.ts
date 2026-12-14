import type { Localized } from "@/lib/page";

export type LegalDoc = { title: string; description: string; updated: string; intro: string; sections: { title: string; text: string[] }[] };

const contact = "sarlcadet@yahoo.fr · +213 555 05 01 36";

export const privacy: Localized<LegalDoc> = {
  ar: {
    title: "سياسة الخصوصية",
    description: "كيف تجمع SARL CADET (CADET TRANSIT) بياناتك الشخصية وتستعملها وتحميها.",
    updated: "آخر تحديث: أكتوبر 2026",
    intro: "تحترم SARL CADET، العاملة باسم CADET TRANSIT، خصوصية زوار موقعها وعملائها، وتعالج البيانات الشخصية وفق القانون الجزائري رقم 18-07 المتعلق بحماية الأشخاص الطبيعيين في مجال معالجة المعطيات ذات الطابع الشخصي.",
    sections: [
      { title: "البيانات التي نجمعها", text: ["البيانات التي تكتبها بنفسك في نماذج الاستشارة أو التواصل: الاسم، المؤسسة، الهاتف، البريد الإلكتروني، ووصف طلبك.", "لا نطلب أي بيانات بنكية عبر الموقع، ولا نجمع بيانات حساسة."] },
      { title: "كيف تُرسل بياناتك", text: ["لا يخزّن الموقع أي بيانات على خوادمه. عند إرسال النموذج، يفتح برنامج البريد أو تطبيق واتساب على جهازك برسالة جاهزة، وأنت من يقرر إرسالها."] },
      { title: "لماذا نستعمل بياناتك", text: ["للرد على طلبك وإعداد عرض أو استشارة.", "لمتابعة ملفك الجمركي أو اللوجستي إذا أصبحت عميلًا.", "لا نبيع بياناتك ولا نشاركها مع أطراف أخرى إلا عند الضرورة لتنفيذ خدمتك (مثل الإدارة الجمركية أو الناقل) أو بطلب قانوني."] },
      { title: "ملفات تعريف الارتباط (Cookies)", text: ["يستعمل الموقع ملف تعريف ارتباط (NEXT_LOCALE) لحفظ اللغة التي اخترتها، وملفًا ثانيًا (cadet_portal) لإبقائك متصلًا بفضاء الزبائن عند استعماله. لا نستعمل ملفات تتبع إعلانية. ونقيس عدد الزيارات بإحصاءات مجمّعة لا تستعمل ملفات تعريف الارتباط ولا تحدد هويتك."] },
      { title: "مدة الاحتفاظ", text: ["نحتفظ بمراسلات الطلبات التي لم تتحول إلى ملف عمل لمدة لا تتجاوز سنتين، وبملفات العملاء طوال المدة التي تفرضها النصوص الجبائية والجمركية."] },
      { title: "حقوقك", text: ["يحق لك الاطلاع على بياناتك وتصحيحها أو طلب حذفها أو الاعتراض على معالجتها. راسلنا على: " + contact + "."] },
    ],
  },
  fr: {
    title: "Politique de confidentialité",
    description: "Comment SARL CADET (CADET TRANSIT) collecte, utilise et protège vos données personnelles.",
    updated: "Dernière mise à jour : octobre 2026",
    intro: "SARL CADET, exerçant sous le nom CADET TRANSIT, respecte la vie privée des visiteurs et clients de son site et traite les données personnelles conformément à la loi algérienne n° 18-07 relative à la protection des personnes physiques dans le traitement des données à caractère personnel.",
    sections: [
      { title: "Données collectées", text: ["Les informations que vous saisissez vous-même dans les formulaires de consultation ou de contact : nom, entreprise, téléphone, e-mail et description de votre demande.", "Nous ne demandons aucune donnée bancaire via le site et ne collectons pas de données sensibles."] },
      { title: "Comment vos données sont envoyées", text: ["Le site ne stocke aucune donnée sur ses serveurs. À l'envoi du formulaire, votre messagerie ou WhatsApp s'ouvre sur votre appareil avec un message prérempli, et c'est vous qui décidez de l'envoyer."] },
      { title: "Finalités", text: ["Répondre à votre demande et préparer une offre ou une consultation.", "Suivre votre dossier douanier ou logistique si vous devenez client.", "Nous ne vendons pas vos données et ne les partageons que lorsque c'est nécessaire à l'exécution du service (administration des douanes, transporteur) ou sur obligation légale."] },
      { title: "Cookies", text: ["Le site utilise un cookie (NEXT_LOCALE) pour mémoriser la langue choisie et un second (cadet_portal) pour vous garder connecté à l'espace client lorsque vous l'utilisez. Aucun cookie publicitaire ni de traçage. La fréquentation est mesurée par des statistiques agrégées, sans cookie et sans vous identifier."] },
      { title: "Durée de conservation", text: ["Les échanges qui n'aboutissent pas à un dossier sont conservés au maximum deux ans ; les dossiers clients, pendant la durée imposée par les textes fiscaux et douaniers."] },
      { title: "Vos droits", text: ["Vous pouvez accéder à vos données, les rectifier, demander leur effacement ou vous opposer à leur traitement. Écrivez-nous : " + contact + "."] },
    ],
  },
  en: {
    title: "Privacy policy",
    description: "How SARL CADET (CADET TRANSIT) collects, uses and protects your personal data.",
    updated: "Last updated: October 2026",
    intro: "SARL CADET, trading as CADET TRANSIT, respects the privacy of its website visitors and clients and processes personal data in line with Algerian Law No. 18-07 on the protection of individuals in the processing of personal data.",
    sections: [
      { title: "Data we collect", text: ["The information you type yourself into the consultation or contact forms: name, company, phone, email and a description of your request.", "We never ask for banking details through the website and do not collect sensitive data."] },
      { title: "How your data is sent", text: ["The website stores no data on its servers. When you submit a form, your email app or WhatsApp opens on your device with a pre-filled message, and you decide whether to send it."] },
      { title: "Why we use it", text: ["To answer your request and prepare a quote or consultation.", "To follow up your customs or logistics file if you become a client.", "We do not sell your data and only share it when needed to deliver the service (customs administration, carrier) or when required by law."] },
      { title: "Cookies", text: ["The website uses one cookie (NEXT_LOCALE) to remember your language and a second one (cadet_portal) to keep you signed in to the client area when you use it. No advertising or tracking cookies. Visits are measured with aggregated statistics that use no cookies and do not identify you."] },
      { title: "Retention", text: ["Enquiries that do not become a file are kept for at most two years; client files for as long as tax and customs rules require."] },
      { title: "Your rights", text: ["You can access, correct or ask us to delete your data, or object to its processing. Write to us: " + contact + "."] },
    ],
  },
};

export const terms: Localized<LegalDoc> = {
  ar: {
    title: "شروط الاستخدام",
    description: "شروط استخدام موقع CADET TRANSIT وأدواته التفاعلية.",
    updated: "آخر تحديث: أكتوبر 2026",
    intro: "يخضع استعمالك لهذا الموقع، الذي تنشره SARL CADET (CADET TRANSIT)، الكائن مقرها في 12 حي المدينة الجديدة، الدار البيضاء، الجزائر العاصمة، للشروط التالية.",
    sections: [
      { title: "طبيعة المحتوى", text: ["المقالات والأدلة والأدوات التفاعلية (دليل Incoterms®، قائمة الوثائق، المعجم) مقدمة للتوعية العامة. لا تشكل استشارة قانونية أو جمركية خاصة بحالتك، ولا تُلزم الإدارة الجمركية.", "الأنظمة والنسب والإجراءات قابلة للتغيير، لذا تأكد دائمًا من حالتك معنا قبل اتخاذ أي قرار."] },
      { title: "المسؤولية", text: ["نبذل العناية اللازمة لتحديث المحتوى، لكن SARL CADET لا تتحمل مسؤولية أي قرار يُتخذ على أساس معلومات الموقع وحدها دون استشارة مكتوبة."] },
      { title: "الطلبات والعروض", text: ["إرسال نموذج من الموقع لا يُنشئ عقدًا. تبدأ علاقتنا التعاقدية بعد قبول عرض مكتوب أو توقيع وكالة."] },
      { title: "الملكية الفكرية", text: ["النصوص والتصاميم والشعار ملك لـ SARL CADET. يُسمح بالاقتباس مع ذكر المصدر ورابط الصفحة. Incoterms® علامة مسجلة لغرفة التجارة الدولية (ICC)."] },
      { title: "القانون المطبق", text: ["تخضع هذه الشروط للقانون الجزائري، وتختص محاكم الجزائر العاصمة بأي نزاع."] },
      { title: "التواصل", text: [contact] },
    ],
  },
  fr: {
    title: "Conditions d'utilisation",
    description: "Conditions d'utilisation du site CADET TRANSIT et de ses outils interactifs.",
    updated: "Dernière mise à jour : octobre 2026",
    intro: "L'utilisation de ce site, édité par SARL CADET (CADET TRANSIT), dont le siège est situé au 12 Cité Ville Nouvelle, Dar El Beida, Alger, est soumise aux conditions suivantes.",
    sections: [
      { title: "Nature du contenu", text: ["Les articles, guides et outils interactifs (guide Incoterms®, checklist documentaire, glossaire) sont fournis à titre informatif. Ils ne constituent pas un conseil juridique ou douanier adapté à votre cas et n'engagent pas l'administration des douanes.", "Les règles, taux et procédures évoluent : vérifiez toujours votre cas avec nous avant toute décision."] },
      { title: "Responsabilité", text: ["Nous veillons à tenir le contenu à jour, mais SARL CADET ne saurait être tenue responsable d'une décision prise sur la seule base des informations du site sans avis écrit."] },
      { title: "Demandes et offres", text: ["L'envoi d'un formulaire depuis le site ne crée pas de contrat. La relation contractuelle commence à l'acceptation d'une offre écrite ou à la signature d'un mandat."] },
      { title: "Propriété intellectuelle", text: ["Textes, visuels et logo appartiennent à SARL CADET. La citation est autorisée avec mention de la source et lien vers la page. Incoterms® est une marque déposée de la Chambre de commerce internationale (ICC)."] },
      { title: "Droit applicable", text: ["Les présentes conditions sont régies par le droit algérien ; les tribunaux d'Alger sont compétents en cas de litige."] },
      { title: "Contact", text: [contact] },
    ],
  },
  en: {
    title: "Terms of use",
    description: "Terms of use for the CADET TRANSIT website and its interactive tools.",
    updated: "Last updated: October 2026",
    intro: "Your use of this website, published by SARL CADET (CADET TRANSIT), registered at 12 Cité Ville Nouvelle, Dar El Beida, Algiers, is subject to the following terms.",
    sections: [
      { title: "Nature of the content", text: ["Articles, guides and interactive tools (Incoterms® guide, document checklist, glossary) are general information. They are not legal or customs advice for your specific case and do not bind the customs administration.", "Rules, rates and procedures change, so always check your case with us before making a decision."] },
      { title: "Liability", text: ["We take care to keep the content up to date, but SARL CADET is not liable for decisions taken on the website's information alone without written advice."] },
      { title: "Requests and quotes", text: ["Submitting a form on the website does not create a contract. Our contractual relationship starts when a written quote is accepted or a mandate is signed."] },
      { title: "Intellectual property", text: ["Texts, visuals and the logo belong to SARL CADET. Quoting is allowed with credit and a link to the page. Incoterms® is a registered trademark of the International Chamber of Commerce (ICC)."] },
      { title: "Governing law", text: ["These terms are governed by Algerian law, and the courts of Algiers have jurisdiction over any dispute."] },
      { title: "Contact", text: [contact] },
    ],
  },
};
