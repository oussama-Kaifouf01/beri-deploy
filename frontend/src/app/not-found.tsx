import Link from "next/link";
import { PageLayout } from "@/components/page-layout";

export default function NotFound() {
  return <PageLayout eyebrow="Erreur 404" title="Cette page est introuvable." description="Retrouvez notre conciergerie et nos services depuis l’accueil." showFooterCta={false}>
    <Link className="button button-yellow" href="/">Retour à l’accueil</Link>
  </PageLayout>;
}
