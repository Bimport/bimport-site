module.exports = {
  eleventyExcludeFromCollections: true,
  eleventyComputed: {
    permalink: data => data.importSellingGuide.enabled
      ? "guides/okayama-import-car-selling/index.html" : false,
  },
};
