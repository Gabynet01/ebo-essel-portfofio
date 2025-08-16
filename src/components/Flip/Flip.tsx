"use client";
import { cn } from "@/lib/utils";
import React, { ReactNode } from "react";
import styles from "./Flip.module.scss";
import { spring } from "motion/react";

interface FlipCardProps {
  front: ReactNode;
  back: ReactNode;
  classNames?: Partial<
    Record<"base" | "frontContainer" | "backContainer", string>
  >;
}

const FlipCard = ({ front, back, classNames }: FlipCardProps) => {
  const springVal = spring(1, 0.5);
  return (
    <div
      className={cn("perspective-[1000px] w-full h-full", classNames?.["base"])}
    >
      <div className={styles.flipWrapper}>
        <div
          className={styles.flipContainer}
          style={{ transition: `all ${springVal.toString()}` }}
        >
          <div className={cn(styles.front, classNames?.["frontContainer"])}>
            {front}
          </div>
          <div className={cn(styles.back, classNames?.["backContainer"])}>
            {back}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlipCard;
