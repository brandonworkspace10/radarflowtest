import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import "@fontsource-variable/dm-sans";
import "./globals.css";
import { GoogleTag } from "./google-tag";
import { definition, siteUrl } from "./site-data";
import { OrganizationData } from "./structured-data";
import { VisitSource } from "./visit";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  // "./" resolves to each page's own address, so search engines list the main domain only.
  alternates: { canonical: "./" },
  openGraph: { siteName: "RadarFlow", type: "website", url: "./" },
  twitter: { card: "summary_large_image" },
  title: {
    default: "B2B lead follow-up and prospecting, done for you | RadarFlow",
    template: "%s | RadarFlow",
  },
  description: definition,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <GoogleTag />
      </head>
      <body className="antialiased">
        <OrganizationData />
        {children}
        <VisitSource />
        <Analytics />
      </body>
    </html>
  );
}
