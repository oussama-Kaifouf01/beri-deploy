import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { ContentSections } from "@/components/content-sections";
import { SiteFooter, SiteHeader } from "@/components/site";
import { getSitePage, getSiteSettings } from "@/lib/cms";

export async function generatePageMetadata(slug: string) {
  const page = await getSitePage(slug);
  return {
    title: page?.seoTitle ?? page?.title ?? "Page introuvable",
    description: page?.seoDescription ?? page?.description ?? "",
  };
}

export async function CmsPageView({ slug }: { slug: string }) {
  const page = await getSitePage(slug);
  if (!page) notFound();

  const settings = await getSiteSettings();
  const isHome = slug === "home";
  const phoneHref = settings.phoneNumber.startsWith("tel:")
    ? settings.phoneNumber
    : `tel:${settings.phoneNumber}`;
  const siteStyle = { "--yellow": settings.primaryColor } as CSSProperties;

  return (
    <div className="site-shell" style={siteStyle}>
      <SiteHeader />
      <main className={isHome ? "home-page" : "subpage"}>
        {!isHome && (
          <header className="subpage-intro section-wrap">
            {page.eyebrow && <p className="eyebrow"><span /> {page.eyebrow}</p>}
            <h1>{page.title}</h1>
            {page.description && <p>{page.description}</p>}
          </header>
        )}
        <ContentSections sections={page.sections} />
        {!isHome && page.showFooterCta !== false && (
          <section className="subpage-cta">
            <div className="section-wrap">
              <div>
                <p className="eyebrow">{settings.footerCtaEyebrow}</p>
                <h2>{settings.footerCtaTitle}</h2>
                <p>{settings.footerCtaDescription}</p>
              </div>
              <Link className="button button-yellow" href="/rendez-vous">{settings.footerCtaButtonLabel} <span aria-hidden="true">→</span></Link>
            </div>
          </section>
        )}
      </main>
      <SiteFooter />
      <div className="mobile-sticky-cta">
        <a href={phoneHref}>{settings.phoneActionLabel}</a>
        <Link href="/rendez-vous">{settings.bookingLabel}</Link>
      </div>
    </div>
  );
}
