import Image from "next/image";
import Link from "next/link";
import type { ComponentType, ReactNode } from "react";
import { getArticles, getMediaUrl, getSiteSettings, articlePath, asNumber, asObjects, asText } from "@/lib/cms";
import type { CmsObject, CmsSection } from "@/lib/content";
import { FaqList } from "@/components/site";
import { LeadForm } from "@/components/lead-form";

function PageLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className: string;
}) {
  return href.startsWith("/") && !href.startsWith("//")
    ? <Link className={className} href={href}>{children}</Link>
    : <a className={className} href={href}>{children}</a>;
}

function HeroSection({ section }: { section: CmsSection }) {
  const image = getMediaUrl(
    section.image as CmsObject | null,
    asText(section.imageUrl, "/images/living-room.jpg"),
  );
  const primaryUrl = asText(section.primaryUrl, "/estimation");
  const secondaryUrl = asText(section.secondaryUrl, "tel:+33660206089");
  return (
    <section className="hero section-wrap">
      <div className="hero-copy">
        <p className="eyebrow"><span /> {asText(section.eyebrow)}</p>
        <h1>{asText(section.title)}{section.highlight && <> <em>{asText(section.highlight)}</em></>}</h1>
        <p className="hero-lede">{asText(section.body)}</p>
        <div className="hero-actions">
          {section.primaryLabel && <PageLink className="button button-yellow" href={primaryUrl}>{asText(section.primaryLabel)} <span aria-hidden="true">↗</span></PageLink>}
          {section.secondaryLabel && <PageLink className="button button-outline" href={secondaryUrl}>{asText(section.secondaryLabel)}</PageLink>}
        </div>
        {section.note && <p className="quiet-note">{asText(section.note)}</p>}
      </div>
      <div className="hero-visual">
        <div className="hero-photo">
          {image && <Image className="hero-photo-image" src={image} alt={asText(section.imageAlt)} fill priority unoptimized sizes="(max-width: 760px) 100vw, 48vw" />}
          {section.badge && <div className="arrival-pill"><span /> {asText(section.badge)}</div>}
          {section.caption && <span className="photo-caption">{asText(section.caption)}</span>}
        </div>
        {section.cardTitle && (
          <PageLink href={asText(section.cardActionUrl, "/estimation")} className="estimate-card">
            <span className="eyebrow">{asText(section.cardEyebrow)}</span>
            <strong>{asText(section.cardTitle)}</strong>
            <span>{asText(section.cardBody)}</span>
            <span className="estimate-action">{asText(section.cardActionLabel, "En savoir plus")} <b>→</b></span>
          </PageLink>
        )}
      </div>
    </section>
  );
}

function StatsSection({ section }: { section: CmsSection }) {
  return (
    <section className="proof-bar section-wrap" aria-label="Quelques chiffres">
      {asObjects(section.items).map((item, index) => (
        <div className="proof-item" key={`${asText(item.value)}-${index}`}>
          <strong>{asText(item.value)}</strong><span>{asText(item.label)}</span>
        </div>
      ))}
    </section>
  );
}

function ComparisonSection({ section }: { section: CmsSection }) {
  return (
    <section className="section-wrap approach-section">
      {(section.title || section.intro) && <div className="page-intro">
        {section.eyebrow && <p className="eyebrow"><span /> {asText(section.eyebrow)}</p>}
        {section.title && <h2>{asText(section.title)}</h2>}
        {section.intro && <p className="intro-copy">{asText(section.intro)}</p>}
      </div>}
      <div className="approach-grid">
        <article className="compare-card">
          <p className="eyebrow">{asText(section.comparisonTitle)}</p>
          <div className="compare-columns">
            <div className="compare-before">
              <h3>{asText(section.beforeTitle, "Avant")}</h3>
              <ul>{asObjects(section.beforeItems).map((item, index) => <li key={index}>{asText(item.text)}</li>)}</ul>
            </div>
            <div className="compare-after">
              <h3>{asText(section.afterTitle, "Avec Beri’s Keys")}</h3>
              <ul>{asObjects(section.afterItems).map((item, index) => <li key={index}>{asText(item.text)}</li>)}</ul>
            </div>
          </div>
        </article>
        <article className="case-card">
          <p className="eyebrow">{asText(section.caseEyebrow)}</p>
          <h3>{asText(section.caseTitle)}</h3>
          <div className="case-values">
            <div><strong>{asText(section.standardRevenue)}</strong><span>{asText(section.standardRevenueLabel)}</span></div>
            <div><strong>{asText(section.shortStayRevenue)}</strong><span>{asText(section.shortStayRevenueLabel)}</span></div>
          </div>
          <div className="case-result">{asText(section.caseResult)}</div>
          <p className="case-disclaimer">{asText(section.caseDisclaimer)}</p>
        </article>
      </div>
      <div className="tagline-band">
        <span className="tagline-mark" />
        <strong>{asText(section.slogan)}</strong>
        <span>{asText(section.bottomNote)}</span>
        {section.linkLabel && <PageLink className="tagline-cta" href={asText(section.linkUrl, "/services")}>{asText(section.linkLabel)} <span aria-hidden="true">→</span></PageLink>}
      </div>
    </section>
  );
}

function ServiceGridSection({ section }: { section: CmsSection }) {
  const allCards = asObjects(section.cards);
  const limit = asNumber(section.limit);
  const cards = limit > 0 ? allCards.slice(0, limit) : allCards;
  const isCompact = limit > 0;
  return (
    <section className="section-wrap services-section">
      <div className="page-intro">
        <p className="eyebrow"><span /> {asText(section.eyebrow)}</p>
        <h2>{asText(section.title)}</h2>
        {section.intro && <p className="intro-copy">{asText(section.intro)}</p>}
      </div>
      <div className={isCompact ? "service-grid" : "service-detail-grid"}>
        {cards.map((card, index) => {
          const image = getMediaUrl(card.image as CmsObject | null, asText(card.imageUrl));
          return (
            <article className={isCompact ? "service-card" : "service-detail-card"} key={`${asText(card.title)}-${index}`}>
              <span className="service-number">{String(index + 1).padStart(2, "0")}</span>
              <span className={`service-illustration service-art-${(index % 6) + 1}`} aria-hidden="true">
                {image
                  ? <Image src={image} alt="" width={900} height={900} unoptimized sizes="(max-width: 760px) 76px, 98px" />
                  : <span>{asText(card.icon, "✦")}</span>}
              </span>
              <div>
                <h3>{asText(card.title)}</h3>
                <p>{asText(isCompact ? card.summary : card.detail, asText(card.summary))}</p>
              </div>
            </article>
          );
        })}
      </div>
      {section.buttonLabel && <div className="center-action"><PageLink className="button button-outline" href={asText(section.buttonUrl, "/services")}>{asText(section.buttonLabel)} <span aria-hidden="true">→</span></PageLink></div>}
    </section>
  );
}

function ProcessSection({ section }: { section: CmsSection }) {
  return (
    <section className="process-section">
      <div className="section-wrap">
        <div className="page-intro">
          <p className="eyebrow"><span /> {asText(section.eyebrow)}</p>
          <h2>{asText(section.title)}</h2>
          {section.intro && <p className="intro-copy">{asText(section.intro)}</p>}
        </div>
        <div className="process-grid">
          {asObjects(section.steps).map((step, index) => (
            <article className="process-step" key={`${asText(step.number)}-${index}`}>
              <span>{asText(step.number)}</span><h3>{asText(step.title)}</h3><p>{asText(step.description)}</p>
            </article>
          ))}
        </div>
        {section.buttonLabel && <div className="center-action"><PageLink className="button button-yellow" href={asText(section.buttonUrl, "/rendez-vous")}>{asText(section.buttonLabel)}</PageLink></div>}
      </div>
    </section>
  );
}

function AboutSection({ section }: { section: CmsSection }) {
  const image = getMediaUrl(section.image as CmsObject | null, asText(section.imageUrl));
  const paragraphs = asText(section.body).split(/\n+/).filter(Boolean);
  return (
    <section className="section-wrap about-preview">
      <div className="about-portrait" role="img" aria-label={asText(section.imageAlt)}>
        {image && <Image src={image} alt="" fill unoptimized sizes="(max-width: 760px) 100vw, 40vw" />}
        {section.caption && <span>{asText(section.caption)}</span>}
      </div>
      <div className="about-copy">
        <p className="eyebrow"><span /> {asText(section.eyebrow)}</p>
        <h2>{asText(section.title)}</h2>
        {paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        {section.buttonLabel && <PageLink className="text-link" href={asText(section.buttonUrl, "/a-propos")}>{asText(section.buttonLabel)} <span aria-hidden="true">→</span></PageLink>}
      </div>
    </section>
  );
}

function ValuesSection({ section }: { section: CmsSection }) {
  return (
    <section className="values-section">
      <div className="page-intro">
        <p className="eyebrow"><span /> {asText(section.eyebrow)}</p>
        <h2>{asText(section.title)}</h2>
      </div>
      <div className="values-grid">
        {asObjects(section.items).map((item, index) => (
          <article key={`${asText(item.title)}-${index}`}>
            <span>{asText(item.number, String(index + 1).padStart(2, "0"))}</span>
            <h3>{asText(item.title)}</h3>
            <p>{asText(item.description)}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function TestimonialSection({ section }: { section: CmsSection }) {
  return (
    <section className="testimonial-section">
      <div className="section-wrap testimonial-inner">
        <p className="eyebrow">{asText(section.eyebrow)}</p>
        <p className="stars" aria-label={asText(section.rating, "5/5")}>★★★★★</p>
        <blockquote>{asText(section.quote)}</blockquote>
        <span className="testimonial-byline">{asText(section.author)}</span>
        {section.buttonLabel && <PageLink className="text-link" href={asText(section.buttonUrl, "#")}>{asText(section.buttonLabel)} <span aria-hidden="true">↗</span></PageLink>}
      </div>
    </section>
  );
}

function FaqSection({ section }: { section: CmsSection }) {
  return (
    <section className="section-wrap faq-section">
      <div className="page-intro">
        <p className="eyebrow"><span /> {asText(section.eyebrow)}</p>
        <h2>{asText(section.title)}</h2>
        {section.intro && <p className="intro-copy">{asText(section.intro)}</p>}
      </div>
      <FaqList items={asObjects(section.items).map((item) => ({
        question: asText(item.question),
        answer: asText(item.answer),
      }))} />
    </section>
  );
}

async function LeadFormSection({ section }: { section: CmsSection }) {
  const formType = section.formType === "booking" ? "booking" : "estimate";
  const settings = await getSiteSettings();
  return (
    <section className="form-panel">
      {section.eyebrow && <p className="eyebrow">{asText(section.eyebrow)}</p>}
      {section.title && <h2>{asText(section.title)}</h2>}
      {section.intro && <p className="intro-copy">{asText(section.intro)}</p>}
      <LeadForm
        kind={formType}
        privacyText={formType === "estimate" ? settings.estimatePrivacyText : settings.bookingPrivacyText}
        consentText={settings.consentText}
        submitLabel={asText(section.submitLabel) || undefined}
      />
    </section>
  );
}

function PricingSection({ section }: { section: CmsSection }) {
  return (
    <section className="pricing-section">
      {section.offerTitle && <div className="pricing-banner">
        <span className="eyebrow">{asText(section.offerEyebrow)}</span>
        <h2>{asText(section.offerTitle)}</h2>
        <p>{asText(section.offerDescription)}</p>
      </div>}
      <div className="price-grid">
        {asObjects(section.plans).map((plan, index) => (
          <article className={plan.highlighted ? "price-card price-card-warm" : "price-card"} key={`${asText(plan.name)}-${index}`}>
            <span className="eyebrow">{asText(plan.name)}</span>
            <p className="price"><strong>{asText(plan.price)}</strong><span>{asText(plan.priceDescription)}</span></p>
            <p>{asText(plan.description)}</p>
            <ul>{asObjects(plan.features).map((feature, featureIndex) => <li key={featureIndex}>{asText(feature.text)}</li>)}</ul>
          </article>
        ))}
      </div>
      {section.footnote && <p className="pricing-footnote">{asText(section.footnote)}</p>}
      {section.buttonLabel && <div className="center-action"><PageLink className="button button-yellow" href={asText(section.buttonUrl, "/rendez-vous")}>{asText(section.buttonLabel)} <span aria-hidden="true">→</span></PageLink></div>}
    </section>
  );
}

function RichTextSection({ section }: { section: CmsSection }) {
  return (
    <article className="legal-copy">
      {section.eyebrow && <p className="eyebrow">{asText(section.eyebrow)}</p>}
      {section.title && <h2>{asText(section.title)}</h2>}
      {asText(section.content).split(/\n+/).filter(Boolean).map((paragraph, index) => (
        paragraph.startsWith("## ")
          ? <h2 key={index}>{paragraph.slice(3)}</h2>
          : <p key={index}>{paragraph}</p>
      ))}
    </article>
  );
}

async function ArticleListSection({ section }: { section: CmsSection }) {
  const articles = await getArticles(asNumber(section.limit, 12) || 12);
  return (
    <section className="article-list-section">
      {section.title && <div className="page-intro">
        <p className="eyebrow"><span /> {asText(section.eyebrow)}</p>
        <h2>{asText(section.title)}</h2>
        {section.intro && <p className="intro-copy">{asText(section.intro)}</p>}
      </div>}
      <div className="article-grid">
        {articles.map((article, index) => {
          const image = getMediaUrl(article.cover as CmsObject | null, article.coverUrl);
          return (
            <article className="article-card" key={article.slug}>
              <div className={`article-art article-art-${(index % 3) + 1}`}>
                {image && <Image src={image} alt="" fill unoptimized sizes="(max-width: 760px) 100vw, 33vw" />}
                <span>BK · CONSEILS</span>
              </div>
              <p className="eyebrow">{article.category}</p>
              <h2><Link href={articlePath(article.slug)}>{article.title}</Link></h2>
              <p>{article.excerpt}</p>
              <Link className="article-read text-link" href={articlePath(article.slug)}>
                {article.readTime ?? "Lire l’article"} <span aria-hidden="true">→</span>
              </Link>
            </article>
          );
        })}
      </div>
      {section.footnote && <p className="blog-note">{asText(section.footnote)}</p>}
    </section>
  );
}

function CallToActionSection({ section }: { section: CmsSection }) {
  return (
    <section className="closing-cta">
      <div className="section-wrap closing-inner">
        <div>
          <p className="eyebrow">{asText(section.eyebrow)}</p>
          <h2>{asText(section.title)}</h2>
          <p>{asText(section.body)}</p>
        </div>
        <div className="closing-actions">
          {section.primaryLabel && <PageLink className="button button-yellow" href={asText(section.primaryUrl, "/estimation")}>{asText(section.primaryLabel)} <span aria-hidden="true">→</span></PageLink>}
          {section.secondaryLabel && <PageLink className="button button-dark-outline" href={asText(section.secondaryUrl, "tel:+33660206089")}>{asText(section.secondaryLabel)}</PageLink>}
        </div>
      </div>
    </section>
  );
}

const renderers: Record<string, ComponentType<{ section: CmsSection }>> = {
  "sections.hero": HeroSection,
  "sections.stats": StatsSection,
  "sections.comparison": ComparisonSection,
  "sections.service-grid": ServiceGridSection,
  "sections.process": ProcessSection,
  "sections.about": AboutSection,
  "sections.values": ValuesSection,
  "sections.testimonial": TestimonialSection,
  "sections.faq": FaqSection,
  "sections.pricing": PricingSection,
  "sections.rich-text": RichTextSection,
  "sections.call-to-action": CallToActionSection,
};

export async function ContentSections({ sections }: { sections: CmsSection[] }) {
  return sections.map((section, index) => {
    if (section.__component === "sections.article-list" || section.__component === "sections.lead-form") {
      const AsyncRenderer = section.__component === "sections.article-list" ? ArticleListSection : LeadFormSection;
      return <AsyncRenderer section={section} key={`${section.__component}-${index}`} />;
    }
    const Renderer = renderers[section.__component];
    return Renderer
      ? <Renderer section={section} key={`${section.__component}-${index}`} />
      : null;
  });
}
