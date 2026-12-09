import { generatePageMetadata } from "@/components/cms-page";
import { PageLayout } from "@/components/page-layout";
import { phone } from "@/lib/business";

export const generateMetadata = () => generatePageMetadata("confidentialite");

export default function PrivacyPage() {
  const retention = process.env.LEAD_RETENTION_DESCRIPTION;
  return <PageLayout eyebrow="Confidentialité" title="Politique de confidentialité" description="Comment Beri’s Keys utilise les informations transmises sur ce site." showFooterCta={false}>
    <article className="legal-copy">
      <h2>Responsable du traitement</h2>
      <p>Beri’s Keys, 6 rue du Général Humbert, hall 7, 75014 Paris. Vous pouvez nous joindre au <a href={phone.href}>{phone.label}</a>.</p>
      <h2>Votre demande d’estimation</h2>
      <p>Nous recueillons vos nom, prénom, adresse e-mail, téléphone et les renseignements sur chaque logement : code postal, surface, type et standing. Ces données servent à préparer l’estimation et à vous recontacter à votre demande, dans le cadre de mesures précontractuelles.</p>
      <p>Les demandes sont enregistrées dans notre système de gestion Strapi et accessibles aux personnes habilitées à y répondre. L’hébergeur peut intervenir pour assurer le fonctionnement du service.</p>
      {retention && <><h2>Conservation</h2><p>{retention}</p></>}
      <h2>Vos droits</h2>
      <p>Vous pouvez nous contacter pour exercer vos droits d’accès, de rectification, d’effacement, de limitation et, selon les conditions applicables, de portabilité. Vous pouvez aussi adresser une réclamation à la <a href="https://www.cnil.fr/fr/adresser-une-plainte">CNIL</a>.</p>
      <h2>Cookies et liens externes</h2>
      <p>Le site public ne charge pas de traceur d’audience ou de publicité. Si vous suivez un lien externe, le service de destination applique ses propres règles de confidentialité.</p>
    </article>
  </PageLayout>;
}
