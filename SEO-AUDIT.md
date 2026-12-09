# Audit SEO et performance

## Configuration livrée

Les pages marketing et descriptions de services sont rendues en HTML par Next.js. Les interactions restent dans les composants de formulaire et de navigation.

Titres et descriptions spécifiques, canonical absolus, Open Graph et cartes Twitter sont ajoutés. Le domaine beri.lynel.space provient de deploy/beri.lynel.space.conf. SITE_URL permet de fournir le domaine final approuvé.

Le document utilise lang=fr. Sitemap XML et robots.txt sont disponibles. Les routes API, CMS et administration sont exclues de l’exploration. Les pages légales sont noindex. SITE_NOINDEX permet de désactiver l’indexation de la recette. /confidentialite redirige définitivement vers /politique-de-confidentialite.

Les données JSON-LD décrivent Organization, WebSite, WebPage, Service et BreadcrumbList selon la page. Les articles existants comportent BlogPosting et des liens de services, estimation et articles associés. Les dates sont affichées quand présentes dans le CMS. Les articles de repli sans date ne reçoivent aucune date inventée.

Les avis ne sont pas balisés avec AggregateRating. Les données structurées sont analysées avec JSON.parse dans les tests. La validation externe Rich Results et Search Console reste à effectuer avec le domaine et l’accès approuvés.

## Optimisations

- DM Sans et DM Serif Display chargées avec next/font et font-display swap.
- Images locales du hero et des nouvelles sections traitées par Next Image, avec tailles déclarées.
- Hero prioritaire et images secondaires chargées à la demande.
- Nouvelles photographies WebP dérivées des références, sans génération de portrait.
- Contraste des boutons jaunes corrigé avec texte sombre, focus visible et réduction des mouvements.
- Menu modal natif avec gestion du focus, Escape et blocage du défilement arrière.
- En-têtes nosniff, DENY et Referrer-Policy.
- Aucun widget tiers ni tracker publicitaire chargé.

## Mesure locale

Lighthouse 13.7.0, Chromium headless, profil mobile simulé, build de production local sur Windows, contenu de repli sans connexion au CMS client. Une exécution constitue une mesure de laboratoire ponctuelle.

| Mesure | Résultat |
| --- | --- |
| Performance accueil | 96/100 |
| Accessibilité accueil | 100/100 |
| Bonnes pratiques accueil | 100/100 |
| SEO accueil | 100/100 |
| LCP accueil | 2,6 s |
| CLS accueil | 0 |
| Total Blocking Time accueil | 130 ms |

| Page | Performance | Accessibilité | Bonnes pratiques | SEO | LCP | CLS | TBT |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Services | 100 | 100 | 100 | 100 | 0,8 s | 0 | 80 ms |
| Tarifs | 100 | 100 | 100 | 100 | 0,8 s | 0 | 70 ms |
| À propos | 99 | 100 | 100 | 100 | 1,2 s | 0 | 110 ms |

Ces trois rapports ont été exécutés sur le serveur local redémarré avec le dernier build. Les rapports JSON correspondants sont dans qa/. Les captures ont été régénérées après la correction du retour entre les étapes du formulaire.

La dernière correction CSS des cartes de valeurs et des coins du footer a été reconstruite et revérifiée sur Chromium. Les scores Lighthouse précèdent cette dernière correction visuelle.

Le LCP dépasse légèrement la cible 2,5 s. L’INP terrain n’a pas été mesuré. Le TBT est une mesure de laboratoire distincte. Ces résultats ne prédisent pas les conditions réseau réelles ni les classements Google. Rapport brut dans qa/lighthouse-accueil.json.

## Vérifications et limites

Le build frontend et le build Strapi ont réussi. Le lint passe. Les captures initiales sont enregistrées dans qa/ en 390 et 1440 px. Les résultats définitifs des parcours navigateur sont détaillés dans CLIENT-REVISIONS.md.

Le logo officiel HD, le favicon de marque et le visuel social officiel sont en attente. Une photographie existante est utilisée pour le partage. Certaines images CMS distantes conservent leur stratégie antérieure et devront être évaluées avec l’instance réelle.

Les routes dynamiques CMS nécessitent une vérification légère du slug pour émettre un vrai statut 404 avant le streaming. En cas d’indisponibilité CMS, le moteur de rendu conserve son comportement de repli et les erreurs tardives peuvent produire une réponse streamée noindex.

## Actions après approbation

- Confirmer le domaine de production et les communes réellement desservies.
- Fournir le lien Google Business Profile et vérifier les chiffres avant de les afficher.
- Renseigner GOOGLE_SITE_VERIFICATION, puis effectuer la validation depuis le compte Search Console.
- Soumettre le sitemap et contrôler l’indexation après publication.
- Mesurer les pages principales avec le CMS et l’hébergement réels.
- Recueillir les Core Web Vitals terrain et réévaluer le LCP.
- Ajouter les dates de publication et de mise à jour effectives aux articles quand disponibles.
- Confirmer le statut fiscal des commissions avant publication.

## Sources externes consultées

- https://www.linkedin.com/company/beri-s-keys
- https://annuaire-entreprises.data.gouv.fr/entreprise/928570829
- https://www.societe.com/societe/beri-s-keys-928570829.html
- https://les-conciergeries.com/regions/ile-de-france/75-paris/paris75001/beris-keys
- https://www.cnil.fr/fr/rgpd-en-pratique-communiquer-en-ligne

La fiche publique de l’annuaire d’avis rapporte un nombre différent des 34 avis de la maquette. Les statistiques restent donc à confirmer directement sur le profil Google officiel.
