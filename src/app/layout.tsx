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

export const metadata: Metadata = {
  title: "Shantanav Kapse | Fullstack & Generative AI Engineer",
  description: "Building scalable backends, RAG pipelines, and LLM-powered systems. Specialized in Python, FastAPI, distributed architectures, and production-grade AI infrastructure.",
  keywords: ["Fullstack Engineer", "Generative AI", "LLM", "RAG", "FastAPI", "Python", "Backend Engineering", "Software Engineer"],
  authors: [{ name: "Shantanav Kapse" }],
  openGraph: {
    title: "Shantanav Kapse | Fullstack & Generative AI Engineer",
    description: "Building scalable backends & AI-powered systems",
    type: "website",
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
