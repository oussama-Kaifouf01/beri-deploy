import type { Metadata } from "next";
import { DM_Sans, DM_Serif_Display } from "next/font/google";
import { getSiteSettings } from "@/lib/cms";
import { siteOrigin } from "@/lib/seo";
import "./globals.css";
import "./spacing.css";

const sans = DM_Sans({ subsets: ["latin"], variable: "--dm-sans", display: "swap" });
const serif = DM_Serif_Display({ weight: "400", subsets: ["latin"], variable: "--dm-serif", display: "swap" });

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return {
    metadataBase: siteOrigin,
    verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
    title: {
      default: `${settings.brandName} | ${settings.brandDescriptor}`,
      template: `%s | ${settings.brandName}`,
    },
    description:
      "Conciergerie de location courte durée à Paris et en Île-de-France. Un accompagnement humain, transparent et personnalisé.",
  };
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr">
      <body className={`${sans.variable} ${serif.variable} min-h-screen antialiased`}>{children}</body>
    </html>
  );
}
