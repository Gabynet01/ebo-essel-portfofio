"use client";

import { motion, SpringOptions, useScroll, useSpring } from "motion/react";
import { cn } from "@/lib/utils";
import { RefObject } from "react";
import useWindow from "@/hooks/useWindow";
import { useSignals } from "@preact/signals-react/runtime";

export type ScrollProgressProps = {
  className?: string;
  springOptions?: SpringOptions;
  containerRef?: RefObject<HTMLDivElement>;
};

const DEFAULT_SPRING_OPTIONS: SpringOptions = {
  stiffness: 100,
  damping: 30,
};

export function ScrollProgress({ className, springOptions, containerRef }: ScrollProgressProps) {
  useSignals();
  const { scrollYProgress } = useScroll({
    container: containerRef,
    layoutEffect: Boolean(containerRef?.current),
  });

  const scaleX = useSpring(scrollYProgress, {
    ...DEFAULT_SPRING_OPTIONS,
    ...(springOptions ?? {}),
  });

  const { scrollY } = useWindow();

  return (
    <motion.div
      className={cn("inset-x-0 top-0 h-1 origin-left", scrollY.value < 0.01 && "hidden", className)}
      style={{
        scaleX,
      }}
    />
  );
}
