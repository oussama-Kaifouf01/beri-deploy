import type { Metadata } from "next";
import { CmsPageView, generatePageMetadata } from "@/components/cms-page";

type Props = { params: Promise<{ slug: string }> };

export const instant = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return generatePageMetadata(slug);
}

export default async function CmsContentPage({ params }: Props) {
  const { slug } = await params;
  return <CmsPageView slug={slug} />;
}
