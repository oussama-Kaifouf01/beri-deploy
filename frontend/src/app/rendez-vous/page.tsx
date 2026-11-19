import type { Metadata } from "next";
import { CmsPageView, generatePageMetadata } from "@/components/cms-page";

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata("rendez-vous");
}

export default function BookingPage() {
  return <CmsPageView slug="rendez-vous" />;
}
