import Link from "next/link";
import type { ReactNode } from "react";
import { cacheLife } from "next/cache";
import { getSiteSettings } from "@/lib/cms";
import { fallbackSettings } from "@/lib/fallback-content";
import { phone } from "@/lib/business";
import { Navigation } from "@/components/navigation";

export { FaqList } from "@/components/faq-list";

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

async function Copyright() {
  "use cache";
  cacheLife("days");
  return <span>© {new Date().getFullYear()} Beri’s Keys — Tous droits réservés.</span>;
}

export async function SiteHeader() {
  const settings = await getSiteSettings();

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/">
          <span className="brand-name">{settings.brandName}<span className="brand-square" /></span>
          <span className="brand-subtitle">{settings.brandDescriptor}</span>
        </Link>
        <Navigation links={settings.navigation} />
        <div className="header-actions">
          <a className="phone-link" href={phone.href}><span aria-hidden="true">☎</span> {phone.label}</a>
          <Link className="button button-black header-booking" href="/rendez-vous">{settings.bookingLabel}</Link>
        </div>
        <Navigation links={settings.navigation} mobile />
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
        </Link>
        <p className="footer-tagline">{settings.footerDescription}</p>
        <div className="footer-socials">
          {[...settings.socialLinks, ...fallbackSettings.socialLinks.filter((item) =>
            !settings.socialLinks.some(({ url }) => url === item.url))].filter(({ url, icon }) =>
            icon === "instagram" ? /^https:\/\/(?:www\.)?instagram\.com\/[\w.]+\/?$/.test(url) :
              icon === "linkedin" && /^https:\/\/(?:www\.)?linkedin\.com\/(?:company|in)\/[\w-]+\/?$/.test(url)
          ).map((item) => (
            <a href={item.url} key={`${item.label}-${item.url}`} target={item.url.startsWith("http") ? "_blank" : undefined} rel={item.url.startsWith("http") ? "noreferrer" : undefined} aria-label={`${item.label} de ${settings.brandName}`}>
              <SocialIcon icon={item.icon} />
            </a>
          ))}
        </div>
      </div>
      <div className="footer-bottom">
        <nav aria-label="Informations légales">
          {fallbackSettings.footerLinks.map(({ label, url }) => <SiteLink href={url} key={url}>{label}</SiteLink>)}
        </nav>
        <Copyright />
      </div>
    </footer>
  );
}

export function MobileActions() {
  return <nav className="mobile-sticky-cta" aria-label="Contact rapide">
    <a href={phone.href}><span aria-hidden="true">☎</span> Appeler</a>
    <Link href="/rendez-vous"><span aria-hidden="true">▦</span> Réserver un appel</Link>
  </nav>;
}

export async function ContactCta() {
  const settings = await getSiteSettings();
  return <section className="closing-cta">
    <div className="section-wrap closing-inner">
      <div>
        <p className="eyebrow">{settings.footerCtaEyebrow}</p>
        <h2>{settings.footerCtaTitle.split(/(meilleur point de départ\.)/i).map((part, index) =>
          /^meilleur point de départ\.$/i.test(part) ? <em key={index}>{part}</em> : part)}</h2>
        <p>{settings.footerCtaDescription}</p>
        <ul className="contact-reassurance"><li>Réponse rapide sous 24h</li><li>Échange personnalisé</li><li>Sans engagement</li></ul>
      </div>
      <div className="closing-actions">
        <Link className="button button-yellow" href="/estimation">{settings.footerCtaButtonLabel}</Link>
        <a className="button button-dark-outline" href={phone.href}>{phone.label}</a>
      </div>
    </div>
  </section>;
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
