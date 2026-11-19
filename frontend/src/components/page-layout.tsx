import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "@/components/site";
import { getSiteSettings } from "@/lib/cms";

export async function PageLayout({
  eyebrow,
  title,
  description,
  children,
  showFooterCta = true,
}: {
  eyebrow: string;
  title: ReactNode;
  description: string;
  children: ReactNode;
  showFooterCta?: boolean;
}) {
  const settings = await getSiteSettings();
  const phoneHref = settings.phoneNumber.startsWith("tel:")
    ? settings.phoneNumber
    : `tel:${settings.phoneNumber}`;
  const siteStyle = { "--yellow": settings.primaryColor } as CSSProperties;

  return (
    <div className="site-shell" style={siteStyle}>
      <SiteHeader />
      <main className="subpage">
        <header className="subpage-intro section-wrap">
          <p className="eyebrow"><span /> {eyebrow}</p>
          <h1>{title}</h1>
          <p>{description}</p>
        </header>
        <div className="section-wrap subpage-content">{children}</div>
        {showFooterCta && <section className="subpage-cta">
          <div className="section-wrap">
            <div>
              <p className="eyebrow">{settings.footerCtaEyebrow}</p>
              <h2>{settings.footerCtaTitle}</h2>
              <p>{settings.footerCtaDescription}</p>
            </div>
            <Link className="button button-yellow" href="/rendez-vous">{settings.footerCtaButtonLabel} <span aria-hidden="true">→</span></Link>
          </div>
        </section>}
      </main>
      <SiteFooter />
      <div className="mobile-sticky-cta">
        <a href={phoneHref}>{settings.phoneActionLabel}</a>
        <Link href="/rendez-vous">{settings.bookingLabel}</Link>
      </div>
    </div>
  );
}
