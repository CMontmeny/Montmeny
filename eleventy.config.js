// Configuration Eleventy pour cmontmeny.com.
// Entrée : src/ (pages Markdown éditables dans Pages CMS)
// Sortie : _site/ (ce que Cloudflare Pages sert)
export default function (eleventyConfig) {
  // Fichiers copiés tels quels dans _site/
  eleventyConfig.addPassthroughCopy("src/style.css");
  eleventyConfig.addPassthroughCopy("src/images");
  eleventyConfig.addPassthroughCopy("src/admin");
  eleventyConfig.addFilter("dateFr", (d) =>
    new Date(d).toLocaleDateString("fr-CA", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })
  );

  return {
    dir: {
      input: "src",
      includes: "_includes",
      output: "_site",
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
