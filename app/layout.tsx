import type { Metadata } from "next";
import React from "react";
import { Inter } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/utils/LanguageContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "LegalAI.LK — Sri Lankan Legal Intelligence | නීති LK",
  description:
    "Get instant, citation-backed answers to your Sri Lankan legal questions in English and Sinhala. Powered by AI, grounded in Sri Lankan law.",
  keywords: ["Sri Lanka", "legal", "AI", "law", "Sinhala", "English", "legal advice", "නීතිය"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className="overflow-x-hidden" lang="en">
      <body className={`${inter.variable} font-sans`}>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
