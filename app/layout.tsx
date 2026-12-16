import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { BASE_URL } from "@/lib/config";
import { SiteHeader } from "@/components/layouts/site-header";
import { SiteFooter } from "@/components/layouts/site-footer";
import { ScrollToTopOnReload } from "@/components/layouts/scroll-to-top-on-reload";
import {
  getHeaderData,
  getViberHref,
  getWhatsappHref,
  mapHeaderMenu,
} from "@/lib/api/header";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),

  alternates: {
    canonical: "./",
  },

  title: {
    default: "Mindful Treks & Wellness Journeys in Nepal",
    template: "%s | Mountain Trail Nepal",
  },

  description:
    "Join guided day hikes, wellness treks, yoga and meditation retreats, and Ayurveda and sound healing experiences across Nepal with certified wilderness and yoga guides.",

  applicationName: "Mountain Trail Nepal",
  keywords:
    "Nepal Trekking, Wellness Retreats, Yoga and Meditation, Ayurveda, Mountain Trail Nepal",

  openGraph: {
    title: "Mindful Treks & Wellness Journeys in Nepal",
    description:
      "Join guided day hikes, wellness treks, yoga and meditation retreats, and Ayurveda and sound healing experiences across Nepal.",
    url: BASE_URL,
    siteName: "Mountain Trail Nepal",
    locale: "en_US",
    type: "website",
  },
};


export default async function RootLayout({ children }: LayoutProps<"/">) {
    const header = await getHeaderData();

  return (
    <html lang="en" className={`${geist.variable} h-full antialiased`}>
      <body className="font-primary">
        <ScrollToTopOnReload />
        <SiteHeader
          navigation={mapHeaderMenu(header?.menu)}
          logo={header?.header_logo || null}
          whatsappHref={getWhatsappHref(header?.whatsapp_number)}
          viberHref={getViberHref(header?.viber_number)}
        />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}