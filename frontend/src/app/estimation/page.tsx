import type { Metadata } from "next";
import { CmsPageView, generatePageMetadata } from "@/components/cms-page";

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata("estimation");
}

export default function EstimationPage() {
  return <CmsPageView slug="estimation" />;
}
