import type { Metadata } from "next";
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

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Protect the Aravalli — Safeguard Every Ridge & Foothill",
    template: "%s | Protect the Aravalli",
  },
  description:
    "Citizen campaign to protect the entire 692 km Aravalli Range from an arbitrary 100-metre local-relief cutoff. Send your appeal to the Supreme Court High-Powered Committee before November 30, 2026.",
  keywords: [
    "Aravalli",
    "Protect the Aravalli",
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
  authors: [{ name: "Protect the Aravalli Coalition" }],
  creator: "Protect the Aravalli Coalition",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Protect the Aravalli",
    title: "Protect the Aravalli — Safeguard Every Ridge & Foothill",
    description:
      "Send a citizen appeal to the Supreme Court High-Powered Committee before November 30, 2026. Reject the 100-metre Aravalli cutoff.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Protect the Aravalli — 692 km Living Shield",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Protect the Aravalli — Safeguard Every Ridge & Foothill",
    description:
      "Send a citizen appeal to the HPC before Nov 30, 2026. Reject the 100-metre Aravalli cutoff.",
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
  return (
    <html
      lang="en"
      className={`${lora.variable} ${plusJakartaSans.variable} ${notoSansDevanagari.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F4F1EA] text-[#181E1A] overflow-x-clip">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
