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
    default: "Radarflow: we follow up on your old quotes for you",
    template: "%s | Radarflow",
  },
  description:
    "A fully managed service that writes, sends and follows up by email with leads that went quiet. Start with a $500, 30-day pilot.",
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
