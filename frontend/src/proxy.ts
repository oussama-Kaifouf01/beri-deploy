import { NextResponse, type NextRequest } from "next/server";
import { fallbackArticles, fallbackPages } from "@/lib/fallback-content";

export const config = { matcher: ["/:slug([a-zA-Z0-9-]+)", "/blog/:slug([a-zA-Z0-9-]+)"] };

export async function proxy(request: NextRequest) {
  const [, first, second] = request.nextUrl.pathname.split("/");
  const isArticle = first === "blog" && Boolean(second);
  const slug = isArticle ? second : first;
  if (!isArticle && (Object.hasOwn(fallbackPages, slug) || slug === "politique-de-confidentialite")) return NextResponse.next();

  const cmsUrl = process.env.STRAPI_API_URL;
  const token = process.env.STRAPI_API_TOKEN;
  const bundled = isArticle && fallbackArticles.some((article) => article.slug === slug);
  if (cmsUrl && token) {
    const query = new URLSearchParams({ "filters[slug][$eq]": slug, "fields[0]": "slug", "pagination[pageSize]": "1", status: "published" });
    try {
      const response = await fetch(`${cmsUrl.replace(/\/$/, "")}/api/${isArticle ? "articles" : "pages"}?${query}`, {
        headers: { Authorization: `Bearer ${token}` },
        signal: AbortSignal.timeout(1800),
      });
      if (!response.ok) return NextResponse.next();
      const result = await response.json();
      if (!Array.isArray(result.data) || result.data.length > 0) return NextResponse.next();
    } catch {
      return NextResponse.next();
    }
  } else if (bundled) {
    return NextResponse.next();
  }
  return new NextResponse(`<!doctype html>
    <html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Page introuvable | Beri’s Keys</title>
    <meta name="robots" content="noindex">
    <style>body{margin:0;background:#fffefa;color:#171717;font:1rem/1.6 system-ui,sans-serif}main{max-width:38rem;margin:12vh auto;padding:2rem}h1{font-family:Georgia,serif;font-size:clamp(2rem,6vw,3.5rem);line-height:1.1}a{display:inline-block;padding:.625rem 1rem;background:#ffdd27;color:#171717;border-radius:2rem}a:focus-visible{outline:3px solid #171717;outline-offset:3px}</style>
    </head><body><main><p>Beri’s Keys · Erreur 404</p><h1>Cette page est introuvable.</h1>
    <p>Retrouvez notre conciergerie et nos services depuis l’accueil.</p><a href="/">Retour à l’accueil</a></main></body></html>`, {
    status: 404,
    headers: { "Content-Type": "text/html; charset=utf-8", "X-Robots-Tag": "noindex" },
  });
}
