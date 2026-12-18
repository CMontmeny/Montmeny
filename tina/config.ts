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
          { name: "body", label: "Contenu de la page", type: "rich-text", isBody: true },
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
