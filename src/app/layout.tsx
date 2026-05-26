import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "GhostFlow — Never Disappear From The Algorithm Again",
  description:
    "AI-powered creator continuity system. GhostFlow keeps your Instagram active automatically — even when life gets busy. Ghost Mode, AI survival posting, content vault, and momentum protection.",
  keywords: [
    "instagram automation",
    "creator tools",
    "social media scheduling",
    "AI content",
    "ghost mode",
    "creator continuity",
  ],
  openGraph: {
    title: "GhostFlow — Never Disappear From The Algorithm Again",
    description:
      "AI-powered creator continuity system that keeps your Instagram alive automatically.",
    type: "website",
  },
};

import { AuthProvider } from "@/hooks/use-auth";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-background text-foreground antialiased">
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
