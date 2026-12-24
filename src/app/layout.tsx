import type { Metadata } from "next";
import { Fraunces, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-phi-taupe-71.vercel.app"),
  title: {
    default: "Gianni Pascual | Remote Bookkeeper & US Tax Preparation Support",
    template: "%s | Gianni Pascual",
  },
  description:
    "Gianni Pascual is a remote bookkeeper, QuickBooks Online ProAdvisor, and US tax preparation support specialist. Watch full demo videos of mock 1120-S, 1065, and 1040 returns prepared in ProConnect and Drake.",
  keywords: [
    "virtual bookkeeper",
    "QuickBooks Online ProAdvisor",
    "US tax support",
    "remote bookkeeping",
    "Xero",
    "Drake Tax",
    "ProConnect",
    "Form 1065",
    "Form 1120-S",
    "CPA firm support",
    "accounts receivable",
    "accounts payable",
  ],
  openGraph: {
    title: "Gianni Pascual | Remote Bookkeeper & US Tax Preparation Support",
    images: [{ url: "/og/og-home.png", width: 1200, height: 630 }],
    description:
      "Remote bookkeeping and US tax preparation support for accounting firms, shown on video in QuickBooks Online, ProConnect, and Drake.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable} ${mono.variable}`}>
      <body className="font-body antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-navy-900 focus:px-4 focus:py-2 focus:text-paper-50"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
