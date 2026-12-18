# cmontmeny.com

Site personnel de Charles Montmeny. Le contenu est en Markdown,
construit avec Eleventy, hébergé sur Cloudflare Pages, et éditable
en visuel avec Pages CMS.

## Modifier le site (Pages CMS)

1. Va sur https://app.pagescms.org et connecte-toi avec GitHub.
2. La première fois, installe l'application Pages CMS sur le dépôt
   « Montmeny » quand GitHub le demande.
3. Choisis le dépôt Montmeny, branche `main`.
4. Dans la barre latérale : Accueil, Parcours, Notes, et la
   collection Projets. Clique une page, modifie le texte dans
   l'éditeur visuel, puis sauvegarde.
5. Chaque sauvegarde fait un commit sur GitHub. Cloudflare Pages
   reconstruit et publie le site tout seul, en une minute environ.

Le champ « Titre de l'onglet » est le titre affiché dans l'onglet
du navigateur. Le champ « Contenu de la page » est le corps de la
page. L'en-tête, la navigation et le pied de page sont communs à
toutes les pages et ne s'éditent pas dans Pages CMS.

Attention : certaines parties des pages (les blocs de l'accueil,
la fiche d'un projet, les liens précédent/suivant) gardent un peu
de HTML pour conserver la mise en forme. Modifie le texte, mais
évite d'effacer ces balises. Pour un nouveau projet, il faudra
aussi l'ajouter à la liste de l'accueil et ajuster les liens
précédent/suivant, à la main ou en le demandant à Millie.

Les images téléversées dans Pages CMS vont dans `src/images/` et
sont servies sous `/images/`.

## Comment le build marche

- `src/` : les pages en Markdown (`index.md`, `parcours.md`,
  `notes.md`, `projets/*.md`), avec un frontmatter qui fixe le
  titre, l'adresse de sortie (`permalink`) et le lien de
  navigation actif.
- `src/_includes/layout.njk` : le gabarit commun, en-tête,
  navigation et pied de page.
- `src/style.css` : le thème vieux HTML (fond blanc, Times, liens
  bleus soulignés, violets une fois visités), copié tel quel.
- `eleventy.config.js` : entrée `src/`, sortie `_site/`.
- `.pages.yml` : ce que Pages CMS peut éditer.

En local :

```sh
npm install
npm run build   # génère _site/
npm start       # serveur local de prévisualisation
```

Les adresses restent les mêmes qu'avant : `index.html`,
`parcours.html`, `notes.html`, `projets/<nom>.html`.

## Réglages Cloudflare Pages

Projet Pages branché sur le dépôt GitHub « Montmeny », branche
`main`, avec :

- Commande de build : `npm run build`
- Dossier de sortie : `_site`
- Répertoire racine : laisser vide (racine du dépôt)

Coût visé : 0 $ d'hébergement, seuls les domaines restent.
