import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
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
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full bg-zinc-950 text-zinc-100 font-sans selection:bg-amber-500/30 selection:text-amber-200">
        {children}
      </body>
    </html>
  );
}
