import React from "react";
import { cn } from "@/lib/utils";
import Magnet from "../Magnet/Magnet";
import Link from "next/link";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "text-xl font-bold text-[var(--text-primary-main)] hover:text-[var(--text-primary-accent)] transition-colors",
        className
      )}
    >
      <Magnet padding={5} magnetStrength={3}>
        Ebo Essel
      </Magnet>
    </Link>
  );
}
