import type { Metadata } from "next";
import { CmsPageView, generatePageMetadata } from "@/components/cms-page";

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata("services");
}

export default function ServicesPage() {
  return <CmsPageView slug="services" />;
}
