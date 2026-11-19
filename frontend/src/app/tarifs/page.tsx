import type { Metadata } from "next";
import { CmsPageView, generatePageMetadata } from "@/components/cms-page";

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata("tarifs");
}

export default function TarifsPage() {
  return <CmsPageView slug="tarifs" />;
}
