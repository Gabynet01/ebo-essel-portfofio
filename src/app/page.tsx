"use client";
import React from "react";
import HeroSection from "./components/HeroSection/HeroSection";
import MiniAboutSection from "./components/MiniAboutSection/MiniAboutSection";
import FeaturedProjects from "./components/FeaturedProjects/FeaturedProjects";
import Wrapper from "@/components/Wrapper/Wrapper";
import Cta from "@/components/Cta/Cta";

export default function Home() {
  return (
    <Wrapper>
      <HeroSection />
      <MiniAboutSection />
      <FeaturedProjects />
      {/* <Testimonies /> */}
      <Cta />
    </Wrapper>
  );
}
