import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageLayout } from "@/components/page-layout";
import { getArticle, getArticles, getMediaUrl } from "@/lib/cms";
import type { CmsObject } from "@/lib/content";
import { JsonLd } from "@/components/json-ld";
import { pageMetadata, sharingImage, siteOrigin } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const instant = false;

function ArticleBody({ content }: { content: string }) {
  return (
    <div className="article-content">
      {content.split(/\n+/).filter(Boolean).map((line, index) => {
        if (line.startsWith("## ")) return <h2 key={index}>{line.slice(3)}</h2>;
        if (line.startsWith("# ")) return <h2 key={index}>{line.slice(2)}</h2>;
        if (line.startsWith("- ")) return <p className="article-list-item" key={index}>{line.slice(2)}</p>;
        return <p key={index}>{line}</p>;
      })}
    </div>
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);
  return article
    ? pageMetadata(`/blog/${slug}`, article.seoTitle ?? article.title, article.seoDescription ?? article.excerpt, getMediaUrl(article.cover, article.coverUrl) || sharingImage)
    : { title: "Article introuvable" };
}

export async function generateStaticParams() {
  const articles = await getArticles(100);
  return articles.map(({ slug }) => ({ slug }));
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();

  const image = getMediaUrl(article.cover as CmsObject | null, article.coverUrl);
  const related = (await getArticles(4)).filter((entry) => entry.slug !== slug).slice(0, 3);
  const url = new URL(`/blog/${slug}`, siteOrigin).href;

  return (
    <PageLayout
      eyebrow={`Conseils · ${article.category}`}
      title={article.title}
      description={article.excerpt}
      showFooterCta={false}
    >
      <article className="legal-copy article-body">
        <JsonLd data={{
          "@context": "https://schema.org", "@type": "BlogPosting", headline: article.title,
          description: article.excerpt, url, mainEntityOfPage: url, inLanguage: "fr-FR",
          ...(image ? { image: new URL(image, siteOrigin).href } : {}),
          ...(article.publishedAt ? { datePublished: article.publishedAt } : {}),
          ...(article.author ? { author: { "@type": "Person", name: article.author.split(" · ")[0] } } : {}),
          publisher: { "@type": "Organization", name: "Beri’s Keys", url: siteOrigin.origin },
        }} />
        {image && (
          <div className="article-cover">
            <Image src={image} alt="" fill preload unoptimized={!image.startsWith("/images/")} sizes="(max-width: 760px) 100vw, 960px" />
          </div>
        )}
        <p className="article-byline">{article.author} · {article.readTime}</p>
        {article.publishedAt && <time className="article-byline" dateTime={article.publishedAt}>{new Intl.DateTimeFormat("fr-FR", { dateStyle: "long", timeZone: "Europe/Paris" }).format(new Date(article.publishedAt))}</time>}
        <ArticleBody content={article.content} />
        <p className="blog-note">Chaque logement et chaque situation sont différents. Ces conseils généraux sont à adapter à vos besoins.</p>
        <Link className="text-link" href="/blog">← Retour au journal</Link>
        <div className="hero-actions">
          <Link className="button button-yellow" href="/estimation">Estimer mon logement</Link>
          <Link className="button button-outline" href="/services">Découvrir les services</Link>
        </div>
        {related.length > 0 && <aside><h2>À lire aussi</h2><ul>{related.map((entry) => (
          <li key={entry.slug}><Link href={`/blog/${entry.slug}`}>{entry.title}</Link></li>
        ))}</ul></aside>}
      </article>
    </PageLayout>
  );
}
