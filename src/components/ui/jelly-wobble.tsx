/* ============================================
   src/components/ui/jelly-wobble.tsx
   EFEK JELLY WOBBLE REUSABLE - RABIKU.COM
   ============================================ */

"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";

/* ============================================
   ANIMATION KEYFRAMES
   ============================================ */
const jelly = {
  scaleX: [1, 1.16, 0.92, 1.06, 0.98, 1],
  scaleY: [1, 0.86, 1.1, 0.95, 1.02, 1],
};

/* ============================================
   MAIN COMPONENT
   ============================================ */
const JellyWobble = ({ children }: { children: ReactNode }) => (
  <motion.span
    className="inline-block"
    whileHover={jelly}
    whileTap={jelly}
    transition={{ duration: 0.6, ease: "easeInOut" }}
  >
    {children}
  </motion.span>
);

export default JellyWobble;