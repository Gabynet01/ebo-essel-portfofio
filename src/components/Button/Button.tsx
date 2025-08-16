"use client";
import { cn } from "@/lib/utils";
import React from "react";
import Magnet from "../Magnet/Magnet";
import { useSignal, useSignals } from "@preact/signals-react/runtime";
import { AnimatePresence, motion } from "motion/react";

interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "tertiary";
  onClick?: () => void;
  disabled?: boolean;
  magnetStrength?: number;
  padding?: number;
  borderRadius?: string;
  className?: string;
}

function Button({
  children,
  variant = "primary",
  onClick,
  disabled,
  magnetStrength = 3,
  padding = 5,
  borderRadius = "0.75rem",
  className,
}: ButtonProps) {
  useSignals();
  const isActive = useSignal(false);

  const handleMouseEnter = () => {
    isActive.value = true;
  };

  const handleMouseLeave = () => {
    isActive.value = false;
  };

  return (
    <div
      className="w-fit h-fit"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleMouseEnter}
      onBlur={handleMouseLeave}
      style={{ borderRadius }}
    >
      <Magnet padding={padding} magnetStrength={magnetStrength + 1} disabled={disabled}>
        <button
          type="button"
          className={cn(
            "cursor-pointer overflow-hidden relative transition-all duration-300",
            variant === "primary" && "bg-black text-white",
            variant === "secondary" && "bg-transparent border border-black text-[var(--text-primary-main)]",
            variant === "tertiary" && "bg-transparent text-[var(--text-primary-main)]",
            isActive.value && variant !== "tertiary" && "text-[var(--text-primary-accent)]",
            isActive.value && variant === "tertiary" && "text-[var(--text-primary-accent)]",
            className
          )}
          style={{
            borderRadius,
            ...(isActive.value ? { borderColor: "transparent", backgroundColor: "transparent" } : {}),
          }}
          onClick={onClick}
          disabled={disabled}
        >
          <AnimatePresence>
            {isActive.value && variant !== "tertiary" ? (
              <motion.div
                layout
                layoutId="button-active"
                initial={{ opacity: 0, borderRadius: 0 }}
                animate={{
                  opacity: 1,
                  borderRadius: borderRadius,
                }}
                exit={{
                  opacity: 0,
                  scale: 0,
                  transition: {
                    duration: 0.6,
                  },
                }}
                transition={{ duration: 0.3 }}
                style={{ transformOrigin: "50% 50%" }}
                className="absolute inset-0 bg-[rgb(80,162,206)] border-2 border-[rgb(80,162,206)]"
              ></motion.div>
            ) : null}
          </AnimatePresence>
          <Magnet padding={padding} magnetStrength={magnetStrength} disabled={disabled} wrapperClassName="!px-6 !py-2">
            {children}
          </Magnet>
        </button>
      </Magnet>
    </div>
  );
}

export default Button;
