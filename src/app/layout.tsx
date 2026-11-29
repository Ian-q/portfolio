import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Noto_Serif_Display } from "next/font/google";
import "./globals.css";

// Heavy condensed sans: the black-on-amber bar type.
const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "800"],
  variable: "--font-cond",
  display: "swap",
});

// Heavy serif with a width axis: the compressed title-card type.
const notoSerif = Noto_Serif_Display({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-card",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ian Adelman — Portfolio",
  description:
    "Ian Adelman — Founder & CTO of Elementrailer. Embedded systems, distributed propulsion, real-time control.",
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${barlow.variable} ${notoSerif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
