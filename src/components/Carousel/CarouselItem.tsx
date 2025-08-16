"use client";
import { MotionValue, useTransform, motion } from "motion/react";
import { SPRING_OPTIONS } from "./constants";
import { CarouselItem } from "./Carousel";

export function CarouselUiItem({
  item,
  index,
  trackItemOffset,
  x,
  effectiveTransition,
  round,
  itemWidth,
}: {
  item: CarouselItem;
  index: number;
  trackItemOffset: number;
  x: MotionValue<number>;
  effectiveTransition: typeof SPRING_OPTIONS | { duration: number };
  round: boolean;
  itemWidth: number;
}) {
  const range = [-(index + 1) * trackItemOffset, -index * trackItemOffset, -(index - 1) * trackItemOffset];
  const outputRange = [90, 0, -90];
  const rotateY = useTransform(x, range, outputRange, { clamp: false });

  return (
    <motion.div
      key={index}
      className={`relative shrink-0 flex flex-col ${
        round
          ? "items-center justify-center text-center bg-[#060606] border-0"
          : "items-start justify-between bg-[#222] border border-[#222] rounded-[12px]"
      } overflow-hidden cursor-grab active:cursor-grabbing`}
      style={{
        width: itemWidth,
        height: round ? itemWidth : "100%",
        rotateY: rotateY,
        ...(round && { borderRadius: "50%" }),
      }}
      transition={effectiveTransition}
    >
      <div className={`${round ? "p-0 m-0" : "mb-4 p-5"}`}>
        <span className="flex h-[28px] w-[28px] items-center justify-center rounded-full bg-[#060606]">
          {item.icon}
        </span>
      </div>
      <div className="p-5">
        <div className="mb-1 font-black text-lg text-white">{item.title}</div>
        <p className="text-sm text-white">{item.description}</p>
      </div>
    </motion.div>
  );
}
