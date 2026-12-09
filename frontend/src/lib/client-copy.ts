import { pricing } from "./business.ts";

export const serviceGroups = [
  { title: "Gestion locative", services: [
    ["Création et gestion de votre annonce", "Une annonce rédigée pour convertir, publiée sur les principales plateformes.", "Annonce optimisée pour le classement Airbnb et Booking.", "annonce"],
    ["Optimisation des prix", "Vos tarifs suivent la demande pour louer au bon prix, au bon moment.", "Calendrier optimisé toute l’année.", "prix"],
    ["Communication voyageurs", "Du premier message au départ, nous répondons à vos voyageurs.", "Chaque demande de réservation est minutieusement examinée avant d’être validée.", "voyageurs"],
  ] },
  { title: "Accompagnement personnalisé", services: [
    ["Un interlocuteur dédié et disponible", "Un contact direct, réactif et toujours à votre écoute pour répondre à vos questions et vous accompagner au quotidien.", "Un suivi humain, personnalisé et sans intermédiaire !", ""],
    ["Réassort des consommables", "Nous nous occupons également du réassort des consommables, en assurant la disponibilité de produits de qualité pour offrir à vos voyageurs une expérience sans fausse note.", "Sans frais de déplacement pour les réassorts.", "consommables"],
    ["Livret d’accueil digital personnalisé", "Ce guide complet comprend des informations pratiques sur le logement, des recommandations locales et des consignes essentielles.", "Livret d’accueil et un livret de bienvenue !", "livret"],
  ] },
  { title: "Entretien et accueil", services: [
    ["Nettoyage & blanchisserie", "Un logement impeccable à chaque arrivée.", "Passage régulier pour assurer la qualité des prestations, avec photos et vidéos avant et après chaque intervention.", "menage"],
    ["Maintenance de votre logement", "Nous assurons le bon état de votre logement : réparations, remplacements ou maintenance. En cas d’urgence, nous faisons intervenir nos prestataires de confiance dans les meilleurs délais.", "Sans frais de déplacement pour les remplacements.", "maintenance"],
    ["Kits d’accueil pour vos voyageurs", "Offrez à vos voyageurs une expérience mémorable dès leur arrivée avec notre kit d’accueil, incluant thé, café et articles de toilette, pour un confort optimal.", "Panier d’accueil offert dès 5 nuits.", "accueil"],
  ] },
];

export const approvedFaq = [
  {
    question: "Combien coûte la conciergerie ?",
    answer: pricing.short
      ? `Chez Beri’s Keys, la commission est de ${pricing.short} sur les revenus locatifs en courte durée, sans frais de mise en place ni mauvaise surprise. Une tarification transparente, détaillée sur la page Tarifs.`
      : "La gestion en courte durée est facturée à la commission sur les revenus locatifs, sans frais de mise en place ni mauvaise surprise. Les modalités vous sont présentées avant tout engagement.",
  },
  {
    question: "Et en cas d’imprévu avec un voyageur ?",
    answer: "Un imprévu peut toujours arriver, mais vous n’avez pas à vous en préoccuper. Je reste disponible 7 j/7 pour répondre aux voyageurs, trouver rapidement une solution et coordonner les interventions nécessaires. Vous êtes tenu informé, sans avoir à tout superviser.",
  },
  {
    question: "Comment savoir que le ménage est bien fait ?",
    answer: "La propreté est une priorité absolue. Je travaille avec des prestataires de confiance, selon des consignes précises, et assure un suivi attentif de la qualité des prestations. Les évaluations des voyageurs sont également surveillées pour maintenir un niveau d’exigence élevé.",
  },
  {
    question: "Que se passe-t-il en cas de dégât ?",
    answer: "Je prends en charge le suivi de l’incident : constat des dommages, photos, collecte des justificatifs et démarches auprès de la plateforme de réservation. Vous n’êtes pas seul face au problème. Les éventuelles indemnisations dépendent des garanties et des conditions applicables.",
  },
  {
    question: "Comment démarre-t-on ensemble ?",
    answer: "Tout commence par un premier échange, gratuit et sans engagement, pour comprendre votre projet. J’étudie ensuite le potentiel de votre logement et vous propose un accompagnement adapté. Si vous décidez de me faire confiance, je coordonne les préparatifs jusqu’à la mise en ligne de votre annonce.",
  },
];
