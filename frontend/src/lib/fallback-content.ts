import type { SiteArticle, SitePage, SiteSettings } from "@/lib/content";
import { approvedFaq, serviceGroups } from "./client-copy.ts";

export const fallbackSettings: SiteSettings = {
  brandName: "Beri’s Keys",
  brandDescriptor: "Conciergerie · Île-de-France",
  footerDescription: "Votre logement, notre attention.",
  footerSlogan: "Plus de revenus. Moins de contraintes.",
  phoneNumber: "+33660206089",
  phoneLabel: "06 60 20 60 89",
  phoneActionLabel: "Appeler",
  bookingLabel: "Réserver un appel",
  consentText: "J’accepte d’être recontacté(e) au sujet de ma demande.",
  footerCtaEyebrow: "Votre projet de location",
  footerCtaTitle: "Un premier échange, sans engagement.",
  footerCtaDescription: "Vous gardez la main sur votre logement.",
  footerCtaButtonLabel: "Réserver un appel gratuit",
  navigation: [
    { label: "Accueil", url: "/" },
    { label: "Services", url: "/services" },
    { label: "Tarifs", url: "/tarifs" },
    { label: "À propos", url: "/a-propos" },
    { label: "Blog", url: "/blog" },
  ],
  footerLinks: [
    { label: "Mentions légales", url: "/mentions-legales" },
    { label: "Confidentialité", url: "/politique-de-confidentialite" },
    { label: "Gestion des cookies", url: "/cookies" },
  ],
  socialLinks: [
    { label: "LinkedIn", url: "https://www.linkedin.com/company/beri-s-keys", icon: "linkedin" },
  ],
  estimatePrivacyText: "Vos informations sont utilisées pour préparer votre estimation et vous recontacter à ce sujet.",
  bookingPrivacyText: "Vos informations sont utilisées pour traiter votre demande de rendez-vous et vous recontacter à ce sujet.",
  copyrightText: "© 2026 Beri’s Keys — Tous droits réservés.",
  primaryColor: "#ffdd27",
};

const services = [
  {
    title: "Création et gestion de votre annonce",
    summary: "Une annonce soignée, publiée sur les principales plateformes et pensée pour mettre votre logement en valeur.",
    detail: "Je prépare votre annonce, organise les informations et les visuels, puis assure le suivi de sa mise en ligne sur les plateformes adaptées.",
    imageUrl: "/images/service-annonce.webp",
  },
  {
    title: "Optimisation des prix",
    summary: "Vos tarifs suivent la demande pour louer au bon prix, au bon moment.",
    detail: "Les tarifs et le calendrier sont ajustés selon la saison, la demande et les particularités de votre logement.",
    imageUrl: "/images/service-prix.webp",
  },
  {
    title: "Communication voyageurs",
    summary: "Du premier message au départ, vos voyageurs ont une interlocutrice disponible.",
    detail: "Les demandes de réservation et les échanges voyageurs sont suivis avec attention, avant, pendant et après le séjour.",
    imageUrl: "/images/service-voyageurs.webp",
  },
  {
    title: "Nettoyage et blanchisserie",
    summary: "Un logement impeccable à chaque arrivée, avec un suivi régulier des prestations.",
    detail: "Des prestataires de confiance assurent le ménage et le linge. Des photos ou vidéos peuvent être réalisées avant et après intervention.",
    imageUrl: "/images/service-menage.webp",
  },
  {
    title: "Maintenance de votre logement",
    summary: "Un suivi de l’état du logement et la coordination des interventions utiles.",
    detail: "En cas de besoin, je coordonne les interventions avec les prestataires appropriés et vous tiens informé(e).",
    imageUrl: "/images/service-maintenance.webp",
  },
  {
    title: "Kits d’accueil pour vos voyageurs",
    summary: "Une attention bienvenue pour rendre l’arrivée de vos voyageurs plus agréable.",
    detail: "Un kit d’accueil peut être prévu selon les modalités définies ensemble pour votre logement.",
    imageUrl: "/images/service-accueil.webp",
  },
  {
    title: "Réassort des consommables",
    summary: "Les produits essentiels sont suivis pour faciliter la préparation des séjours.",
    detail: "Le réassort des consommables est organisé avec vous, selon les besoins et les modalités convenues.",
    imageUrl: "/images/service-consommables.webp",
  },
  {
    title: "Livret d’accueil digital",
    summary: "Un guide pratique avec les informations utiles sur votre logement et ses environs.",
    detail: "Le livret peut réunir les consignes du logement, des informations pratiques et des recommandations locales.",
    imageUrl: "/images/service-livret.webp",
  },
];

const faqItems = [
  {
    question: "Combien coûte la conciergerie ?",
    answer: "Pour la location courte durée, la commission indiquée est de 20 % TTC sur les revenus locatifs, sans frais de mise en place. Les modalités précises sont présentées avant tout engagement.",
  },
  {
    question: "Et en cas d’imprévu avec un voyageur ?",
    answer: "Je reste disponible 7 j/7 pour répondre aux voyageurs, rechercher rapidement une solution et coordonner les interventions nécessaires. Vous êtes tenu(e) informé(e), sans avoir à tout superviser.",
  },
  {
    question: "Comment savoir que le ménage est bien fait ?",
    answer: "La propreté est une priorité. Je travaille avec des prestataires de confiance, selon des consignes précises, et assure un suivi attentif de la qualité. Des photos ou vidéos avant et après intervention peuvent être réalisées.",
  },
  {
    question: "Que se passe-t-il en cas de dégât ?",
    answer: "Je prends en charge le suivi de l’incident : constat des dommages, photos, collecte des justificatifs et démarches auprès de la plateforme de réservation. Les éventuelles indemnisations dépendent des garanties et des conditions applicables.",
  },
  {
    question: "Comment démarre-t-on ensemble ?",
    answer: "Tout commence par un premier échange gratuit et sans engagement. J’étudie ensuite le potentiel de votre logement et vous propose un accompagnement adapté. Vous restez libre de décider si vous souhaitez poursuivre.",
  },
];

const testimonial = {
  __component: "sections.testimonial",
  eyebrow: "Ils en parlent · Avis Google 5/5",
  rating: "5/5",
  quote: "« Morgane propose un service de conciergerie Airbnb très professionnel, elle a toujours été très disponible pour les clients, les séjours se sont passés parfaitement grâce à elle. Je recommande fortement. »",
  author: "Témoignage client · Google",
  buttonLabel: "Lire les avis sur Google",
  buttonUrl: "https://www.google.com/search?q=Beri%27s+Keys+avis",
};

const homepage: SitePage = {
  title: "Accueil",
  slug: "home",
  description: "Conciergerie de location courte durée en Île-de-France.",
  seoTitle: "Conciergerie en Île-de-France",
  seoDescription: "Conciergerie de location courte durée à Paris et en Île-de-France. Un accompagnement humain, transparent et personnalisé.",
  sections: [
    {
      __component: "sections.hero",
      eyebrow: "Conciergerie · Île-de-France",
      title: "Des revenus optimisés,",
      highlight: "sans contraintes.",
      body: "De l’annonce au ménage, de la première réservation au suivi de vos revenus : je m’occupe de votre location courte durée, avec une attention vraiment personnelle.",
      primaryLabel: "Estimer mon logement",
      primaryUrl: "/estimation",
      secondaryLabel: "Appeler le 06 60 20 60 89",
      secondaryUrl: "https://wa.me/33660206089",
      note: "Premier échange gratuit · Sans engagement",
      imageUrl: "/images/living-room.jpg",
      imageAlt: "Salon lumineux d’un appartement parisien",
      badge: "Arrivée autonome · 7 j/7",
      caption: "Votre logement, entre de bonnes mains.",
      cardEyebrow: "Votre projet de location",
      cardTitle: "Estimez le potentiel de votre logement",
      cardBody: "Recevez une première estimation en quelques clics.",
      cardActionLabel: "Obtenir mon estimation",
      cardActionUrl: "/estimation",
    },
    {
      __component: "sections.stats",
      items: [
        { value: "20+", label: "logements suivis personnellement" },
        { value: "5/5", label: "34 avis Google" },
        { value: "10+", label: "ans d’expérience en Île-de-France" },
      ],
    },
    {
      __component: "sections.comparison",
      eyebrow: "Notre approche",
      title: "Un seul interlocuteur. Zéro contrainte pour vous.",
      intro: "Vous gardez la main sur votre logement. Je prends en charge le quotidien, avec une communication claire et un suivi attentif.",
      comparisonTitle: "Ce qui change pour vous",
      beforeTitle: "Avant",
      afterTitle: "Avec Beri’s Keys",
      standardRevenueLabel: "/ mois · location classique",
      shortStayRevenueLabel: "/ mois · courte durée",
      beforeItems: [
        { text: "Messages de voyageurs à toute heure" },
        { text: "Prix fixes, sans stratégie" },
        { text: "Ménage et linge à coordonner" },
        { text: "Imprévus à gérer soi-même" },
      ],
      afterItems: [
        { text: "Réponse aux voyageurs 7 j/7" },
        { text: "Tarifs ajustés selon votre logement" },
        { text: "Prestataires suivis avec exigence" },
        { text: "Une interlocutrice qui s’en occupe" },
      ],
      caseEyebrow: "Exemple indicatif · 3 pièces, 68 m²",
      caseTitle: "Un logement à Vitry-sur-Seine",
      standardRevenue: "1 720 €",
      shortStayRevenue: "2 410 €",
      caseResult: "+40 % de revenus potentiels",
      caseDisclaimer: "Les revenus varient selon le logement, la saison et le marché ; une estimation personnalisée est nécessaire.",
      slogan: "Plus de revenus. Moins de contraintes.",
      bottomNote: "Un accompagnement personnalisé, un interlocuteur dédié et une totale transparence sur votre logement.",
      linkLabel: "Découvrir les services",
      linkUrl: "/services",
    },
    {
      __component: "sections.service-grid",
      eyebrow: "Services",
      title: "Confiez-nous votre bien, on s’occupe du reste.",
      intro: "Un service de conciergerie pensé pour valoriser votre logement et offrir un séjour serein à vos voyageurs.",
      limit: 6,
      buttonLabel: "Découvrir tous les services",
      buttonUrl: "/services",
      cards: services,
    },
    {
      __component: "sections.process",
      eyebrow: "Prêts à collaborer ?",
      title: "Les étapes essentielles avant de confier sereinement vos clés.",
      intro: "Un parcours simple et transparent, à votre rythme.",
      steps: [
        { number: "01", title: "On échange", description: "Un premier échange gratuit pour comprendre votre logement et vos objectifs." },
        { number: "02", title: "On découvre votre bien", description: "Nous faisons le point sur le logement, son potentiel et vos attentes." },
        { number: "03", title: "On prépare tout", description: "Annonce, photos, organisation et mise en place : je coordonne les étapes." },
        { number: "04", title: "Vous profitez", description: "Votre bien est lancé, suivi et optimisé sans charge mentale." },
      ],
      buttonLabel: "Réserver un appel gratuit",
      buttonUrl: "/rendez-vous",
    },
    {
      __component: "sections.about",
      eyebrow: "À propos",
      title: "Votre logement, entre de bonnes mains.",
      body: "Je m’appelle Morgane, Berivan pour mes proches. C’est de là que vient « Beri’s Keys ».\n\nJ’ai créé une conciergerie à taille humaine, où chaque logement reçoit une attention personnelle.",
      imageUrl: "/images/morgane.jpg",
      imageAlt: "Morgane, fondatrice de Beri’s Keys",
      caption: "Morgane · Fondatrice",
      buttonLabel: "Découvrir mon histoire",
      buttonUrl: "/a-propos",
    },
    testimonial,
    {
      __component: "sections.faq",
      eyebrow: "Questions fréquentes",
      title: "Ce que les propriétaires me demandent avant de se lancer.",
      items: faqItems,
    },
    {
      __component: "sections.call-to-action",
      eyebrow: "Votre projet de location",
      title: "Parlons de votre logement. C’est le meilleur point de départ.",
      body: "Un appel gratuit, sans engagement, pour parler de vos objectifs.",
      primaryLabel: "Finaliser mon estimation",
      primaryUrl: "/estimation",
      secondaryLabel: "Appeler le 06 60 20 60 89",
      secondaryUrl: "https://wa.me/33660206089",
    },
  ],
};

export const fallbackPages: Record<string, SitePage> = {
  home: homepage,
  services: {
    title: "Les bons soins, à chaque étape.",
    slug: "services",
    description: "Confiez-nous votre bien : de la préparation de l’annonce à l’accueil des voyageurs, chaque détail compte.",
    seoTitle: "Services de conciergerie",
    seoDescription: "Découvrez les services de conciergerie pour votre location courte durée en Île-de-France.",
    sections: [
      {
        __component: "sections.service-grid",
        eyebrow: "Services",
        title: "Les bons soins, à chaque étape.",
        intro: "Un accompagnement attentif de la mise en ligne à chaque séjour.",
        cards: services,
      },
    ],
  },
  tarifs: {
    title: "Une offre simple et transparente.",
    slug: "tarifs",
    description: "Des tarifs adaptés à votre type de location, sans frais de mise en place ni mauvaise surprise.",
    seoTitle: "Tarifs transparents",
    seoDescription: "Une commission transparente pour la gestion de votre location courte durée en Île-de-France.",
    sections: [
      {
        __component: "sections.pricing",
        eyebrow: "Tarifs",
        title: "Une offre simple et transparente.",
        intro: "Des tarifs adaptés à votre type de location, sans frais de mise en place ni mauvaise surprise.",
        offerEyebrow: "Offre de bienvenue",
        offerTitle: "1 mois de consommables et 1 mois d’internet offerts.",
        offerDescription: "Pour tout nouveau logement confié à Beri’s Keys.",
        plans: [
          {
            name: "Location courte durée",
            price: "Sur devis",
            priceDescription: "Commission sur les revenus locatifs",
            description: "Une prise en charge complète de votre location, de l’annonce au suivi des séjours.",
            highlighted: true,
            features: [
              { text: "Sans frais de mise en place" },
              { text: "Tarifs indiqués avant tout engagement" },
              { text: "Suivi humain et personnalisé" },
            ],
          },
          {
            name: "Location moyenne durée",
            price: "Sur devis",
            priceDescription: "Commission sur les revenus locatifs",
            description: "Une formule adaptée aux locations de moyenne durée, selon les besoins de votre logement.",
            highlighted: false,
            features: [
              { text: "Accompagnement adapté à la durée du séjour" },
              { text: "Modalités précisées lors de l’échange" },
              { text: "Aucun frais caché" },
            ],
          },
        ],
        footnote: "Le montant final et les services inclus sont confirmés dans une proposition personnalisée avant le début de la prestation.",
        buttonLabel: "Discuter de mon projet",
        buttonUrl: "/rendez-vous",
      },
    ],
  },
  "a-propos": {
    title: "Votre logement, entre de bonnes mains.",
    slug: "a-propos",
    description: "Je gère votre location courte durée à Paris et en Île-de-France : des revenus optimisés, zéro contrainte, une seule interlocutrice.",
    seoTitle: "À propos · Morgane, votre interlocutrice dédiée",
    seoDescription: "Découvrez l’histoire et les valeurs de Beri’s Keys, conciergerie à taille humaine en Île-de-France.",
    sections: [
      {
        __component: "sections.about",
        eyebrow: "Mon histoire",
        title: "Pourquoi j’ai créé Beri’s Keys",
        body: "Je m’appelle Morgane, Berivan pour mes proches. C’est de là que vient « Beri’s Keys ».\n\nMa conviction : la location courte durée ne devrait pas être une source de stress pour les propriétaires.\n\nMon objectif : un accompagnement humain, rigoureux et rentable. Votre logement n’est pas un numéro dans un portefeuille : c’est le vôtre, et je le traite comme tel.",
        imageUrl: "/images/morgane.jpg",
        imageAlt: "Morgane, fondatrice de Beri’s Keys",
        caption: "Morgane · Fondatrice",
        buttonLabel: "Parlons de votre logement",
        buttonUrl: "/rendez-vous",
      },
      {
        __component: "sections.values",
        eyebrow: "Ma façon de travailler",
        title: "Des engagements simples, au quotidien.",
        items: [
          { number: "01", title: "Transparence", description: "Une commission claire, sans frais cachés." },
          { number: "02", title: "Réactivité", description: "Une prise en charge attentive des imprévus." },
          { number: "03", title: "Exigence", description: "Un suivi régulier de la qualité des prestations." },
          { number: "04", title: "Proximité", description: "Votre interlocutrice dédiée, c’est moi." },
        ],
      },
      testimonial,
      { __component: "sections.faq", eyebrow: "Questions fréquentes", title: "Ce que les propriétaires me demandent avant de se lancer.", items: faqItems },
    ],
  },
  estimation: {
    title: "Faisons le point sur le potentiel de votre logement.",
    slug: "estimation",
    description: "Quelques informations suffisent pour préparer une première estimation personnalisée. Votre demande ne vous engage à rien.",
    seoTitle: "Estimation gratuite de votre logement",
    seoDescription: "Demandez une première estimation gratuite et sans engagement pour votre logement en Île-de-France.",
    showFooterCta: false,
    sections: [
      { __component: "sections.lead-form", formType: "estimate", eyebrow: "Votre logement · 2 minutes", title: "Finaliser mon estimation" },
    ],
  },
  "rendez-vous": {
    title: "Un échange simple et rapide.",
    slug: "rendez-vous",
    description: "Indiquez vos coordonnées et le créneau qui vous conviendrait. Je vous recontacte pour confirmer le rendez-vous.",
    seoTitle: "Réserver un appel gratuit",
    seoDescription: "Choisissez un créneau pour un premier échange gratuit et sans engagement avec Beri’s Keys.",
    showFooterCta: false,
    sections: [
      { __component: "sections.lead-form", formType: "booking", eyebrow: "Premier échange · 20 minutes", title: "Parlons de votre logement" },
    ],
  },
  "mentions-legales": {
    title: "Mentions légales.",
    slug: "mentions-legales",
    description: "Les informations légales de l’éditeur et de l’hébergeur sont à renseigner par l’exploitant avant la mise en ligne publique.",
    seoTitle: "Mentions légales",
    seoDescription: "Mentions légales du site Beri’s Keys.",
    sections: [
      {
        __component: "sections.rich-text",
        eyebrow: "Informations légales",
        title: "Éditeur et hébergeur",
        content: "Éditeur du site\nNom commercial : Beri’s Keys\nResponsable de publication : à compléter\nForme juridique, adresse, SIREN/SIRET et coordonnées : à compléter\n\nHébergement\nHébergeur du site et coordonnées : à compléter avant mise en production.\n\nNe pas publier ce site avant d’avoir remplacé ces mentions par les informations exactes de l’exploitant et de l’hébergeur.",
      },
    ],
  },
  confidentialite: {
    title: "Vos informations, en toute clarté.",
    slug: "confidentialite",
    description: "Cette page explique l’usage prévu des informations transmises par les formulaires du site.",
    seoTitle: "Politique de confidentialité",
    seoDescription: "Informations sur l’utilisation des données envoyées via les formulaires Beri’s Keys.",
    sections: [
      {
        __component: "sections.rich-text",
        eyebrow: "Confidentialité",
        title: "Comment vos informations sont utilisées",
        content: "Responsable du traitement\nBeri’s Keys est le responsable du traitement des informations transmises depuis ce site. Les coordonnées complètes de l’entité exploitante sont à confirmer avant la mise en production.\n\nInformations recueillies et finalités\nLes formulaires peuvent recueillir votre nom, votre adresse e-mail, votre numéro de téléphone, la ville et certaines caractéristiques du logement, ainsi que le créneau souhaité pour un échange. Ces informations servent uniquement à préparer une estimation ou à répondre à une demande de rendez-vous.\n\nDurée de conservation et accès\nLes demandes sont transmises au système de gestion du site afin qu’elles puissent être traitées. La durée de conservation, les personnes habilitées et les garanties du prestataire d’hébergement doivent être précisées par l’exploitant avant la mise en production.\n\nVos droits\nVous pouvez demander l’accès, la rectification ou l’effacement de vos informations, ou vous opposer à leur traitement. Les coordonnées de contact pour exercer ces droits doivent être ajoutées avant la mise en ligne.\n\nÀ compléter et faire vérifier avant publication : identité juridique, coordonnées de contact, durées de conservation, hébergement et modalités d’exercice des droits.",
      },
    ],
  },
  cookies: {
    title: "Vos choix de navigation.",
    slug: "cookies",
    description: "La version actuelle du site n’intègre pas de mesure d’audience ni de cookies publicitaires.",
    seoTitle: "Gestion des cookies",
    seoDescription: "Informations sur les cookies utilisés par le site Beri’s Keys.",
    sections: [
      {
        __component: "sections.rich-text",
        eyebrow: "Gestion des cookies",
        title: "Cookies et services tiers",
        content: "Cookies nécessaires\nLe site utilise uniquement les mécanismes techniques nécessaires à son fonctionnement. Aucun outil de suivi publicitaire ou de mesure d’audience n’est configuré dans cette version.\n\nÉvolution du site\nSi des services soumis au consentement sont ajoutés, cette page et le mécanisme de recueil des choix devront être adaptés avant leur activation.",
      },
    ],
  },
  blog: {
    title: "Des repères utiles pour votre logement.",
    slug: "blog",
    description: "Des conseils pratiques, nourris par le terrain, pour aborder la location meublée avec plus de sérénité.",
    seoTitle: "Conseils pour les propriétaires",
    seoDescription: "Des repères pratiques pour préparer, gérer et valoriser votre location meublée en Île-de-France.",
    sections: [
      {
        __component: "sections.article-list",
        limit: 12,
        footnote: "Ces repères pratiques sont à adapter à chaque logement et à enrichir avec votre expérience. Ils ne remplacent pas un avis juridique ou fiscal adapté à votre situation.",
      },
    ],
  },
};

const approvedServices = serviceGroups.flatMap((group) => group.services.map(([title, summary, detail, asset]) => ({
  title, summary, detail, group: group.title,
  imageUrl: asset ? `/images/service-${asset}.webp` : "",
})));

fallbackSettings.footerCtaTitle = "Parlons de votre logement. C’est le meilleur point de départ.";
fallbackSettings.footerCtaDescription = "Partagez quelques informations et recevez une première estimation, puis échangeons 20 minutes. Sans engagement.";
fallbackSettings.footerCtaButtonLabel = "PARLONS DE MON LOGEMENT";

for (const page of Object.values(fallbackPages)) {
  for (const section of page.sections) {
    if (section.__component === "sections.faq") section.items = approvedFaq;
    if (section.__component === "sections.service-grid") {
      section.cards = approvedServices;
      section.limit = page.slug === "home" ? 6 : 0;
      section.buttonLabel = "La suite des pépites !";
      section.buttonUrl = "/services#services-en-detail";
    }
    if (section.__component === "sections.hero") {
      section.body = "Beri’s Keys gère votre location courte ou moyenne durée à Paris et en Île-de-France, de l’annonce au ménage, avec un accompagnement personnalisé.";
    }
    if (section.__component === "sections.comparison") {
      section.intro = "De l’annonce au ménage, de la première réservation au reporting mensuel : vous ne gérez plus rien, vous gardez tout le contrôle.";
      section.afterItems = [
        { text: "Réponse en moins de 2 h, 7j/7" },
        { text: "Tarifs optimisés et alignés sur votre objectif (revenus, occupation, saisonnalité)" },
        { text: "Équipe dédiée, contrôle qualité" },
        { text: "Un interlocuteur unique qui s’en occupe" },
      ];
      section.caseEyebrow = "Cas client · Exemple concret";
      section.caseTitle = "3 pièces, 68 m² · Vitry-sur-Seine";
      section.caseResult = "Environ +40 % de revenus dans cet exemple";
      section.caseQuote = "Des revenus plus élevés, sans aucune charge mentale.";
      section.caseAuthor = "Hubert Joula · Propriétaire d’un 3 pièces · Vitry-sur-Seine";
    }
    if (section.__component === "sections.process") section.title = "Prêts à collaborer ?";
    if (page.slug === "home" && section.__component === "sections.testimonial") {
      section.quote = "« Je recommande les yeux fermés la gestion d’un de mes appartements à Morgane, qui est très professionnelle, à l’écoute et surtout très disponible. Elle a tous les atouts que l’on recherche dans le domaine de la conciergerie. »";
      section.author = "Dhelya Khan · Avis Google";
    }
  }
}

export const fallbackArticles: SiteArticle[] = [
  {
    slug: "preparer-son-logement",
    category: "Préparer son logement",
    title: "Location courte durée : préparer son logement avant le premier séjour",
    excerpt: "Une checklist simple pour préparer l’arrivée des premiers voyageurs et mieux organiser la gestion du logement.",
    readTime: "5 min de lecture",
    author: "Morgane · Beri’s Keys",
    content: "Commencer par le parcours d’arrivée\nVérifiez que les consignes d’accès sont faciles à suivre, que les clés ou le dispositif d’accès fonctionnent et que les voyageurs savent qui contacter en cas de difficulté. Testez le parcours comme si vous découvriez le logement pour la première fois.\n\nPréparer les essentiels\nFaites le tour des équipements utiles, du linge et des consommables que vous souhaitez mettre à disposition. Notez leur emplacement et les consignes d’utilisation pour éviter les échanges répétitifs.\n\nPrévoir une routine entre les séjours\nDéfinissez une liste de contrôle pour le ménage, le linge, les déchets et le réassort. Des consignes claires et un suivi après chaque intervention aident à maintenir un niveau de préparation régulier.\n\nSoigner l’annonce et les informations\nPrésentez fidèlement le logement, ses équipements et ses particularités. Des photos récentes et des informations exactes aident les voyageurs à choisir en connaissance de cause.",
  },
  {
    slug: "livret-daccueil",
    category: "Expérience voyageurs",
    title: "Livret d’accueil : les informations qui facilitent un séjour",
    excerpt: "Un guide pratique permet aux voyageurs de retrouver les informations essentielles sans chercher dans leurs messages.",
    readTime: "4 min de lecture",
    author: "Morgane · Beri’s Keys",
    content: "Les informations d’arrivée\nIndiquez les étapes d’accès, les horaires convenus et les premières choses à savoir en entrant dans le logement. Évitez de publier des codes d’accès permanents dans un livret partagé : transmettez les informations sensibles par un canal adapté et au bon moment.\n\nLe fonctionnement du logement\nRassemblez les consignes utiles pour les appareils, le chauffage, le tri des déchets et le départ. Préférez des explications courtes, vérifiées et faciles à consulter sur téléphone.\n\nLes contacts utiles\nPrécisez le moyen de joindre votre interlocuteur pendant le séjour et les démarches à suivre en cas de problème. N’ajoutez que des numéros que vous êtes autorisé à partager.\n\nLes bonnes adresses\nQuelques recommandations locales choisies et vérifiées peuvent aider les voyageurs à prendre leurs repères. Pensez à revoir régulièrement les horaires et les informations avant publication.",
  },
  {
    slug: "organiser-le-menage",
    category: "Gestion locative",
    title: "Entre deux séjours : organiser un suivi ménage fiable",
    excerpt: "Des consignes partagées et une vérification régulière facilitent la préparation du logement entre deux réservations.",
    readTime: "6 min de lecture",
    author: "Morgane · Beri’s Keys",
    content: "Créer une liste adaptée au logement\nNotez les tâches qui comptent vraiment pour votre bien : linge, cuisine, salle de bain, sols, poubelles et réassort. Une liste courte, précise et propre à chaque logement est plus simple à utiliser.\n\nPrévoir les stocks et les accès\nDéterminez où se trouvent les produits, le linge de rechange et les consommables. Organisez les accès de façon sûre, et communiquez les informations nécessaires uniquement aux personnes concernées.\n\nGarder une trace des interventions\nUn suivi daté des passages et des éventuels incidents aide à repérer les sujets récurrents. Des photos peuvent documenter l’état du logement avant ou après une intervention, dans le respect de la vie privée.\n\nPrévoir une marge pour les imprévus\nUn départ tardif, un équipement à remplacer ou un besoin de nettoyage supplémentaire peut modifier le planning. Un canal de communication clair aide à signaler rapidement les changements.",
  },
];
