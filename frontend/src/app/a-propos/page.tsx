import type { Metadata } from "next";
import { CmsPageView, generatePageMetadata } from "@/components/cms-page";

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata("a-propos");
}

export default function AboutPage() {
  return <CmsPageView slug="a-propos" />;
}
