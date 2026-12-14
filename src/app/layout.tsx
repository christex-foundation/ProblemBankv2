import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import { PageTransition } from "@/design";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Problem Bank — Researched problems in Sierra Leone",
  description:
    "Christex Foundation's library of researched problems in Sierra Leone. Each entry sets out the problem and the evidence behind it.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <PageTransition>{children}</PageTransition>
      </body>
    </html>
  );
}
