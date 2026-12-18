import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ConsentManager } from "@/components/analytics/Consent";
import { JsonLd } from "@/components/ui/JsonLd";
import { businessConfig } from "@/config/business";
import { siteSchemas } from "@/lib/seo";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL(businessConfig.domain),
  title: { default: "Shopping Helpdesk | Independent Online Shopping Assistance", template: "%s" },
  description: "Get independent guidance for online shopping questions, purchase-related inquiries, order information and delivery resources.",
  applicationName: businessConfig.name,
  authors: [{ name: businessConfig.name, url: businessConfig.domain }],
  creator: businessConfig.name,
  publisher: businessConfig.name,
  manifest: "/manifest.webmanifest",
  icons: { icon: "/icon.svg", apple: "/apple-touch-icon.png" },
  formatDetection: { telephone: true, email: true, address: false },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  verification: { google: process.env.NEXT_PUBLIC_SITE_VERIFICATION_GOOGLE || undefined, other: process.env.NEXT_PUBLIC_SITE_VERIFICATION_BING ? { "msvalidate.01": process.env.NEXT_PUBLIC_SITE_VERIFICATION_BING } : undefined },
};

export const viewport: Viewport = { themeColor: "#FFF8F1", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US" className={inter.variable}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-xl focus:bg-cta focus:px-4 focus:py-2 focus:text-ctafg">
          Skip to main content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <ConsentManager />
        <JsonLd data={siteSchemas()} />
      </body>
    </html>
  );
}
