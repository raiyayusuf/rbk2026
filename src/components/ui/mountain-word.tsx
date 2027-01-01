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
   ANIMATION VARIANTS
   ============================================ */
const smooth: [number, number, number, number] = [0.22, 1, 0.36, 1];

const letterIn = {
  hidden: { opacity: 0, y: 16 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay, duration: 0.7, ease: smooth },
  }),
};

/* ============================================
   PROPS INTERFACE
   ============================================ */
interface MountainWordProps {
  text: string;
  className?: string;
  /* Isi kalau huruf perlu animasi masuk */
  introDelay?: number;
}

/* ============================================
   MAIN COMPONENT
   ============================================ */
export default function MountainWord({
  text,
  className = "",
  introDelay,
}: MountainWordProps) {
  const [hovered, setHovered] = useState<number | null>(null);
  const hasIntro = introDelay !== undefined;

  return (
    <span
      aria-label={text}
      className={`inline-block whitespace-nowrap ${className}`}
      onMouseLeave={() => setHovered(null)}
    >
      {text.split("").map((letter, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          className="inline-block"
          onMouseEnter={() => setHovered(i)}
          variants={hasIntro ? letterIn : undefined}
          custom={hasIntro ? introDelay + i * 0.06 : undefined}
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
        </motion.span>
      ))}
    </span>
  );
}
