import type { Metadata } from "next";
import { CmsPageView, generatePageMetadata } from "@/components/cms-page";

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata("home");
}

export default function HomePage() {
  return <CmsPageView slug="home" />;
}
