import type { Metadata, Viewport } from "next";
import {
  Cinzel,
  Cormorant_Garamond,
  DM_Sans,
  Great_Vibes,
} from "next/font/google";
import { weddingConfig } from "@/config/wedding";
import { formatWeddingDate } from "@/lib/date-utils";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const greatVibes = Great_Vibes({
  variable: "--font-script",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

const formattedDate =
  weddingConfig.wedding.displayDate ||
  formatWeddingDate(weddingConfig.wedding.date);

const pageTitle = `${weddingConfig.couple.groom} & ${weddingConfig.couple.bride} — Royal Wedding Invitation`;
const pageDescription = `${weddingConfig.families.invitationText}, join us in celebrating the wedding of ${weddingConfig.couple.groomFullName} and ${weddingConfig.couple.brideFullName} on ${formattedDate} at ${weddingConfig.venue.name}, ${weddingConfig.venue.address}.`;
const ogImage =
  weddingConfig.seo?.ogImage ||
  weddingConfig.media.heroImage ||
  "/images/couple-illustration.jpg";

const siteUrl =
  weddingConfig.seo?.siteUrl ||
  process.env.NEXT_PUBLIC_SITE_URL ||
  "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: pageTitle,
  description: pageDescription,
  keywords: [
    `${weddingConfig.couple.groom} and ${weddingConfig.couple.bride}`,
    weddingConfig.couple.hashtag || "Royal Indian Wedding",
    weddingConfig.venue.name,
    "Wedding Invitation",
  ],
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 800,
        alt: `${weddingConfig.couple.groom} & ${weddingConfig.couple.bride} Royal Wedding`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: [ogImage],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: weddingConfig.design.primaryColor,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable} ${cinzel.variable} ${greatVibes.variable}`}
    >
      <body className="min-h-screen antialiased selection:bg-[#651D32]/20 selection:text-[#651D32]">
        {children}
      </body>
    </html>
  );
}
