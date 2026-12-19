"use strict";
// Opt-in only. Describes the existing page/navigation, never a current car offer.
module.exports = function vehiclePageSchema(vehicle, site) {
  if (vehicle.seo?.pageSchema !== true) return undefined;
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(vehicle.slug)) throw new Error("Invalid vehicle schema slug");
  const origin = new URL(site.siteUrl);
  if (origin.protocol !== "https:" || origin.username || origin.password || origin.search || origin.hash || origin.pathname !== "/") {
    throw new Error("Vehicle schema requires the public HTTPS origin");
  }
  const home = origin.origin + "/", url = home + vehicle.slug + "/";
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", "@id": url + "#webpage", url,
        name: vehicle.seo.title, description: vehicle.seo.description, inLanguage: "ja",
        isPartOf: { "@type": "WebSite", "@id": home + "#website", name: "Bimport", url: home },
        publisher: { "@type": "Organization", name: "Bimport", url: home },
        breadcrumb: { "@id": url + "#breadcrumb" } },
      { "@type": "BreadcrumbList", "@id": url + "#breadcrumb", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Bimport", item: home },
        { "@type": "ListItem", position: 2, name: "車種から探す", item: home + "cars/" },
        { "@type": "ListItem", position: 3, name: vehicle.maker + " " + vehicle.model, item: url }
      ] }
    ]
  };
  return JSON.stringify(data).replace(/</g, "\\u003c");
};
