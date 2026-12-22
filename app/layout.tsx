import type { Metadata } from "next";
import "@fontsource-variable/dm-sans";
import "./globals.css";

export const metadata: Metadata = {
  title: "Radarflow — Your AI employee for B2B outreach",
  description:
    "Radarflow manages B2B email outreach to new buyers or leads you already have. Request a free 7-day lead revival trial with your existing list.",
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
