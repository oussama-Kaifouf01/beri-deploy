import type { Metadata } from "next";
import { CmsPageView, generatePageMetadata } from "@/components/cms-page";

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata("cookies");
}

export default function CookiesPage() {
  return <CmsPageView slug="cookies" />;
}
