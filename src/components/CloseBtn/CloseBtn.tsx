import { motion } from "motion/react";
import React from "react";
import { X } from "lucide-react";

export function CloseBtn({ onPress, className }: { onPress?: () => void; className?: string }) {
  return (
    <motion.button
      className={className}
      onClick={() => onPress?.()}
      whileHover={{ scale: 1.1, cursor: "pointer", rotate: 180 }}
      whileTap={{ scale: 0.9 }}
      transition={{ type: "spring", damping: 5 }}
    >
      <X />
    </motion.button>
  );
}
