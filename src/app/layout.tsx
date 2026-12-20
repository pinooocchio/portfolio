import type { Metadata, Viewport } from "next";
import {
  Caveat,
  Cormorant_Garamond,
  JetBrains_Mono,
  Josefin_Sans,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { portfolioData } from "@/data/portfolio";

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-caveat",
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant-garamond",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const josefinSans = Josefin_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-josefin-sans",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#F7F5F0",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: `${portfolioData.name} — Portfolio`,
  description: portfolioData.hero.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${caveat.variable} ${cormorantGaramond.variable} ${jetbrainsMono.variable} ${josefinSans.variable} ${plusJakartaSans.variable}`}
    >
      <body className="bg-[#F7F5F0] text-[#18181B] antialiased selection:bg-[#1A3A8F]/15 selection:text-[#1A3A8F]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#18181B] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#1A3A8F]"
        >
          Skip to main content
        </a>
        <div className="paper-grain-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
