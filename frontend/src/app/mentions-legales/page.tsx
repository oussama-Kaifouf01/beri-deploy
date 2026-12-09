import type { Metadata } from "next";
import { generatePageMetadata } from "@/components/cms-page";
import { PageLayout } from "@/components/page-layout";
import { phone } from "@/lib/business";

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata("mentions-legales");
}

export default function LegalPage() {
  const hosting = process.env.LEGAL_HOST_DETAILS;
  return <PageLayout eyebrow="Informations légales" title="Mentions légales" description="Informations sur l’éditeur du site Beri’s Keys." showFooterCta={false}>
    <article className="legal-copy">
      <h2>Éditeur</h2>
      <p>Beri’s Keys, société par actions simplifiée au capital de 500 €, immatriculée sous le SIREN 928 570 829 et le SIRET 928 570 829 00012.</p>
      <p>Siège social : 6 rue du Général Humbert, hall 7, 75014 Paris.</p>
      <p>Contact : <a href={phone.href}>{phone.label}</a>.</p>
      {process.env.PUBLICATION_DIRECTOR && <p>Direction de la publication : {process.env.PUBLICATION_DIRECTOR}.</p>}
      {hosting && <><h2>Hébergement</h2><p>{hosting}</p></>}
    </article>
  </PageLayout>;
}
