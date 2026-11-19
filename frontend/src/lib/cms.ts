import "server-only";
import type { CmsObject, CmsSection, SiteArticle, SitePage, SiteSettings } from "@/lib/content";
import { fallbackArticles, fallbackPages, fallbackSettings } from "@/lib/fallback-content";

type StrapiResponse<T> = {
  data?: T | T[] | null;
  meta?: { pagination?: { page?: number; pageSize?: number; pageCount?: number; total?: number } };
  error?: { message?: string };
};

type RequestResult<T> = { available: true; data: T | null } | { available: false; data: null };

const apiUrl = process.env.STRAPI_API_URL?.replace(/\/$/, "");
const apiToken = process.env.STRAPI_API_TOKEN;
const cacheSeconds = Number(process.env.STRAPI_REVALIDATE_SECONDS) || 60;
let warnedMissingConfig = false;

function normalizeValue(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(normalizeValue);
  if (!value || typeof value !== "object") return value;
  const record = value as Record<string, unknown>;

  if ("data" in record && Object.keys(record).every((key) => key === "data" || key === "meta")) {
    return normalizeValue(record.data);
  }
  if ("attributes" in record && typeof record.attributes === "object" && record.attributes) {
    const attributes = normalizeValue(record.attributes);
    return {
      id: record.id,
      documentId: record.documentId,
      ...(typeof attributes === "object" && attributes !== null && !Array.isArray(attributes)
        ? attributes
        : {}),
    };
  }

  return Object.fromEntries(
    Object.entries(record).map(([key, nested]) => [key, normalizeValue(nested)]),
  );
}

async function request<T>(path: string): Promise<RequestResult<T>> {
  if (!apiUrl || !apiToken) {
    if (!warnedMissingConfig) {
      console.warn("Strapi content is not configured; displaying the bundled starter content.");
      warnedMissingConfig = true;
    }
    return { available: false, data: null };
  }

  try {
    const response = await fetch(`${apiUrl}/api/${path}`, {
      headers: { Authorization: `Bearer ${apiToken}` },
      next: { revalidate: cacheSeconds, tags: ["strapi-content"] },
    });
    if (!response.ok) {
      console.error(`Strapi content request failed (${response.status}): ${path}`);
      return { available: false, data: null };
    }
    const json = (await response.json()) as StrapiResponse<unknown>;
    if (json.error) {
      console.error(`Strapi returned an error for ${path}: ${json.error.message ?? "Unknown error"}`);
      return { available: false, data: null };
    }
    return { available: true, data: normalizeValue(json.data) as T | null };
  } catch (error) {
    console.error(`Unable to fetch Strapi content for ${path}.`, error);
    return { available: false, data: null };
  }
}

function firstRecord<T>(data: T | T[] | null): T | null {
  return Array.isArray(data) ? data[0] ?? null : data;
}

export async function getSitePage(slug: string): Promise<SitePage | null> {
  const query = new URLSearchParams({
    "filters[slug][$eq]": slug,
    "populate[sections][populate]": "*",
    "pagination[pageSize]": "1",
    status: "published",
  });
  const result = await request<SitePage | SitePage[]>(`pages?${query}`);
  return result.available ? firstRecord(result.data) : fallbackPages[slug] ?? null;
}

export async function getSiteSettings(): Promise<SiteSettings> {
  const result = await request<SiteSettings>("site-setting?populate=*");
  const data = result.data;
  if (!result.available || !data) return fallbackSettings;
  return {
    ...fallbackSettings,
    ...data,
    navigation: Array.isArray(data.navigation) ? data.navigation : fallbackSettings.navigation,
    footerLinks: Array.isArray(data.footerLinks) ? data.footerLinks : fallbackSettings.footerLinks,
    socialLinks: Array.isArray(data.socialLinks) ? data.socialLinks : fallbackSettings.socialLinks,
  };
}

export async function getArticles(limit = 12): Promise<SiteArticle[]> {
  const query = new URLSearchParams({
    "sort[0]": "publishedAt:desc",
    "pagination[pageSize]": String(Math.min(Math.max(limit, 1), 100)),
    populate: "*",
    status: "published",
  });
  const result = await request<SiteArticle[]>(`articles?${query}`);
  return result.available ? result.data ?? [] : fallbackArticles;
}

export async function getArticle(slug: string): Promise<SiteArticle | null> {
  const query = new URLSearchParams({
    "filters[slug][$eq]": slug,
    populate: "*",
    "pagination[pageSize]": "1",
    status: "published",
  });
  const result = await request<SiteArticle | SiteArticle[]>(`articles?${query}`);
  return result.available
    ? firstRecord(result.data)
    : fallbackArticles.find((item) => item.slug === slug) ?? null;
}

export function getMediaUrl(
  media: CmsObject | null | undefined,
  fallbackUrl?: string | null,
): string | null {
  const normalizedMedia = normalizeValue(media) as CmsObject | null;
  const mediaUrl = typeof normalizedMedia?.url === "string" ? normalizedMedia.url : null;
  const url = mediaUrl ?? fallbackUrl;
  if (!url) return null;
  if (url.startsWith("http://") || url.startsWith("https://") || url.startsWith("data:")) return url;
  if (mediaUrl && apiUrl) return `${apiUrl}${url.startsWith("/") ? "" : "/"}${url}`;
  return url;
}

export function asSections(value: unknown): CmsSection[] {
  return Array.isArray(value)
    ? value.filter((item): item is CmsSection =>
      typeof item === "object" && item !== null && "__component" in item,
    )
    : [];
}

export function asObjects(value: unknown): CmsObject[] {
  return Array.isArray(value)
    ? value.filter((item): item is CmsObject => typeof item === "object" && item !== null && !Array.isArray(item))
    : [];
}

export function asText(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value : fallback;
}

export function asNumber(value: unknown, fallback = 0): number {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

export function articlePath(slug: string): string {
  return `/blog/${encodeURIComponent(slug)}`;
}
