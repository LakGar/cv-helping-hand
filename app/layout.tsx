import type { Metadata } from "next";
import { Basic, Geist_Mono, Inter } from "next/font/google";

import "./globals.css";

const basic = Basic({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-basic",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  title: "Central Valley Helping Hands | Community Service in Manteca, CA",
  description:
    "Central Valley Helping Hands is a Manteca-based community service group bringing neighbors together through kindness, compassion, and unity. Join us to support families and individuals across Manteca, Lathrop, Stockton, Tracy, Ripon, Modesto, and the Central Valley.",
  keywords: [
    "Central Valley Helping Hands",
    "Manteca community service",
    "Manteca volunteer group",
    "Central Valley volunteers",
    "San Joaquin County community support",
    "helping families in Manteca",
    "Lathrop volunteers",
    "Stockton community service",
    "Tracy CA nonprofit",
    "Ripon community support",
    "Modesto volunteers",
    "neighbors helping neighbors",
  ],
  openGraph: {
    title: "Central Valley Helping Hands | Community Service in Manteca, CA",
    description:
      "Central Valley Helping Hands is a Manteca-based movement supporting families and neighbors throughout San Joaquin County and the Central Valley.",
    siteName: "Central Valley Helping Hands",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Central Valley Helping Hands | Community Service in Manteca, CA",
    description:
      "Join a humanity-first community service movement in Manteca supporting neighbors across the Central Valley.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${basic.variable} ${inter.variable} ${geistMono.variable}`}
    >
      <body className="font-inter antialiased">{children}</body>
    </html>
  );
}
