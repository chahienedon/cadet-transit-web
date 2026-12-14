import type { Dictionary } from "./en";

const fr: Dictionary = {
  meta: {
    title: "CADET TRANSIT | Transit, dédouanement et conseil juridique en commerce international en Algérie",
    description:
      "Plus de 30 ans d'expérience en transport international, dédouanement via ALCES et conseil juridique en commerce international, à Dar El Beida, Alger.",
  },
  topbar: {
    hours: "Dim–Jeu 08h00–16h30",
    location: "Dar El Beida, Alger",
  },
  nav: {
    home: "Accueil",
    about: "À propos",
    services: "Services",
    tools: "Outils",
    blog: "Blog",
    contact: "Contact",
    offer: "Notre offre",
    offerNew: "Nouveau",
    cta: "Demander un conseil",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    language: "Langue",
    servicesMenu: [
      { label: "Dédouanement", href: "/services/customs-clearance" },
      { label: "Conseil juridique", href: "/services/trade-legal-consulting" },
      { label: "Transport & logistique", href: "/services/freight-logistics" },
    ],
    toolsMenu: [
      { label: "Simulateur de coût", href: "/trade-tools/cost-calculator" },
      { label: "Suivi des expéditions", href: "/trade-tools/shipment-tracking" },
      { label: "Guide Incoterms® 2020", href: "/trade-tools/incoterms" },
      { label: "Checklist documents douaniers", href: "/trade-tools/customs-checklist" },
      { label: "Glossaire du commerce", href: "/trade-tools/glossary" },
      { label: "Demande de consultation", href: "/trade-tools/consultation-request" },
      { label: "Espace client", href: "/portal" },
    ],
  },
  hero: {
    badge: "Plus de 30 ans dans les ports et frontières d'Algérie",
    titleStart: "Votre marchandise traverse les frontières.",
    titleHighlight: "Nous sécurisons chaque étape.",
    subtitle:
      "Votre partenaire intégré pour le transport international, le dédouanement et le conseil juridique en commerce international. Nous simplifions les formalités, vous évitons les pénalités et livrons vos marchandises dans les délais.",
    ctaPrimary: "Demander un devis",
    ctaSecondary: "Consultation gratuite",
    stats: [
      { value: "30+", label: "ans d'expérience" },
      { value: "ALCES", label: "déclaration en douane électronique" },
      { value: "4", label: "accords commerciaux exploités" },
    ],
    card: {
      title: "Expédition en cours",
      ref: "Réf. CT-2048 · FCL 40'",
      from: "Shanghai",
      to: "Alger",
      incoterm: "FOB Shanghai, Incoterms® 2020",
      steps: ["Réservé", "À bord", "Douane (ALCES)", "Livré"],
      status: "Pré-dédouanement en cours",
    },
  },
  services: {
    eyebrow: "Nos services",
    title: "Des services intégrés à chaque étape du parcours de vos marchandises",
    subtitle:
      "De la signature avec votre fournisseur jusqu'à l'arrivée dans votre entrepôt, nous couvrons la logistique, la douane et le juridique avec une seule équipe et un seul interlocuteur.",
    learnMore: "En savoir plus",
    items: [
      {
        key: "customs",
        title: "Dédouanement",
        description: "Commissionnaires agréés pour l'import, l'export et le transit via le système ALCES des Douanes algériennes.",
        points: ["Classement tarifaire & valeur en douane", "Certificats d'origine (EUR.1, GZALE)", "Transit & admission temporaire"],
        href: "/services/customs-clearance",
      },
      {
        key: "legal",
        title: "Conseil juridique",
        description: "Contrats, Incoterms® 2020 et modes de paiement qui répartissent correctement les risques avant l'expédition.",
        points: ["Contrats de vente (CVIM)", "Crédits documentaires (RUU 600)", "Litiges & arbitrage"],
        href: "/services/trade-legal-consulting",
      },
      {
        key: "sea",
        title: "Fret maritime",
        description: "FCL et LCL depuis et vers les principaux ports algériens, y compris conteneurs frigorifiques et conventionnel.",
        points: ["FCL / LCL", "Conteneurs reefer", "Connaissement (B/L)"],
        href: "/services/freight-logistics#sea",
      },
      {
        key: "air",
        title: "Fret aérien",
        description: "Transport rapide et sécurisé pour les envois urgents et de grande valeur, en express ou en groupage.",
        points: ["Express & groupage", "Lettre de transport aérien (LTA)", "Marchandises de valeur"],
        href: "/services/freight-logistics#air",
      },
      {
        key: "road",
        title: "Transport routier",
        description: "Transport international par camion vers la Tunisie et au-delà, avec dédouanement aux postes frontaliers.",
        points: ["Complet / groupage", "Lettre de voiture CMR", "Dédouanement frontalier"],
        href: "/services/freight-logistics#road",
      },
      {
        key: "warehouse",
        title: "Entreposage & distribution",
        description: "Stockage sous douane et classique, groupage, tri et livraison du dernier kilomètre en Algérie.",
        points: ["Entrepôt sous douane", "Groupage & tri", "Livraison dernier kilomètre"],
        href: "/services/freight-logistics#warehouse",
      },
    ],
    cta: {
      title: "Vous ne savez pas quel service choisir ?",
      text: "Décrivez votre expédition ou votre contrat en deux minutes, nous vous proposerons la solution adaptée.",
      button: "Demander un conseil",
    },
  },
  trust: {
    label: "Nous travaillons avec",
    items: ["ALCES · Douanes algériennes", "Accord d'association UE–Algérie · EUR.1", "GZALE", "Algérie–Jordanie", "Algérie–Tunisie", "Incoterms® 2020"],
  },
  about: {
    eyebrow: "Qui sommes-nous",
    title: "Trente ans à transformer la complexité du commerce en étapes claires",
    visionTitle: "Notre vision",
    vision:
      "Être la porte d'entrée la plus fiable du commerce international en Algérie, où l'exécution logistique rigoureuse rencontre l'expertise douanière et juridique, pour que chaque opérateur, petit ou grand, importe et exporte en toute confiance et en totale conformité.",
    missionTitle: "Notre mission",
    mission:
      "Transformer des procédures douanières et des contrats internationaux complexes en étapes claires et rapides, grâce à une équipe spécialisée, un suivi moderne et le strict respect des réglementations locales et internationales.",
    badge: "ans d'expérience",
    cta: "Découvrir CADET TRANSIT",
  },
  why: {
    eyebrow: "Pourquoi CADET TRANSIT",
    title: "Pourquoi les opérateurs nous choisissent",
    items: [
      { key: "one", title: "Trois métiers, un seul partenaire", text: "Transport, dédouanement et conseil juridique dans un seul dossier, avec un seul interlocuteur." },
      { key: "compliance", title: "Une conformité qui évite les pénalités", text: "Nous vérifions le classement tarifaire et les documents avant l'arrivée, pas après le blocage." },
      { key: "cost", title: "Coût de revient transparent", text: "Des devis détaillés incluant droits et taxes prévisionnels, sans frais cachés." },
      { key: "speed", title: "Mainlevée plus rapide", text: "Des relations solides avec les ports, les postes frontaliers et le système ALCES réduisent les délais." },
      { key: "contracts", title: "Des contrats solides", text: "Contrats de vente et choix de la bonne règle Incoterms® pour répartir correctement les risques." },
      { key: "tracking", title: "Suivi en temps réel", text: "Mises à jour par e-mail et WhatsApp, et un chargé de compte dédié qui répond." },
    ],
  },
  process: {
    eyebrow: "Notre méthode",
    title: "Quatre étapes de la demande à la livraison",
    steps: [
      { title: "Décrivez votre expédition", text: "Marchandise, origine, destination et Incoterm." },
      { title: "Nous analysons et chiffrons", text: "Classement tarifaire préliminaire, documents requis et devis tout compris." },
      { title: "Nous expédions et dédouanons", text: "Réservation, déclaration en douane sur ALCES et coordination avec les services de contrôle." },
      { title: "Nous livrons et archivons", text: "Livraison finale et archivage complet des documents pour tout contrôle a posteriori." },
    ],
  },
  tools: {
    eyebrow: "Outils gratuits",
    title: "Des outils gratuits pour les opérateurs avisés",
    subtitle: "Visualisez qui supporte chaque coût et risque selon la règle Incoterms®, et vérifiez vos documents douaniers avant d'expédier.",
    incoterms: {
      title: "Guide Incoterms® 2020",
      text: "Choisissez une règle et voyez immédiatement la répartition des coûts, risques, assurance et formalités entre vendeur et acheteur.",
      anyMode: "Tous modes de transport",
      seaOnly: "Maritime et fluvial",
      cta: "Ouvrir le guide",
    },
    checklist: {
      title: "Checklist des documents douaniers",
      text: "Choisissez import ou export et obtenez la liste des documents commerciaux, de transport et douaniers requis.",
      items: ["Facture commerciale", "Liste de colisage", "Connaissement / LTA / CMR", "Certificat d'origine (EUR.1)", "Déclaration en douane (ALCES)"],
      cta: "Vérifier mes documents",
    },
    quick: [
      { href: "/trade-tools/cost-calculator", title: "Simulateur de coût d’importation", text: "Droits, TVA et coût de revient en dinars, en quelques secondes." },
      { href: "/trade-tools/shipment-tracking", title: "Suivi des expéditions", text: "Suivez votre dossier des documents à la livraison." },
    ],
  },
  finalCta: {
    title: "Une expédition en route ou un contrat sur le point d'être signé ?",
    text: "Parlez dès aujourd'hui à un expert douanier et juridique et recevez une évaluation préliminaire gratuite sous 24 heures ouvrées.",
    primary: "Réserver ma consultation",
    whatsapp: "Écrire sur WhatsApp",
    call: "Nous appeler",
  },
  footer: {
    about:
      "Depuis plus de 30 ans, la SARL CADET accompagne importateurs et exportateurs en transit international, dédouanement et conseil juridique en commerce international.",
    quickLinks: "Liens rapides",
    services: "Services",
    contact: "Nous contacter",
    hours: "Horaires",
    hoursRows: [
      { days: "Dimanche – Jeudi", time: "08h00 – 16h30" },
      { days: "Vendredi – Samedi", time: "Fermé" },
    ],
    address: "12 Cité Ville Nouvelle, Dar El Beida, Alger, Algérie",
    whatsapp: "Écrire sur WhatsApp",
    rights: "Tous droits réservés.",
    privacy: "Politique de confidentialité",
    terms: "Conditions d'utilisation",
  },
};

export default fr;
