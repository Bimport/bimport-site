// Publication of this guide was approved on 2026-12-14.
module.exports = () => {
  const published = true;
  return { published, enabled: published || process.env.LP_PREVIEW === "1" };
};
