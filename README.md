# Beri’s Keys

Site en français construit avec Next.js, Tailwind CSS et Strapi. Les pages,
articles, réglages globaux, formulaires et demandes de contact sont gérés par
Strapi. Les contenus de départ restent disponibles localement si Strapi n’est
pas configuré.

Le frontend se trouve dans `frontend/` et le projet Strapi dans `backend/`.

## Installation et premier lancement

Utilisez Node.js 22.6 ou une version plus récente.

1. Installez les dépendances du frontend et du CMS :

   ```sh
   cd frontend
   npm install
   npm --prefix ../backend install
   ```

2. Copiez `env.example` vers `.env.local`.
3. Lancez Strapi :

   ```sh
   npm run dev:cms
   ```

4. Ouvrez [http://localhost:1337/admin](http://localhost:1337/admin) et créez
   le premier compte administrateur. Dans **Settings → API Tokens**, créez un
   jeton personnalisé avec les permissions nécessaires :

   - lecture de `page`, `article` et `site-setting` ;
   - création de `page` et `article`, et modification de `site-setting` pour
     l’import initial ;
   - création de `lead` pour recevoir les demandes envoyées par les formulaires.

   Placez ce jeton dans `STRAPI_API_TOKEN` de `.env.local`.
5. Chargez les réglages, pages et trois articles de départ :

   ```sh
   npm run seed:cms
   ```

   La commande ne crée que les contenus manquants et ne remplace jamais les
   modifications déjà faites dans Strapi.
6. Dans un autre terminal, démarrez Next.js :

   ```sh
   npm run dev
   ```

Le site est disponible sur [http://localhost:3000](http://localhost:3000).
Les contenus publics sont revalidés selon `STRAPI_REVALIDATE_SECONDS`
(60 secondes par défaut).
Fournissez les variables Strapi au moment du build et au runtime afin que les
pages pré-rendues puissent charger leur contenu CMS.

## Gérer le site

- Dans **Pages du site**, modifiez les pages existantes, leur référencement et
  les sections du constructeur de page. Les pages créées avec un slug ont
  automatiquement une route publique correspondante.
- Dans **Articles de blog**, créez et publiez des articles avec leur contenu,
  catégorie, image et métadonnées SEO. Seuls les articles publiés apparaissent
  dans le blog.
- Dans **Réglages du site**, modifiez l’identité, la navigation, les liens de
  pied de page, les réseaux sociaux, les coordonnées, la couleur principale,
  les appels à l’action et les textes d’information des formulaires.
- Les demandes d’estimation et de rendez-vous arrivent dans **Demandes de
  contact**.

Les routes publiques utilisent le contenu de secours si Strapi ou le jeton
serveur n’est pas disponible. Les formulaires, eux, affichent une erreur si
Strapi ne peut pas enregistrer une demande : ils ne simulent pas de succès.

## Exploitation sur le VPS

Les unités systemd et la configuration Nginx de production sont conservées dans
`deploy/`. Les services `beri-keys-next` et `beri-keys-strapi` sont activés au
démarrage ; Next.js écoute sur `127.0.0.1:3100` et Strapi sur
`127.0.0.1:1337`. Nginx sert le site et l’admin en HTTPS, redirige HTTP vers
HTTPS et relaie le défi ACME. Le contrôle quotidien du certificat est assuré
par `beri-keys-renew-certificate.timer`.

Les variables de production et le jeton CMS sont stockés hors du projet dans
`/etc/beri-keys/`. Ne copiez pas ces fichiers dans le dépôt. Le frontend utilise
le préfixe proxy `/cms` pour ses appels serveur à Strapi ; l’API Strapi reste
également disponible sous `/api`, sauf `/api/leads` qui est traité par Next.js.
Pour contrôler les services :

```sh
systemctl status beri-keys-next beri-keys-strapi
```

## Configuration locale du CMS

Copiez backend/.env.example vers backend/.env et générez des valeurs secrètes
aléatoires pour APP_KEYS, ADMIN_JWT_SECRET, API_TOKEN_SALT,
TRANSFER_TOKEN_SALT, ENCRYPTION_KEY et JWT_SECRET. APP_KEYS accepte plusieurs
valeurs séparées par des virgules. Par exemple, cette commande affiche une
nouvelle valeur aléatoire à utiliser pour un secret :

```sh
node -e "console.log(require('node:crypto').randomBytes(32).toString('base64'))"
```

Lancez Strapi avec npm run develop dans backend/, puis ouvrez
http://localhost:1337/admin pour créer votre administrateur. Les comptes et
mots de passe locaux ne sont pas distribués dans le dépôt.

Dans frontend/.env.local, renseignez STRAPI_API_URL et STRAPI_API_TOKEN.
LOCAL_ADMIN_URL=http://localhost:1337/admin permet de rediriger le chemin
/admin du frontend vers l’administration locale. Laissez cette variable vide
sur l’hébergement public si cette redirection n’est pas souhaitée.

Le jeton d’import a besoin de lire et créer les pages et articles, ainsi que
de lire et modifier les réglages du site. Après npm run seed:cms, utilisez
un jeton limité à la lecture des contenus et à la création des demandes.
L’import crée et publie uniquement les entrées manquantes. Pour mettre à jour
le site, modifiez une entrée dans Content Manager, puis publiez-la.

Les rapports CLIENT-REVISIONS.md et SEO-AUDIT.md indiquent les approbations
client restantes et les conditions des mesures. Les captures et rapports
bruts sont conservés dans qa/.

## Vérifications avant publication

- Compléter les mentions légales et les informations de contact de la politique
  de confidentialité.
- Remplacer les liens génériques des réseaux sociaux par les profils officiels.
- Confirmer les tarifs, les chiffres et les textes d’avis avant publication.
- Utiliser un jeton API à permissions minimales et protéger les variables
  d’environnement.
- Faire vérifier les informations juridiques par l’exploitant.

Les photos du site sont extraites des maquettes fournies.
