/* ============================================
   src/components/ui/mountain-word.tsx
   EFEK HOVER GUNUNG PER HURUF - RABIKU.COM
   ============================================ */

"use client";

import { useState } from "react";
import { motion } from "framer-motion";

/* Tinggi naik (px): huruf di-hover, tetangga, tetangga kedua */
const lift = [-14, -7, -2];

/* ============================================
   MAIN COMPONENT
   ============================================ */
export default function MountainWord({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <span
      aria-label={text}
      className={`inline-block whitespace-nowrap ${className}`}
      onMouseLeave={() => setHovered(null)}
    >
      {text.split("").map((letter, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="inline-block"
          onMouseEnter={() => setHovered(i)}
        >
          <motion.span
            className="inline-block"
            animate={{
              y: hovered === null ? 0 : (lift[Math.abs(i - hovered)] ?? 0),
            }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
          >
            {letter}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
