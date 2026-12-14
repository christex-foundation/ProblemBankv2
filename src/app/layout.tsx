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
    "Christex Foundation's library of researched problems in Sierra Leone. Each entry includes the evidence and the documents a team needs to start building.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <PageTransition>{children}</PageTransition>
      </body>
    </html>
  );
}
