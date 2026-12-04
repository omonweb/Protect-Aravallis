import type { Metadata } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Lora, Plus_Jakarta_Sans, Noto_Sans_Devanagari } from "next/font/google";
import { LanguageProvider } from "@/lib/i18n/LanguageContext";
import "./globals.css";

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const notoSansDevanagari = Noto_Sans_Devanagari({
  variable: "--font-devanagari",
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://www.28nov26aravallibiospherereserve.org";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Protect the Aravallis",
  description:
    "Protect the Aravallis — citizen campaign and archive safeguarding the Aravalli Biosphere Reserve across 64+ districts. Send your appeal to the SC-appointed High-Powered Committee before November 30, 2026.",
  keywords: [
    "Aravalli",
    "Aravalli Biosphere Reserve",
    "Protect the Aravallis",
    "Save Aravalli",
    "HPC",
    "High-Powered Committee",
    "environment",
    "Delhi ridge",
    "Haryana",
    "Rajasthan",
    "Gujarat",
    "citizen appeal",
  ],
  authors: [{ name: "Protect the Aravallis Coalition" }],
  creator: "Protect the Aravallis Coalition",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Protect the Aravallis",
    title: "Protect the Aravallis",
    description:
      "Protect the Aravallis — send a citizen appeal to the SC-appointed High-Powered Committee before November 30, 2026 to safeguard the Aravalli Biosphere Reserve with 12 non-negotiable protections.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Protect the Aravallis — Aravalli Biosphere Reserve",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Protect the Aravallis",
    description:
      "Protect the Aravallis — send a citizen appeal to the SC-appointed HPC before Nov 30, 2026 to safeguard the Aravalli Biosphere Reserve with 12 non-negotiable protections.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();

  return (
    <html
      lang="en"
      className={`${lora.variable} ${plusJakartaSans.variable} ${notoSansDevanagari.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F4F1EA] text-[#181E1A] overflow-x-clip">
        <LanguageProvider>{children}</LanguageProvider>
        {gaId ? <GoogleAnalytics gaId={gaId} /> : null}
      </body>
    </html>
  );
}
