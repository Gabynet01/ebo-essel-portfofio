import React from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ScrollProgress } from "@/components/ScrollProgress/ScrollProgress";
import Navbar from "./components/Navbar/Navbar";
import { WindowProvider } from "@/contexts/useWindowContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Ebo Essel",
  description: "Portfolio website for Ebo Essel",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="hide-scrollbar">
      <body
        className={`${inter.className} antialiased bg-gradient-to-br from-[var(--bg-gradient-from)] to-[var(--bg-gradient-to)] text-[var(--text-primary-main)]`}
      >
        <WindowProvider>
          <Navbar />
          <ScrollProgress
            className="sticky top-0 h-2 bg-[linear-gradient(to_right,rgba(255,255,255,0),#ffffff_75%,#ffffff_100%)] rounded-r-full"
            springOptions={{
              stiffness: 280,
              damping: 18,
              mass: 0.3,
            }}
          />
          {children}
        </WindowProvider>
      </body>
    </html>
  );
}
