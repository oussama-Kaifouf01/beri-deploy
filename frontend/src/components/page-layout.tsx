import type { CSSProperties, ReactNode } from "react";
import { ContactCta, MobileActions, SiteFooter, SiteHeader } from "@/components/site";
import { getSiteSettings } from "@/lib/cms";
import { CardMotion } from "@/components/card-motion";
import { ScrollReveal } from "@/components/scroll-reveal";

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
  const siteStyle = { "--yellow": settings.primaryColor } as CSSProperties;

  return (
    <div className="site-shell" style={siteStyle}>
      <CardMotion />
      <ScrollReveal />
      <SiteHeader />
      <main className="subpage">
        <header className="subpage-intro section-wrap">
          <p className="eyebrow"><span /> {eyebrow}</p>
          <h1>{title}</h1>
          <p>{description}</p>
        </header>
        <div className="section-wrap subpage-content">{children}</div>
        {showFooterCta && <ContactCta />}
      </main>
      <SiteFooter />
      <MobileActions />
    </div>
  );
}
