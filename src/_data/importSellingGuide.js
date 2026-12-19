// Publication of this guide was approved on 2026-12-14.
module.exports = () => {
  const published = true;
  const lastModified = "2026-12-19";
  // Fixed dates from the actual guide publication, not the build clock.
  return { published, enabled: published || process.env.LP_PREVIEW === "1", publishedOn: "2026-12-14", lastModified, lastModifiedLabel: lastModified.split("-").map(Number).map((v, i) => v + ["年", "月", "日"][i]).join("") };
};
