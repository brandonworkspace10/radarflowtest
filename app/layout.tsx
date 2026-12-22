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
    default: "Radarflow: your AI employee for B2B outreach",
    template: "%s | Radarflow",
  },
  description:
    "Radarflow finds buyers, writes and sends the emails, follows up, and answers routine questions. Try it free on 50 of your past leads.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
