"use client";
import { TextEffect } from "@/components/TextEffect/TextEffect";
import React from "react";
import { motion } from "motion/react";

function HeroSection() {
  return (
    <div className="size-full min-h-screen flex items-center justify-center w-full">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
        <TextEffect per="word" preset="fade-in-blur" delay={1} className="text-5xl">
          Ebo Essel
        </TextEffect>
        <TextEffect per="char" preset="fade-in-blur" className="text-3xl" delay={2}>
          Frontend Developer
        </TextEffect>
      </motion.div>
    </div>
  );
}

export default HeroSection;
