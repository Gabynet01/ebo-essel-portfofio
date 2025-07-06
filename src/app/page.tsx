"use client";
import React from "react";
import HeroSection from "./components/heroSection/heroSection";
import MiniAboutSection from "./components/miniAboutSection/miniAboutSection";
import FeaturedProducts from "./components/featuredProducts/featuredProducts";

export default function Home() {
  return (
    <main className="size-full flex flex-col">
      <HeroSection />
      <MiniAboutSection />
      <FeaturedProducts />
    </main>
  );
}
