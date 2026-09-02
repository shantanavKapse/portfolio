import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono, Caveat } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import ScrollProgress from "@/components/ScrollProgress";
import SectionNav from "@/components/SectionNav";
import CommandMenu from "@/components/CommandMenu";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
});

const caveat = Caveat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-cursive",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://portfolio-shantanav.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Shantanav Kapse | Fullstack & Generative AI Engineer",
  description: "Building scalable backends, RAG pipelines, and LLM-powered systems. Specialized in Python, FastAPI, distributed architectures, and production-grade AI infrastructure.",
  keywords: ["Fullstack Engineer", "Generative AI", "LLM", "RAG", "FastAPI", "Python", "Backend Engineering", "Software Engineer", "Distributed Systems"],
  authors: [{ name: "Shantanav Kapse", url: SITE_URL }],
  creator: "Shantanav Kapse",
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: "Shantanav Kapse | Fullstack & Generative AI Engineer",
    description: "Building scalable backends, RAG pipelines, and LLM-powered systems. Specialized in Python, FastAPI, and production AI infrastructure.",
    url: SITE_URL,
    siteName: "Shantanav Kapse Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shantanav Kapse | Fullstack & Generative AI Engineer",
    description: "Building scalable backends, RAG pipelines, and LLM-powered systems.",
    creator: "@shantanavKapse",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} ${caveat.variable} ${inter.className} antialiased`}>
        <ScrollProgress />
        <SectionNav />
        <CommandMenu />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
