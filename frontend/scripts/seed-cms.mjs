import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import { fallbackArticles, fallbackPages, fallbackSettings } from "../src/lib/fallback-content.ts";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const envPath = resolve(root, ".env.local");
try {
  const contents = await readFile(envPath, "utf8");
  for (const line of contents.split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
    if (!match || match[1] in process.env) continue;
    process.env[match[1]] = match[2].replace(/^(['"])(.*)\1$/, "$2");
  }
} catch (error) {
  if (error?.code !== "ENOENT") throw error;
}

const apiUrl = process.env.STRAPI_API_URL?.replace(/\/$/, "");
const token = process.env.STRAPI_API_TOKEN;
if (!apiUrl || !token) {
  throw new Error("Set STRAPI_API_URL and STRAPI_API_TOKEN in .env.local before seeding.");
}

async function request(path, options = {}) {
  const response = await fetch(`${apiUrl}/api/${path}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...options.headers,
    },
  });
  const text = await response.text();
  const body = text ? JSON.parse(text) : null;
  if (!response.ok) {
    throw new Error(`Strapi request failed (${response.status}) for ${path}: ${body?.error?.message ?? text}`);
  }
  return body;
}

async function existingRecord(collection, slug) {
  const query = new URLSearchParams({
    "filters[slug][$eq]": slug,
    "pagination[pageSize]": "1",
  });
  const result = await request(`${collection}?${query}`);
  return Array.isArray(result?.data) && result.data.length > 0;
}

async function seedCollection(collection, entries) {
  let created = 0;
  for (const entry of entries) {
    if (await existingRecord(collection, entry.slug)) continue;
    await request(`${collection}?status=published`, {
      method: "POST",
      body: JSON.stringify({ data: entry }),
    });
    created += 1;
    console.log(`Created ${collection} entry: ${entry.slug}`);
  }
  return created;
}

let settingsExist = false;
try {
  const settings = await request("site-setting?populate=*");
  settingsExist = Boolean(settings?.data);
} catch (error) {
  if (!(error instanceof Error && error.message.startsWith("Strapi request failed (404) for site-setting?"))) {
    throw error;
  }
}

if (settingsExist) {
  console.log("Site settings already exist; leaving them unchanged.");
} else {
  await request("site-setting", {
    method: "PUT",
    body: JSON.stringify({ data: fallbackSettings }),
  });
  console.log("Created the initial site settings.");
}

const pagesCreated = await seedCollection("pages", Object.values(fallbackPages));
const articlesCreated = await seedCollection("articles", fallbackArticles);
console.log(`CMS seed complete: ${pagesCreated} pages and ${articlesCreated} articles created.`);
