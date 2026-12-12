import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Navbar } from "@/components/Navbar";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Footer, WhatsAppFloat } from "@/components/Footer";
import { asset, site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Upgrade your business with AI and technology`, template: `%s | ${site.name}` },
  description:
    "The Future Stack, Guwahati: attendance, HR and payroll, CRM, ERP, Tally integration, billing and GST, automation and AI, and business websites for businesses in Assam.",
  keywords: ["software company Guwahati", "Tally integration Assam", "CRM Guwahati", "HR payroll software Assam", "website developer Guwahati", "business automation"],
  openGraph: { type: "website", siteName: site.name, locale: "en_IN", images: [asset("/logo/the-future-stack-logo-full.png")] },
  icons: { icon: [{ url: asset("/logo/favicon.ico"), sizes: "any" }, { url: asset("/logo/favicon-32.png"), sizes: "32x32", type: "image/png" }], apple: asset("/logo/favicon-180.png") },
};

export const viewport: Viewport = { themeColor: "#0f2a20", colorScheme: "light" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        <ScrollProgress />
        <Navbar />
        {children}
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
