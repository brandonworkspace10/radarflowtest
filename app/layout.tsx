import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import "@fontsource-variable/dm-sans";
import "./globals.css";
import { siteUrl } from "./site-data";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  // "./" resolves to each page's own address, so search engines list the main domain only.
  alternates: { canonical: "./" },
  openGraph: { siteName: "Radarflow", type: "website", url: "./" },
  twitter: { card: "summary_large_image" },
  title: {
    default: "Radarflow: managed email follow-up and new leads",
    template: "%s | Radarflow",
  },
  description:
    "Radarflow finds potential customers, identifies decision-makers, and handles targeted email outreach and follow-ups to bring new business opportunities to you.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
