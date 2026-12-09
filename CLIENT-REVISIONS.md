# Révisions client

- [x] Sources PDF, FAQ et captures WhatsApp pertinentes examinées
- [x] DM Sans et DM Serif Display chargées et hébergées par Next.js
- [x] Navigation active soulignée en jaune, dialogue mobile plein écran, fermeture Escape et retour du focus
- [x] Pied de page arrondi, année dynamique et liens légaux
- [x] Estimation intégrée au hero et accessible sur /estimation
- [x] Plusieurs logements, standing, retrait individuel et conservation des valeurs entre étapes
- [x] Coordonnées, validation partagée client/serveur et confirmation après succès API
- [x] Libellé Finaliser mon estimation et notice exacte de la capture WhatsApp
- [x] Enregistrement des logements dans le champ JSON Strapi et conservation des anciens champs
- [x] Limite de taille, contrôle d’origine, piège anti-spam, limitation et déduplication temporaire
- [x] Comparaison Vitry, barres proportionnelles et témoignage Hubert Joula de la dernière capture
- [x] Bandeau Plus de revenus. Moins de contraintes.
- [x] Avis accueil remplacé par le texte de V1 OUSSAMA
- [x] Six services en aperçu et neuf services en trois groupes dans le HTML
- [x] Descriptions reprises des pages 13–15 du PDF desktop
- [x] Parcours photographique en quatre étapes
- [x] À propos avec portrait, histoire et quatre valeurs
- [x] Retrait de la date de fondation et maintien de Sans engagement
- [x] FAQ officielle, hors phrase de commission soumise à approbation
- [x] CTA final photographique sans QR code, téléphone et estimation
- [x] Métadonnées, canonical, sitemap, robots et JSON-LD
- [x] Route de confidentialité et redirection permanente de /confidentialite
- [x] Mentions légales utilisant les informations publiques vérifiées
- [x] Barre mobile avec espace réservé et safe-area
- [x] Build frontend, build Strapi et lint exécutés
- [x] Captures desktop 1440 px et mobile 390 px dans qa/

## Points à approuver avant publication

| Sujet | État et action attendue |
| --- | --- |
| Commission | PDF à 20 % HT et 15 % HT, FAQ à 20 % TTC. Aucun prix de production vérifié disponible localement. Affichage provisoire « Sur devis », puis configuration APPROVED_SHORT_COMMISSION et APPROVED_MEDIUM_COMMISSION après accord écrit. |
| Calcul de la commission | Exclusion des frais de ménage payés par les voyageurs à confirmer dans le contrat avant affichage définitif. |
| Offre de bienvenue | Un mois de consommables et Internet affichés conformément aux références. Faire préciser les conditions d’éligibilité. |
| Statistiques | Chiffres présents dans les sources de repli conservés mais affichage désactivé par défaut. Valider chaque chiffre avant PUBLISH_VERIFIED_STATS=true. |
| Photo de Morgane | Portrait existant conservé. Remplacement approuvé à fournir. |
| Logo | Aucun logo HD distinct retrouvé. Identité typographique existante conservée temporairement. Favicon et partage avec logo officiel restent à finaliser après réception. |
| Réservation | Aucun URL Google Calendar officiel trouvé. /rendez-vous propose appel et estimation. Renseigner BOOKING_CALENDAR_URL après vérification de l’agenda et du type de rendez-vous, en Europe/Paris. |
| Google Business Profile | URL directe officielle à fournir dans GOOGLE_REVIEWS_URL. Le lien générique de recherche a été retiré. |
| Réseaux sociaux | LinkedIn retrouvé publiquement. Profil Instagram officiel encore à fournir. |
| Données légales | Direction de publication, identité complète de l’hébergeur et coordonnées requises à confirmer dans PUBLICATION_DIRECTOR et LEGAL_HOST_DETAILS. |
| Conservation | Durée, accès effectifs, prestataires et transferts à confirmer. Renseigner LEAD_RETENTION_DESCRIPTION et faire valider la politique. |
| Audio | Fichier OGG retrouvé. Aucun outil de transcription locale opérationnel utilisé. Instructions vocales non vérifiées. |
| Analytics | Aucun compte ni tracker configuré. Aucun événement envoyé. Une future intégration devra recueillir le consentement et exclure toutes les données personnelles des événements. |
| Cookies | Aucun traceur facultatif configuré. Page /cookies accessible depuis le footer. Aucun consentement facultatif à gérer actuellement. Ajouter une interface de préférences avant toute activation de traceurs facultatifs. |

## Architecture et sécurité

Next.js 16.4.6, React 19.3, Tailwind 4 et Strapi existants conservés. Le dossier fourni ne contient pas de métadonnées Git. Les dépendances ont été installées avec npm ci.

Le backend accepte désormais firstName, lastName et properties. Les demandes utilisent le jeton Strapi côté serveur uniquement. Aucun revenu estimé ni disponibilité d’agenda n’est calculé artificiellement.

La déduplication et les compteurs sont conservés en mémoire pour dix minutes dans chaque processus Next.js. Ils protègent les doubles clics et requêtes concurrentes sur ce processus. Ils ne fournissent pas une garantie durable entre redémarrages, plusieurs instances ou un timeout survenant après une écriture distante. Une installation distribuée doit utiliser un stockage partagé et une clé unique persistante.

La confiance dans X-Real-IP suppose le proxy Nginx fourni, qui remplace cet en-tête. Les anciennes soumissions restent acceptées pour compatibilité. Les APIs d’administration Strapi doivent conserver leurs permissions privées. L’enregistrement réel sur l’instance du client nécessite son jeton et sa base de données.

## Fichiers concernés

- frontend/src/components/estimate-form.tsx, navigation.tsx et json-ld.tsx ajoutés
- frontend/src/components/site.tsx, content-sections.tsx, cms-page.tsx et page-layout.tsx modifiés
- frontend/src/components/lead-form.tsx remplacé par le nouveau parcours
- frontend/src/lib/estimate.ts, business.ts, client-copy.ts et seo.ts ajoutés
- frontend/src/lib/fallback-content.ts modifié
- frontend/src/app/layout.tsx, globals.css et api/leads/route.ts modifiés
- frontend/src/app/blog/[slug]/page.tsx, rendez-vous/page.tsx et confidentialite/page.tsx modifiés
- frontend/src/app/mentions-legales/page.tsx modifié
- frontend/src/app/politique-de-confidentialite/page.tsx, not-found.tsx, robots.ts et sitemap.ts ajoutés
- frontend/src/proxy.ts ajouté pour les réponses 404
- frontend/next.config.ts, env.example et .env.example mis à jour
- backend/src/api/lead/content-types/lead/schema.json étendu
- frontend/public/images/approach-entry.webp, contact-interior.webp et process-1.webp à process-4.webp extraits des références
- frontend/scripts/verify-revision.mjs ajouté pour la validation
- qa/ contient les captures et les résultats Lighthouse
- CLIENT-REVISIONS.md et SEO-AUDIT.md documentent la livraison

## Mise en service

1. Sauvegarder la base Strapi et configurer les champs de contact, l’agenda et les informations commerciales approuvées.
2. Copier frontend/.env.example vers frontend/.env.local et renseigner le jeton Strapi avec permissions minimales. Utiliser SITE_NOINDEX=true sur les environnements de recette.
3. Déployer le backend et son nouveau schéma avant le frontend. Reconstruire les deux projets avec npm run build dans leurs dossiers.
4. Fournir les mêmes variables au build et au runtime. Les pages pré-rendues incluent les réglages disponibles au build.
5. Tester une demande contrôlée sur le Strapi client et vérifier sa réception avant ouverture au public.
6. Confirmer HTTPS, sauvegardes, accès administrateur et règles de proxy sur l’hébergement.

Le déploiement public reste soumis aux approbations et intégrations indiquées ci-dessus.

## Connexion Strapi locale

Le Strapi local est connecté au frontend via un jeton serveur stocké dans frontend/.env.local. Dix pages, trois articles et les réglages globaux ont été importés et publiés sans remplacer de contenu existant. Les autorisations temporaires d’import ont ensuite été retirées. Le jeton utilisé par le site permet seulement de lire les contenus et créer des demandes.

Une modification temporaire publiée dans Strapi a été observée sur le site sans rebuild, puis la valeur initiale a été restaurée. Le cache local se revalide en une seconde. Modifier puis publier les entrées dans Content Manager. Les réglages globaux se trouvent dans le type unique Réglages du site.

Les contenus de FAQ, de services, de comparaison et de témoignage sont désormais rendus à partir des champs CMS. Les formulaires, règles de validation, styles et paramètres techniques restent des composants de l’application. Les informations légales spécifiques et l’intégration Calendar utilisent encore la configuration serveur décrite plus haut.

## Validation effectuée

Build Next.js et build Strapi réussis, ainsi que le lint ESLint. Chromium, Firefox et WebKit ont chacun validé les dix largeurs demandées sur dix pages publiques, soit 300 combinaisons page/largeur. Chaque moteur a aussi validé le menu mobile, Escape, l’accordéon FAQ, plusieurs logements, les contrôles de saisie, le retour à l’étape précédente, l’échec de transmission puis le succès.

Les tests API vérifient les champs invalides, le piège anti-spam, la déduplication de requêtes simultanées et un refus par le système distant. Le système distant est un serveur local de test qui enregistre et refuse des demandes de façon contrôlée. Le stockage sur l’instance Strapi du client reste à vérifier après fourniture des accès.

Les métadonnées canonical, le H1 unique, le JSON-LD, sitemap.xml, robots.txt, le statut 404 et la redirection de confidentialité sont contrôlés. Aucune exception JavaScript pageerror n’a été remontée pendant les parcours réussis. Les outils de mesure ont audité les quatre pages principales. Les captures sont dans qa/.

Les vérifications ne couvrent pas une réservation Google réelle, les profils sociaux manquants, les emails de notification, une revue de toutes les erreurs console réseau ou les conditions de production. Aucun email de confirmation n’est annoncé à l’utilisateur.
