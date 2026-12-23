import type { Metadata } from "next";
import localFont from "next/font/local";
import { business } from "@/config/business";
import { site } from "@/config/site";
import "@/vendor/glisse/styles.css";
import "./globals.css";

const manrope = localFont({ src: "./fonts/Manrope.woff2", weight: "200 800", display: "swap", variable: "--manrope" });
const inter = localFont({ src: "./fonts/Inter.woff2", weight: "100 900", display: "swap", variable: "--inter" });

export const metadata: Metadata = {
  metadataBase: new URL(site.origin),
  title: site.title,
  description: business.description,
  robots: { index: site.indexable, follow: site.indexable },
  alternates: site.indexable ? { canonical: site.origin } : undefined,
  openGraph: {
    type: "website", siteName: business.name, locale: "en_AU", url: site.origin,
    title: site.title, description: business.description,
    images: [{ url: "/images/brand/share.jpg", width: 1200, height: 630, alt: "SURELO international trade" }],
  },
  twitter: { card: "summary_large_image", title: site.title, description: business.description, images: ["/images/brand/share.jpg"] },
  other: site.revision ? { "site-revision": site.revision } : undefined,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-AU" className={manrope.variable + " " + inter.variable} data-theme="light">
      <body>{children}</body>
    </html>
  );
}
