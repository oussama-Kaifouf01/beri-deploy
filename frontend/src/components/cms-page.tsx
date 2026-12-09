import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { ContentSections } from "@/components/content-sections";
import { ContactCta, MobileActions, SiteFooter, SiteHeader } from "@/components/site";
import { getSitePage, getSiteSettings } from "@/lib/cms";
import { pageMetadata, structuredPage } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { CardMotion } from "@/components/card-motion";
import { ScrollReveal } from "@/components/scroll-reveal";
import Link from "next/link";
import Image from "next/image";
import { getMediaUrl, asText } from "@/lib/cms";
import type { CmsObject } from "@/lib/content";

const legalSlugs = ["mentions-legales", "confidentialite", "cookies"];
const headlines: Record<string, string> = {
  home: "Conciergerie Airbnb Paris & Île-de-France",
  services: "Services de conciergerie Airbnb à Paris",
  tarifs: "Tarifs de conciergerie locative",
  "a-propos": "Votre conciergerie en Île-de-France",
  blog: "Conseils en location courte durée",
};

export async function generatePageMetadata(slug: string) {
  const page = await getSitePage(slug);
  const path = slug === "home" ? "/" : slug === "confidentialite" ? "/politique-de-confidentialite" : `/${slug}`;
  return pageMetadata(path, page?.seoTitle ?? headlines[slug] ?? page?.title ?? "Page introuvable",
    page?.seoDescription ?? page?.description ?? "", undefined, Boolean(page) && !legalSlugs.includes(slug));
}

export async function CmsPageView({ slug }: { slug: string }) {
  const page = await getSitePage(slug);
  if (!page) notFound();

  const settings = await getSiteSettings();
  const isHome = slug === "home";
  const isLegal = legalSlugs.includes(slug);
  const isAbout = slug === "a-propos";
  const founder = isAbout ? page.sections.find((section) => section.__component === "sections.about") : undefined;
  const portrait = founder ? getMediaUrl(founder.image as CmsObject | null, asText(founder.imageUrl, "/images/morgane.jpg")) : undefined;
  const siteStyle = { "--yellow": settings.primaryColor } as CSSProperties;

  return (
    <div className="site-shell" style={siteStyle}>
      <CardMotion />
      <ScrollReveal />
      <SiteHeader />
      <main className={isHome ? "home-page" : "subpage"}>
        {!isLegal && <JsonLd data={structuredPage(isHome ? "/" : `/${slug}`, page.title, page.description)} />}
        {!isHome && (
          <header className={`subpage-intro section-wrap${isAbout ? " about-hero" : ""}`}>
            {isAbout && portrait && <div className="about-portrait"><Image src={portrait} alt="Morgane, fondatrice de Beri’s Keys" fill preload unoptimized={!portrait.startsWith("/images/")} sizes="(max-width: 760px) 90vw, 40vw" /></div>}
            <div>
            {page.eyebrow && <p className="eyebrow"><span /> {page.eyebrow}</p>}
            <h1>{isAbout ? page.title.split(/(entre de bonnes mains\.)/i).map((part, index) =>
              /^entre de bonnes mains\.$/i.test(part) ? <em key={index}>{part}</em> : part) : page.title}</h1>
            {page.description && <p>{page.description}</p>}
            {isAbout && <div className="hero-actions"><Link className="button button-yellow" href="/rendez-vous">Réserver un appel gratuit</Link><span className="quiet-note">Sans engagement</span></div>}
            </div>
          </header>
        )}
        <ContentSections sections={page.sections.filter((section) => section.__component !== "sections.call-to-action").map((section) => {
          if (isAbout && section.__component === "sections.about") return { ...section, image: null, imageUrl: "", eyebrow: "Mon histoire" };
          if (slug === "services" && section.__component === "sections.service-grid") return { ...section, limit: 0 };
          return section;
        }).filter((section) => section.__component !== "sections.stats" || process.env.PUBLISH_VERIFIED_STATS === "true")} />
        {!isLegal && page.showFooterCta !== false && <ContactCta />}
      </main>
      <SiteFooter />
      <MobileActions />
    </div>
  );
}
