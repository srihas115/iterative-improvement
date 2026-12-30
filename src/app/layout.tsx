import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Iterative Improvement — 2027 Vision Board",
  description:
    "An interactive gunmetal-and-UIUC neural constellation mapping my 2027 vision: transferring to UIUC for Statistics & CS, turning 20, discipline, Lord Ganesha, Apple engineering craft, research, and compounding growth.",
  openGraph: {
    title: "Iterative Improvement — 2027",
    description:
      "Sleek interactive digital-art vision board inspired by neural networks, mathematics, statistics, and the cosmos.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#121619",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[#121619] text-[#E1E8EF] antialiased selection:bg-[#559CFF]/30">
        {children}
      </body>
    </html>
  );
}
