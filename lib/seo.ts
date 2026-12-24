import { site } from "./site";

/** Facts about the business for Google (structured data), used on every page. */
export const organization = {
  "@type": "Organization",
  "@id": `${site.url}/#organization`,
  name: site.name,
  alternateName: ["Future Stack", "TheFutureStack"],
  url: `${site.url}/`,
  logo: `${site.url}/icon-512.png`,
  description: site.description,
  email: site.email,
  areaServed: "IN",
  address: { "@type": "PostalAddress", addressLocality: "Guwahati", addressRegion: "Assam", addressCountry: "IN" },
  sameAs: Object.values(site.socials).filter(Boolean),
};

/** Tells Google to show "The Future Stack" as the site name instead of the domain. */
export const website = {
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  name: site.name,
  alternateName: ["Future Stack", "TheFutureStack", "thefuturestack.in"],
  url: `${site.url}/`,
  inLanguage: "en-IN",
  publisher: { "@id": organization["@id"] },
};

export const breadcrumbs = (items: { name: string; path: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.name, item: `${site.url}${x.path}` })),
});
