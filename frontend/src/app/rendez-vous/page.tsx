import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { generatePageMetadata } from "@/components/cms-page";
import { PageLayout } from "@/components/page-layout";
import { bookingUrl, phone } from "@/lib/business";

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata("rendez-vous");
}

export default function BookingPage() {
  const url = bookingUrl();
  if (url) redirect(url);
  return <PageLayout eyebrow="Premier échange" title="Réserver un appel gratuit" description="Parlons de votre logement et de vos objectifs, sans engagement." showFooterCta={false}>
    <p>Pour convenir d’un créneau, appelez-nous ou transmettez-nous une demande d’estimation.</p>
    <div className="hero-actions">
      <a className="button button-yellow" href={phone.href}>{phone.label}</a>
      <Link className="button button-outline" href="/estimation">Demander une estimation</Link>
    </div>
  </PageLayout>;
}
