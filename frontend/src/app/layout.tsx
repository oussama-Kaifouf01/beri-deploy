import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/cms";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return {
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
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
