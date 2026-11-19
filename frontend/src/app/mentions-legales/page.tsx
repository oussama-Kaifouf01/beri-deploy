import type { Metadata } from "next";
import { CmsPageView, generatePageMetadata } from "@/components/cms-page";

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata("mentions-legales");
}

export default function LegalPage() {
  return <CmsPageView slug="mentions-legales" />;
}
