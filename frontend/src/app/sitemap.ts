import type { MetadataRoute } from "next";
import { articlePath, getArticles } from "@/lib/cms";
import { publicPaths, siteNoIndex, siteOrigin } from "@/lib/seo";
import { bookingUrl } from "@/lib/business";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (siteNoIndex) return [];
  const articles = await getArticles(100);
  return [
    ...publicPaths.filter((path) => path !== "/rendez-vous" || !bookingUrl()).map((path) => ({ url: new URL(path, siteOrigin).href })),
    ...articles.map((article) => ({
      url: new URL(articlePath(article.slug), siteOrigin).href,
      ...(article.publishedAt ? { lastModified: article.publishedAt } : {}),
    })),
  ];
}
