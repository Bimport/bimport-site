// Keep sitemap and shared pages in Eleventy. Render vehicle pages in a separate process.
module.exports = function(config) {
  config.ignores.add('src/vehicle-lp.njk');
  return require('../.eleventy.js')(config);
};
