/* ============================================
   src/components/ui/flip-card.tsx
   ANIMASI CARD FLIP DARI BAWAH
   ============================================ */

"use client";

import Image from "next/image";
import { motion } from "framer-motion";

/* ============================================
   PROPS INTERFACE
   ============================================ */
interface FlipCardProps {
  show: boolean;
  onEnter: () => void;
  children: React.ReactNode;
}

/* ============================================
   ANIMATION VARIANTS
   ============================================ */
const DURATION = 0.8;

const fade = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.2 } },
};

const flip = {
  hidden: { y: 80, rotateY: -180 },
  visible: {
    y: 0,
    rotateY: 0,
    transition: { duration: DURATION, ease: "easeInOut" as const },
  },
};

// Hilang tepat di tengah putaran
const back = {
  hidden: { opacity: 1 },
  visible: { opacity: 0, transition: { delay: DURATION / 2, duration: 0 } },
};

/* ============================================
   MAIN COMPONENT
   ============================================ */
const FlipCard = ({ show, onEnter, children }: FlipCardProps) => (
  <motion.div
    initial="hidden"
    animate={show ? "visible" : "hidden"}
    variants={fade}
    viewport={{ once: true, amount: 0.3 }}
    onViewportEnter={onEnter}
    className="perspective-[1000px]"
  >
    <motion.div variants={flip} className="relative h-full">
      {/* Sisi Depan */}
      {children}

      {/* Sisi Belakang */}
      <motion.div
        aria-hidden
        variants={back}
        className="pointer-events-none absolute inset-0 rounded-2xl bg-rabiku-blue"
      >
        <Image
          src="/logo/logo-rabiku-white.png"
          alt=""
          fill
          sizes="(min-width: 1024px) 25vw, 50vw"
          className="object-contain p-10 -scale-x-100"
        />
      </motion.div>
    </motion.div>
  </motion.div>
);

export default FlipCard;
