import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageLayout } from "@/components/page-layout";
import { getArticle, getArticles, getMediaUrl } from "@/lib/cms";
import type { CmsObject } from "@/lib/content";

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
    ? {
      title: article.seoTitle ?? article.title,
      description: article.seoDescription ?? article.excerpt,
    }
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

  return (
    <PageLayout
      eyebrow={`Conseils · ${article.category}`}
      title={article.title}
      description={article.excerpt}
      showFooterCta={false}
    >
      <article className="legal-copy article-body">
        {image && (
          <div className="article-cover">
            <Image src={image} alt="" fill priority unoptimized sizes="(max-width: 760px) 100vw, 960px" />
          </div>
        )}
        <p className="article-byline">{article.author} · {article.readTime}</p>
        <ArticleBody content={article.content} />
        <p className="blog-note">Chaque logement et chaque situation sont différents. Ces conseils généraux sont à adapter à vos besoins.</p>
        <Link className="text-link" href="/blog">← Retour au journal</Link>
      </article>
    </PageLayout>
  );
}
