module.exports = function (eleventyConfig) {
  eleventyConfig.addCollection("writingsNewest", (collectionApi) => {
    return collectionApi
      .getFilteredByGlob("src/writings/*.md")
      .filter((item) => !item.data.draft)
      .sort((a, b) => new Date(b.data.facebookDate || b.date) - new Date(a.data.facebookDate || a.date));
  });

  eleventyConfig.addFilter("dateDisplay", (date) => {
    if (!date) return "Date not supplied";
    const value = date instanceof Date ? date : new Date(date);
    if (Number.isNaN(value.getTime())) return "Date not supplied";
    return new Intl.DateTimeFormat("en", { year: "numeric", month: "long", day: "numeric" }).format(value);
  });

  eleventyConfig.addFilter("wordExcerpt", (value, maxWords = 40) => {
    const plain = String(value || "").replace(/<[^>]*>/g, " ").replace(/[#*_`>]/g, " ").replace(/\s+/g, " ").trim();
    const words = plain.split(" ").filter(Boolean);
    if (words.length <= maxWords) return plain;
    return words.slice(0, maxWords).join(" ").replace(/[.,;:!?]?$/, "") + "…";
  });

  eleventyConfig.addFilter("dateISO", (date) => {
    if (!date) return "";
    const value = date instanceof Date ? date : new Date(date);
    if (Number.isNaN(value.getTime())) return "";
    return value.toISOString().slice(0, 10);
  });

  eleventyConfig.addFilter("paginationLabel", (pageNumber) => Number(pageNumber) + 1);

  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({ "src/robots.txt": "robots.txt" });
  eleventyConfig.addPassthroughCopy({ "src/sitemap.xml": "sitemap.xml" });

  return {
    dir: {
      input: "src",
      includes: "_includes",
      data: "_data",
      output: "_site"
    },
    templateFormats: ["njk", "md", "html", "svg"],
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk"
  };
};
