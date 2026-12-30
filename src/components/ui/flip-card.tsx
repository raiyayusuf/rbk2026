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
const fade = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.2 } },
};

const flip = {
  hidden: { y: 80, rotateY: -180 },
  visible: {
    y: 0,
    rotateY: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
  },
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
    className="[perspective-[1000px]"
  >
    <motion.div variants={flip} className="relative h-full [transform-3d]">
      {/* Sisi Depan */}
      <div className="h-full [backface-hidden]">{children}</div>

      {/* Sisi Belakang */}
      <div
        aria-hidden
        className="absolute inset-0 rounded-2xl bg-rabiku-blue [backface-hidden] transform-[rotateY(180deg)]"
      >
        <Image
          src="/logo/logo-rabiku-white.png"
          alt=""
          fill
          sizes="(min-width: 1024px) 25vw, 50vw"
          className="object-contain p-10"
        />
      </div>
    </motion.div>
  </motion.div>
);

export default FlipCard;
