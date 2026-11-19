import type { Metadata } from "next";
import { CmsPageView, generatePageMetadata } from "@/components/cms-page";

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata("blog");
}

export default function BlogPage() {
  return <CmsPageView slug="blog" />;
}
