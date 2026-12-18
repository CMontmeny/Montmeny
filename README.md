# cmontmeny.com, Astro + TinaCMS

Site de Charles Montmeny, Astro + TinaCMS pour l'édition visuelle
sur place : on clique sur un texte dans l'aperçu, le champ s'ouvre,
la page se met à jour pendant qu'on tape. Édition en ligne à
cmontmeny.com/admin, connexion TinaCloud. Ancien site Eleventy
conservé localement dans `../cmontmeny-com-cms/`.

## Architecture

- Astro 6, sortie statique, adaptateur `@astrojs/cloudflare`.
  La seule route dynamique est `/tina-island/[name]`, qui re-rend la
  section éditée pendant l'édition visuelle. `wrangler.jsonc` active
  `nodejs_compat`, requis par cette route (AsyncLocalStorage).
- TinaCMS via `@tinacms/astro` (pas de React dans les pages).
  Collections dans `tina/config.ts` : Pages, Projets, Blog, champs
  en français. Contenu Markdown dans `src/content/`.
- Îles éditables : `src/lib/islands.ts` (registre), `src/lib/data.ts`
  (chargeurs), `src/components/islands/*.astro` (rendu + tinaField).
- Même `style.css` vieux HTML (dans `public/`), même en-tête,
  navigation et pied de page, mêmes URLs : `/index.html`,
  `/parcours.html`, `/notes.html`, `/blog.html`,
  `/projets/<slug>.html` (build `format: 'file'`).
- Liste des projets de l'accueil et liens précédent/suivant générés
  depuis la collection Projets, triés par le champ Ordre.

## Commandes

```sh
npm install
npm run dev          # Tina + Astro, admin sur http://localhost:4321/admin/
npm run build:local  # build complet sans TinaCloud (vérification locale)
npm run build        # build de production, exige TinaCloud (voir plus bas)
```

Vérifié le 2026-12-18 : `build:local` passe, les 9 pages sortent aux
mêmes chemins que le site Eleventy, texte visible identique page par
page. Dev local : accueil, page projet et `/admin/index.html`
répondent 200, l'île Tina est présente dans l'accueil.

## Ce qu'il reste pour mettre en ligne

1. Charles crée un projet gratuit sur app.tina.io (TinaCloud),
   branché sur le dépôt GitHub CMontmeny/Montmeny, branche main.
2. Mettre `PUBLIC_TINA_CLIENT_ID` et `TINA_TOKEN` en variables
   d'environnement Cloudflare (jamais dans le dépôt, voir
   `.env.example`).
3. Pousser ce dossier dans le dépôt (remplace l'Eleventy), puis
   changer le build Cloudflare Pages : commande `npm run build`,
   sortie `dist/client`, et vérifier que la fonction serveur
   (`dist/server`, route /tina-island) est bien déployée. Avec
   l'adaptateur Cloudflare, le déploiement ressemble plus à Workers
   qu'à du Pages statique pur : à valider sur un déploiement de
   prévisualisation avant de basculer le domaine.
4. Tester l'édition visuelle en production sur cmontmeny.com/admin
   (connexion TinaCloud), créer un billet de blog test, vérifier le
   commit et le redéploiement.
5. Sveltia et Pages CMS : ils éditent l'ancien contenu Eleventy
   (`src/*.md` à la racine du dépôt actuel). Après la bascule, le
   contenu vit dans `src/content/`, leurs configurations ne pointent
   plus au bon endroit. À retirer ou à repointer ; Tina devient
   l'éditeur principal, garder les deux crée deux sources de vérité.

## Risques et écarts connus

- TinaCloud devient un tiers dans la boucle d'édition (compte,
  limites du plan gratuit, disponibilité). Le site public reste
  statique et gratuit chez Cloudflare.
- Le corps des pages est du Markdown propre : les anciennes classes
  de sections de l'accueil (intro, en-ce-moment, axes) et les
  `span.quand` du parcours ont sauté. Texte identique, mise en forme
  très légèrement différente (titres et listes par défaut du thème).
- Un nouveau projet créé dans Tina apparaît sur l'accueil (champ
  Ordre), mais sa page n'a les liens précédent/suivant qu'après un
  rebuild, comme maintenant.
- `npm install` est lourd (environ 1 300 paquets, React pour
  l'admin Tina seulement) et le premier dev est lent à démarrer.
