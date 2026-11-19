import Link from "next/link";
import type { ReactNode } from "react";
import { getSiteSettings } from "@/lib/cms";

type FaqItem = { question: string; answer: string };

function SiteLink({ href, children }: { href: string; children: ReactNode }) {
  return href.startsWith("/") && !href.startsWith("//")
    ? <Link href={href}>{children}</Link>
    : <a href={href}>{children}</a>;
}

function SocialIcon({ icon }: { icon: string }) {
  if (icon === "instagram") {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle className="instagram-dot" cx="18" cy="6" r="1" /></svg>;
  }
  if (icon === "linkedin") {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v10M5 5v.1M10 19v-6a4 4 0 0 1 8 0v6M10 9v10" /></svg>;
  }
  return <span aria-hidden="true">{icon.slice(0, 1).toUpperCase()}</span>;
}

export async function SiteHeader() {
  const settings = await getSiteSettings();
  const phoneHref = settings.phoneNumber.startsWith("tel:")
    ? settings.phoneNumber
    : `tel:${settings.phoneNumber}`;

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" aria-label={`${settings.brandName}, accueil`}>
          <span className="brand-name">{settings.brandName}<span className="brand-square" /></span>
          <span className="brand-subtitle">{settings.brandDescriptor}</span>
        </Link>
        <nav className="desktop-nav" aria-label="Navigation principale">
          {settings.navigation.map(({ label, url }) => <SiteLink key={`${label}-${url}`} href={url}>{label}</SiteLink>)}
        </nav>
        <div className="header-actions">
          <a className="phone-link" href={phoneHref}>☎ <span>{settings.phoneLabel}</span></a>
          <Link className="button button-black header-booking" href="/rendez-vous">{settings.bookingLabel}</Link>
        </div>
        <details className="mobile-menu">
          <summary aria-label="Ouvrir le menu"><span /><span /></summary>
          <nav aria-label="Navigation mobile">
            {settings.navigation.map(({ label, url }) => <SiteLink key={`${label}-${url}`} href={url}>{label}</SiteLink>)}
            <Link className="button button-yellow" href="/rendez-vous">{settings.bookingLabel}</Link>
            <a className="button button-outline" href={phoneHref}>{settings.phoneLabel}</a>
          </nav>
        </details>
      </div>
    </header>
  );
}

export async function SiteFooter() {
  const settings = await getSiteSettings();
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <Link className="brand footer-brand" href="/">
          <span className="brand-name">{settings.brandName}<span className="brand-square" /></span>
          <span className="brand-subtitle">{settings.footerDescription}</span>
        </Link>
        <p className="footer-tagline">{settings.footerSlogan}</p>
        <div className="footer-socials">
          {settings.socialLinks.map((item) => (
            <a href={item.url} key={`${item.label}-${item.url}`} target={item.url.startsWith("http") ? "_blank" : undefined} rel={item.url.startsWith("http") ? "noreferrer" : undefined} aria-label={`${item.label} de ${settings.brandName}`}>
              <SocialIcon icon={item.icon} />
            </a>
          ))}
        </div>
      </div>
      <div className="footer-bottom">
        <nav aria-label="Informations légales">
          {settings.footerLinks.map(({ label, url }) => <SiteLink href={url} key={`${label}-${url}`}>{label}</SiteLink>)}
        </nav>
        <span>{settings.copyrightText}</span>
      </div>
    </footer>
  );
}

export function PageIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="page-intro">
      <p className="eyebrow"><span /> {eyebrow}</p>
      <h2>{title}</h2>
      {children && <p className="intro-copy">{children}</p>}
    </div>
  );
}

export function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="faq-list">
      {items.map(({ question, answer }) => (
        <details className="faq-item" key={question}>
          <summary>{question}<span aria-hidden="true">+</span></summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
}
