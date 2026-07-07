import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import DynamicBackground from "@/components/DynamicBackground";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shantanav Kapse | AI Software Engineer",
  description: "Professional portfolio showcasing backend engineering, AI/ML integration, and full-stack development expertise. Specialized in building scalable, production-ready systems.",
  keywords: ["Backend Developer", "Software Engineer", "Backend Engineering", "AI/ML", "Full-Stack Development", "FastAPI", "Django", "Next.js"],
  authors: [{ name: "Shantanav Kapse" }],
  openGraph: {
    title: "Shantanav Kapse | AI Software Engineer",
    description: "Building Scalable Backends & AI-Powered Solutions",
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
      <body className={`${inter.className} antialiased relative`}>
        <DynamicBackground />
        <Navbar />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
