// Publication of this guide was approved on 2026-12-14.
module.exports = () => {
  const published = true;
  // Fixed dates from the actual guide publication, not the build clock.
  return { published, enabled: published || process.env.LP_PREVIEW === "1", publishedOn: "2026-12-14", lastModified: "2026-12-14" };
};
