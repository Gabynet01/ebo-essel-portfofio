"use client";
import HorizontalCarousel from "@/components/HorizontalCarousel/HorizontalCarousel";
import Wrapper from "@/components/Wrapper/Wrapper";
import { motion } from "motion/react";
import React from "react";

export default function About() {
  return (
    <Wrapper>
      <HorizontalCarousel>
        <div>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
            I approach every project with a user-first mindset. My goal is to create applications that are not only
            functional and robust but also intuitive and accessible to everyone. I thrive in agile environments where
            collaboration and continuous improvement are valued.
          </motion.p>
        </div>
      </HorizontalCarousel>
    </Wrapper>
  );
}
