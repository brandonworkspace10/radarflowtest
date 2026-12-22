import type { Metadata } from "next";
import "@fontsource-variable/dm-sans";
import "./globals.css";

export const metadata: Metadata = {
  title: "Radarflow — Your AI employee for B2B outreach",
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
