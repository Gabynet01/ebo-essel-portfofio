"use client";
import { ProgressiveBlur } from "@/components/ProgressiveBlur/ProgressiveBlur";
import { TextEffect } from "@/components/TextEffect/TextEffect";
import Image from "next/image";
import React from "react";

function HeroSection() {
  return (
    <div className="size-full min-h-screen flex items-center justify-center relative text-center bg-gray-400 text-white">
      <div className="w-full md:min-h-[calc(100vh-4rem)] max-md:min-h-screen flex items-center justify-center absolute self-end">
        <div className="relative self-stretch w-1/2 max-md:w-[300px]">
          <Image
            src="/human_placeholder.png"
            alt="Hero Background"
            fill
            className="object-contain"
          />
        </div>
      </div>
      <ProgressiveBlur
        className="pointer-events-none absolute bottom-0 left-0 h-1/2 w-full"
        blurIntensity={4}
        blurLayers={10}
      />
      <div className="flex flex-col h-1/2 !mt-auto justify-center w-full absolute bottom-0 left-0">
        <TextEffect
          per="char"
          preset="fade-in-blur"
          className="max-md:text-2xl max-lg:!mx-auto text-5xl font-bold"
          style={{ letterSpacing: "0.05em" }}
        >
          Ebo Essel
        </TextEffect>
        <TextEffect
          per="char"
          preset="slide"
          className="max-md:text-lg max-lg:!mx-auto text-2xl font-bold text-[var(--text-primary-accent)]/90"
        >
          Frontend Developer
        </TextEffect>
      </div>
    </div>
  );
}

export default HeroSection;
