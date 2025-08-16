"use client";
import React from "react";
import { motion } from "motion/react";

function MiniAboutSection() {
  return (
    <section className="w-full" data-scroll data-scroll-speed={0.2}>
      <div className="container !mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl !mx-auto text-center space-y-6"
        >
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-lg md:text-xl leading-relaxed"
          >
            For me, development is more than just writing code; it&apos;s a craft. I am driven by the challenge of
            solving complex puzzles and the satisfaction of seeing a user interact seamlessly with a product I helped
            build. This passion extends beyond my professional work into personal projects involving web animation, 3D
            modeling, and even game development, where I&apos;m always exploring new ways to create and innovate.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}

export default MiniAboutSection;
