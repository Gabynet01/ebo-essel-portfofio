"use client";
import React, { useRef } from "react";
import { motion, useTransform, useScroll } from "framer-motion";

interface Props {
  children: React.ReactNode;
  reverse?: boolean;
  length?: number;
}
function HorizontalCarousel({ children, reverse = false, length = 500 }: Props) {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: targetRef });

  const x = useTransform(scrollYProgress, [0, 0.9], ["0%", "-100%"]);
  const xReverse = useTransform(scrollYProgress, [0, 0.9], ["-100%", "0%"]);

  return (
    <div ref={targetRef} className={"relative"} style={{ height: `${length}vh` }}>
      <div className={"sticky top-0 flex h-screen items-center justify-start overflow-hidden"}>
        <motion.div
          className="w-fit h-full flex"
          style={{
            x: reverse ? xReverse : x,
          }}
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
}

export default HorizontalCarousel;
