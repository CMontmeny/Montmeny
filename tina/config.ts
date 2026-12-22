import { defineConfig } from "tinacms";

const branch =
  process.env.GITHUB_BRANCH ||
  process.env.CF_PAGES_BRANCH ||
  process.env.WORKERS_CI_BRANCH ||
  "main";

export default defineConfig({
  branch,
  clientId: process.env.PUBLIC_TINA_CLIENT_ID,
  token: process.env.TINA_TOKEN,
  build: { outputFolder: "admin", publicFolder: "public" },
  media: { tina: { mediaRoot: "images", publicFolder: "public" } },
  schema: {
    collections: [
      {
        name: "page",
        label: "Pages",
        path: "src/content/pages",
        format: "md",
        ui: {
          router: ({ document }) =>
            document._sys.filename === "accueil" ? "/" : `/${document._sys.filename}`,
        },
        fields: [
          { name: "title", label: "Titre de l'onglet", type: "string", isTitle: true, required: true },
          { name: "nom_menu", label: "Nom dans le menu (nouvelles pages)", type: "string" },
          { name: "dans_menu", label: "Afficher dans le menu du haut", type: "boolean" },
          { name: "ordre_menu", label: "Ordre dans le menu", type: "number" },
          {
            name: "blocs",
            label: "Blocs de la page (style Squarespace, remplace le texte si rempli)",
            type: "object",
            list: true,
            ui: {
              itemProps: (item: any) => ({
                label: item?.texte || item?.titre || item?._template || "Bloc",
              }),
            },
            templates: [
              {
                name: "titre",
                label: "Titre",
                fields: [
                  { name: "texte", label: "Texte du titre", type: "string", required: true },
                  {
                    name: "niveau",
                    label: "Grosseur",
                    type: "string",
                    options: [
                      { value: "h1", label: "Très gros" },
                      { value: "h2", label: "Gros" },
                      { value: "h3", label: "Moyen" },
                    ],
                  },
                ],
              },
              {
                name: "texte",
                label: "Texte",
                fields: [
                  { name: "contenu", label: "Texte", type: "rich-text" },
                ],
              },
              {
                name: "image",
                label: "Image",
                fields: [
                  { name: "image", label: "Image", type: "image" },
                  { name: "legende", label: "Légende", type: "string" },
                  {
                    name: "largeur",
                    label: "Largeur",
                    type: "string",
                    options: [
                      { value: "pleine", label: "Pleine largeur" },
                      { value: "moyenne", label: "Moyenne" },
                      { value: "petite", label: "Petite" },
                    ],
                  },
                ],
              },
              {
                name: "bouton",
                label: "Bouton / lien",
                fields: [
                  { name: "texte", label: "Texte du bouton", type: "string", required: true },
                  { name: "lien", label: "Lien (adresse complète ou page.html)", type: "string", required: true },
                ],
              },
              {
                name: "projets",
                label: "Liste des projets (automatique)",
                fields: [
                  { name: "titre", label: "Titre de la section", type: "string" },
                ],
              },
              {
                name: "separateur",
                label: "Séparateur (ligne)",
                fields: [
                  { name: "note", label: "Note interne, non affichée", type: "string" },
                ],
              },
            ],
          },
          { name: "body", label: "Contenu de la page (texte simple, si pas de blocs)", type: "rich-text", isBody: true },
        ],
      },
      {
        name: "projet",
        label: "Projets",
        path: "src/content/projets",
        format: "md",
        ui: { router: ({ document }) => `/projets/${document._sys.filename}` },
        fields: [
          { name: "title", label: "Titre de l'onglet", type: "string", isTitle: true, required: true },
          { name: "nom", label: "Nom du projet", type: "string", required: true },
          { name: "lieu_annee", label: "Lieu et année", type: "string" },
          { name: "desc", label: "Description courte (accueil)", type: "string", ui: { component: "textarea" } },
          { name: "ordre", label: "Ordre sur l'accueil", type: "number" },
          { name: "body", label: "Texte du projet", type: "rich-text", isBody: true },
        ],
      },
      {
        name: "theme",
        label: "Thème",
        path: "src/content/theme",
        format: "json",
        ui: {
          global: true,
          allowedActions: { create: false, delete: false },
        },
        fields: [
          { name: "title", label: "Nom", type: "string", isTitle: true, required: true },
          {
            name: "preset",
            label: "Thème prédéfini (le fun, un seul choix)",
            type: "string",
            options: [
              { value: "personnalise", label: "Personnalisé, mes couleurs ci-dessous" },
              { value: "vieux-html", label: "Vieux HTML, blanc, Times, liens bleus" },
              { value: "foret", label: "Forêt, vert pâle et Georgia" },
              { value: "nuit-etoilee", label: "Nuit étoilée, fond bleu nuit" },
              { value: "papier-journal", label: "Papier journal, crème et lignes" },
              { value: "terminal", label: "Terminal, noir et vert, Courier" },
              { value: "bonbon", label: "Bonbon, rose et Verdana" },
              { value: "automne", label: "Automne, orange brûlé" },
              { value: "lac", label: "Lac, bleu pâle et Arial" },
            ],
          },
          {
            name: "motif_fond",
            label: "Motif de fond (si personnalisé)",
            type: "string",
            options: [
              { value: "aucun", label: "Aucun" },
              { value: "pois", label: "Pois" },
              { value: "grille", label: "Grille" },
              { value: "lignes", label: "Lignes de cahier" },
            ],
          },
          {
            name: "coins",
            label: "Coins des boutons et images",
            type: "string",
            options: [
              { value: "carres", label: "Carrés, vieux HTML" },
              { value: "arrondis", label: "Arrondis" },
            ],
          },
          { name: "couleur_titre", label: "Couleur des titres (si personnalisé)", type: "string", ui: { component: "color" } },
          { name: "fond", label: "Couleur de fond", type: "string", ui: { component: "color" } },
          { name: "texte", label: "Couleur du texte", type: "string", ui: { component: "color" } },
          { name: "liens", label: "Couleur des liens", type: "string", ui: { component: "color" } },
          { name: "liens_visites", label: "Couleur des liens visités", type: "string", ui: { component: "color" } },
          {
            name: "police",
            label: "Police du texte",
            type: "string",
            options: [
              { value: "times", label: "Times (vieux HTML)" },
              { value: "georgia", label: "Georgia" },
              { value: "arial", label: "Arial" },
              { value: "verdana", label: "Verdana" },
              { value: "courier", label: "Courier (machine à écrire)" },
              { value: "systeme", label: "Police du système" },
            ],
          },
          { name: "taille_texte", label: "Taille du texte (px)", type: "number" },
          {
            name: "interligne",
            label: "Interligne",
            type: "string",
            options: [
              { value: "1.3", label: "Serré (1,3)" },
              { value: "1.45", label: "Normal (1,45)" },
              { value: "1.6", label: "Aéré (1,6)" },
              { value: "1.8", label: "Très aéré (1,8)" },
            ],
          },
          { name: "taille_titre_site", label: "Taille du nom du site (px)", type: "number" },
          { name: "largeur_max", label: "Largeur max du texte (px, 0 = pleine largeur)", type: "number" },
          { name: "liens_soulignes", label: "Liens soulignés", type: "boolean" },
        ],
      },
      {
        name: "blog",
        label: "Blog",
        path: "src/content/blog",
        format: "md",
        ui: { router: ({ document }) => `/blog/${document._sys.filename}` },
        fields: [
          { name: "title", label: "Titre de l'onglet", type: "string", isTitle: true, required: true },
          { name: "nom", label: "Titre du billet", type: "string", required: true },
          { name: "date", label: "Date", type: "datetime", ui: { dateFormat: "YYYY-MM-DD" } },
          { name: "desc", label: "Résumé court (liste du blog)", type: "string", ui: { component: "textarea" } },
          { name: "body", label: "Contenu du billet", type: "rich-text", isBody: true },
        ],
      },
    ],
  },
});
