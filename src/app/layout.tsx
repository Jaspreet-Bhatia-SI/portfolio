import type { Metadata } from "next";
import { Geist, Geist_Mono, UnifrakturMaguntia, Playfair_Display, Libre_Baskerville } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const blackletter = UnifrakturMaguntia({
  weight: "400",
  variable: "--font-blackletter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  weight: ["700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-editorial-display",
  subsets: ["latin"],
});

const baskerville = Libre_Baskerville({
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-editorial-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jaspreet Bhatia (JBSI) — Full-Stack AI Developer & Cloud Engineer",
  description:
    "Portfolio of Jaspreet Bhatia (JBSI) — Building autonomous AI agents, scalable full-stack platforms like Foodzie & Curator AI, and developer CLI tools.",
  keywords: [
    "Jaspreet Bhatia",
    "JBSI",
    "Full-Stack AI Developer",
    "Cloud Engineer",
    "Curator AI",
    "Foodzie",
    "Next.js Portfolio",
  ],
  openGraph: {
    title: "Jaspreet Bhatia (JBSI) — Full-Stack AI Developer & Cloud Engineer",
    description:
      "Autonomous AI agents, full-stack platforms, and cloud infrastructure engineered by Jaspreet Bhatia.",
    type: "website",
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
      className={`${geistSans.variable} ${geistMono.variable} ${blackletter.variable} ${playfair.variable} ${baskerville.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-zinc-950 text-zinc-100 font-sans selection:bg-amber-500/30 selection:text-amber-200">
        {children}
      </body>
    </html>
  );
}
