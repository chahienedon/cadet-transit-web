import type { Localized } from "@/lib/page";

export const portal: Localized<{
  metaTitle: string;
  metaDescription: string;
  title: string;
  subtitle: string;
  login: {
    intro: string;
    email: string;
    submit: string;
    loading: string;
    sentTitle: string;
    sent: string;
    error: string;
    expired: string;
    demoNotice: string;
    demoButton: string;
  };
  dashboard: {
    signedInAs: string;
    demoBadge: string;
    logout: string;
    files: string;
    documents: string;
    invoices: string;
    noDocuments: string;
    noInvoices: string;
    open: string;
    emptyTitle: string;
    empty: string;
    error: string;
  };
  email: { subject: string; greeting: string; body: string; button: string; footer: string };
}> = {
  ar: {
    metaTitle: "فضاء الزبائن",
    metaDescription: "تابع ملفاتك ووثائقك وفواتيرك لدى CADET TRANSIT في مكان واحد.",
    title: "فضاء الزبائن",
    subtitle: "كل ملفاتك ووثائقك وفواتيرك في مكان واحد، بدون كلمة سر.",
    login: {
      intro: "أدخل البريد الإلكتروني المسجل لدينا، وسنرسل إليك رابط دخول صالحًا لمدة 15 دقيقة.",
      email: "البريد الإلكتروني",
      submit: "أرسل رابط الدخول",
      loading: "جارٍ الإرسال...",
      sentTitle: "تفقد بريدك الإلكتروني",
      sent: "إذا كان هذا البريد مسجلًا لدينا، فستجد فيه رابط الدخول خلال لحظات. تفقد أيضًا مجلد الرسائل غير المرغوب فيها.",
      error: "تعذر إرسال الرابط الآن. حاول مرة أخرى بعد قليل أو اتصل بنا.",
      expired: "انتهت صلاحية رابط الدخول. اطلب رابطًا جديدًا.",
      demoNotice: "فضاء الزبائن قيد التفعيل. يمكنك الآن تصفح نسخة تجريبية ببيانات وهمية.",
      demoButton: "تصفح النسخة التجريبية",
    },
    dashboard: {
      signedInAs: "متصل باسم",
      demoBadge: "نسخة تجريبية ببيانات وهمية",
      logout: "تسجيل الخروج",
      files: "ملفاتك",
      documents: "الوثائق",
      invoices: "الفواتير",
      noDocuments: "لا توجد وثائق في هذا الملف بعد.",
      noInvoices: "لا توجد فواتير في هذا الملف بعد.",
      open: "فتح",
      emptyTitle: "لا توجد ملفات بعد",
      empty: "لم نجد أي ملف مرتبط بهذا البريد. اتصل بنا إذا كنت تتوقع ظهور ملف هنا.",
      error: "تعذر تحميل ملفاتك الآن. حاول مرة أخرى بعد قليل.",
    },
    email: {
      subject: "رابط الدخول إلى فضاء الزبائن - CADET TRANSIT",
      greeting: "مرحبًا،",
      body: "اضغط على الزر أدناه للدخول إلى فضاء الزبائن. الرابط صالح لمدة 15 دقيقة.",
      button: "الدخول إلى فضاء الزبائن",
      footer: "إذا لم تطلب هذا الرابط، فتجاهل هذه الرسالة.",
    },
  },
  fr: {
    metaTitle: "Espace client",
    metaDescription: "Suivez vos dossiers, documents et factures CADET TRANSIT au même endroit.",
    title: "Espace client",
    subtitle: "Tous vos dossiers, documents et factures au même endroit, sans mot de passe.",
    login: {
      intro: "Saisissez l'e-mail enregistré chez nous : nous vous enverrons un lien de connexion valable 15 minutes.",
      email: "Adresse e-mail",
      submit: "Recevoir le lien de connexion",
      loading: "Envoi en cours...",
      sentTitle: "Consultez votre boîte e-mail",
      sent: "Si cette adresse est enregistrée chez nous, vous y trouverez le lien dans quelques instants. Vérifiez aussi vos courriers indésirables.",
      error: "Le lien n'a pas pu être envoyé. Réessayez dans un instant ou contactez-nous.",
      expired: "Ce lien de connexion a expiré. Demandez-en un nouveau.",
      demoNotice: "L'espace client est en cours d'activation. Vous pouvez parcourir une version de démonstration avec des données fictives.",
      demoButton: "Voir la démonstration",
    },
    dashboard: {
      signedInAs: "Connecté en tant que",
      demoBadge: "Démonstration, données fictives",
      logout: "Se déconnecter",
      files: "Vos dossiers",
      documents: "Documents",
      invoices: "Factures",
      noDocuments: "Aucun document dans ce dossier pour le moment.",
      noInvoices: "Aucune facture dans ce dossier pour le moment.",
      open: "Ouvrir",
      emptyTitle: "Aucun dossier pour le moment",
      empty: "Aucun dossier n'est lié à cette adresse. Contactez-nous si vous attendiez un dossier ici.",
      error: "Vos dossiers n'ont pas pu être chargés. Réessayez dans un instant.",
    },
    email: {
      subject: "Votre lien de connexion à l'espace client - CADET TRANSIT",
      greeting: "Bonjour,",
      body: "Cliquez sur le bouton ci-dessous pour accéder à votre espace client. Ce lien est valable 15 minutes.",
      button: "Accéder à l'espace client",
      footer: "Si vous n'avez pas demandé ce lien, ignorez ce message.",
    },
  },
  en: {
    metaTitle: "Client area",
    metaDescription: "Follow your CADET TRANSIT files, documents and invoices in one place.",
    title: "Client area",
    subtitle: "All your files, documents and invoices in one place, with no password.",
    login: {
      intro: "Enter the email address we have on file and we will send you a sign-in link valid for 15 minutes.",
      email: "Email address",
      submit: "Send me the sign-in link",
      loading: "Sending...",
      sentTitle: "Check your email",
      sent: "If this address is registered with us, the link will arrive in a few moments. Please check your spam folder too.",
      error: "We could not send the link. Please try again shortly or contact us.",
      expired: "This sign-in link has expired. Please request a new one.",
      demoNotice: "The client area is being activated. You can browse a demo with sample data.",
      demoButton: "View the demo",
    },
    dashboard: {
      signedInAs: "Signed in as",
      demoBadge: "Demo with sample data",
      logout: "Sign out",
      files: "Your files",
      documents: "Documents",
      invoices: "Invoices",
      noDocuments: "No documents in this file yet.",
      noInvoices: "No invoices in this file yet.",
      open: "Open",
      emptyTitle: "No files yet",
      empty: "We found no file linked to this address. Contact us if you expected to see one here.",
      error: "We could not load your files. Please try again shortly.",
    },
    email: {
      subject: "Your client area sign-in link - CADET TRANSIT",
      greeting: "Hello,",
      body: "Click the button below to open your client area. This link is valid for 15 minutes.",
      button: "Open the client area",
      footer: "If you did not request this link, you can ignore this message.",
    },
  },
};
