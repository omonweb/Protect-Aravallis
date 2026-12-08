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

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://www.28nov26aravallibiospherereserve.org"
).replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Protect the Aravallis | Save Aravalli Biosphere Reserve Campaign",
    template: "%s | Protect the Aravallis",
  },
  description:
    "Save Aravalli and protect the Aravalli Biosphere Reserve across 64+ districts. Endorse the citizen appeal to the SC-appointed High-Powered Committee for 12 non-negotiable protections.",
  alternates: {
    canonical: "/",
  },
  authors: [{ name: "Protect the Aravallis Coalition" }],
  creator: "Protect the Aravallis Coalition",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Protect the Aravallis",
    title: "Protect the Aravallis | Save Aravalli Biosphere Reserve",
    description:
      "Citizen campaign and archive to save the Aravalli Hills. Endorse the appeal to the SC-appointed High-Powered Committee for 12 non-negotiable protections.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Protect the Aravallis — Save Aravalli Biosphere Reserve",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@AravalliBioS",
    creator: "@AravalliBioS",
    title: "Protect the Aravallis | Save Aravalli Biosphere Reserve",
    description:
      "Save the Aravalli Hills — endorse the citizen appeal to the SC-appointed High-Powered Committee for 12 non-negotiable protections.",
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

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Protect the Aravallis Coalition",
      alternateName: [
        "Protect the Aravallis",
        "Save Aravalli",
        "Save the Aravallis",
        "Aravalli Biosphere Reserve Campaign",
      ],
      url: siteUrl,
      logo: `${siteUrl}/og-image.jpg`,
      sameAs: [
        "https://www.instagram.com/AravalliBiosphere",
        "https://x.com/AravalliBioS",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Protect the Aravallis",
      alternateName: ["Save Aravalli", "Save the Aravallis"],
      publisher: { "@id": `${siteUrl}/#organization` },
      inLanguage: ["en-IN", "hi-IN"],
    },
  ],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider>{children}</LanguageProvider>
        {gaId ? <GoogleAnalytics gaId={gaId} /> : null}
      </body>
    </html>
  );
}