import type { MetadataRoute } from "next";
import { siteNoIndex, siteOrigin } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  if (siteNoIndex) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/cms", "/api/"] }, sitemap: new URL("/sitemap.xml", siteOrigin).href };
}
