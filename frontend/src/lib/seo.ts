import type { Metadata } from "next";

export const siteOrigin = new URL(process.env.SITE_URL || "https://beri.lynel.space");
export const sharingImage = "/images/living-room.jpg";
export const siteNoIndex = process.env.SITE_NOINDEX === "true";
export const publicPaths = ["/", "/services", "/tarifs", "/a-propos", "/blog", "/estimation", "/rendez-vous"];

export function pageMetadata(path: string, title: string, description: string, image = sharingImage, index = true): Metadata {
  const url = new URL(path, siteOrigin);
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: { index: index && !siteNoIndex, follow: !siteNoIndex },
    openGraph: { url, title, description, images: [image], type: "website", locale: "fr_FR", siteName: "Beri’s Keys" },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export function structuredPage(path: string, title: string, description = "") {
  const url = new URL(path, siteOrigin).href;
  const organization = `${siteOrigin.origin}/#organisation`;
  const website = `${siteOrigin.origin}/#site`;
  const graph: Record<string, unknown>[] = [
    { "@type": "Organization", "@id": organization, name: "Beri’s Keys", url: siteOrigin.origin, telephone: "+33660206089" },
    { "@type": "WebSite", "@id": website, name: "Beri’s Keys", url: siteOrigin.origin, inLanguage: "fr-FR", publisher: { "@id": organization } },
    { "@type": "WebPage", "@id": `${url}#page`, name: title, url, description, isPartOf: { "@id": website }, inLanguage: "fr-FR" },
  ];
  if (path === "/" || path === "/services") graph.push({
    "@type": "Service", name: "Conciergerie de location courte et moyenne durée",
    provider: { "@id": organization }, areaServed: [{ "@type": "City", name: "Paris" }, { "@type": "AdministrativeArea", name: "Île-de-France" }], url,
  });
  if (path !== "/") graph.push({
    "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: new URL("/", siteOrigin).href },
      { "@type": "ListItem", position: 2, name: title, item: url },
    ],
  });
  return { "@context": "https://schema.org", "@graph": graph };
}
