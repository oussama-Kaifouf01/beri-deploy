# Vérification des révisions

Ce dossier contient les captures et rapports produits pendant la révision.
Les noms décrivent la page, la largeur ou le comportement vérifié.

- accueil, services, tarifs et a-propos correspondent aux captures générales.
- spacing correspond à la vérification des espacements sur plusieurs pages.
- custom-select, pill-nav, card-hover et scroll-reveal illustrent les interactions.
- lighthouse contient les mesures de laboratoire décrites dans SEO-AUDIT.md.

Les captures montrent les étapes successives du travail. Les rapports
Lighthouse précèdent certains ajustements visuels ultérieurs et ne remplacent
pas une mesure de la version déployée.

Le script frontend/scripts/verify-revision.mjs lance Next.js sur le port 3191
et un serveur local contrôlé pour tester les soumissions. Il n’envoie aucune
demande au Strapi de production. Les navigateurs Playwright doivent être
installés. PLAYWRIGHT_MODULE peut désigner le chemin absolu de index.mjs du
package Playwright s’il n’est pas résolu depuis le projet.

Depuis frontend, après npm run build :

```sh
node scripts/verify-revision.mjs chromium firefox webkit
```
