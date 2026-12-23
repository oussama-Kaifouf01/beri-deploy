import type { Metadata } from "next";
import { generatePageMetadata } from "@/components/cms-page";
import { PageLayout } from "@/components/page-layout";
import { BookingCalendar } from "@/components/booking-calendar";

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata("rendez-vous");
}

export default function BookingPage() {
  return <PageLayout eyebrow="Réserver un appel" title="Un échange simple et rapide." description="En quelques clics, réservez un rendez-vous téléphonique pour parler de votre projet." showFooterCta={false}><BookingCalendar /></PageLayout>;
}
