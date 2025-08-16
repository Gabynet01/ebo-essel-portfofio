import React from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ScrollProgress } from "@/components/ScrollProgress/ScrollProgress";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Ebo Essel",
  description: "Portfolio website for Ebo Essel",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="hide-scrollbar">
      <body className={`${inter.className} antialiased text-[var(--text-primary-main)] bg-white`}>
        <Navbar />
        <ScrollProgress
          className={cn(
            "sticky top-0 h-1 rounded-r-full",
            "bg-[linear-gradient(to_right,rgba(0,100,200,0),#0064c8_75%,#0064c8_100%)]",
            "z-[100]"
          )}
        />
        {children}
        <Footer />
      </body>
    </html>
  );
}
