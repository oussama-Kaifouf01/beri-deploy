import type { Metadata } from "next";
import { CmsPageView, generatePageMetadata } from "@/components/cms-page";

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata("confidentialite");
}

export default function PrivacyPage() {
  return <CmsPageView slug="confidentialite" />;
}
