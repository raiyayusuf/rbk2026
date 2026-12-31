/* ============================================
   src/components/ui/wave-row.tsx
   BARIS CARD BERBENTUK OMBAK
   ============================================ */

"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Stars from "@/components/ui/stars";
import type { Testimonial } from "@/constants/testimonials";

/* ============================================
   PROPS INTERFACE
   ============================================ */
interface WaveRowProps {
  items: Testimonial[];
  direction: "left" | "right";
}

/* ============================================
   WAVE CONFIG
   ============================================ */
const PERIOD = 6;
const DURATION = 60;

const wave = (i: number) => (1 - Math.cos((2 * Math.PI * i) / PERIOD)) / 2;

/* ============================================
   MAIN COMPONENT
   ============================================ */
const WaveRow = ({ items, direction }: WaveRowProps) => (
  <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}>
    {/* Intro Geser */}
    <motion.div
      variants={{
        hidden: { x: direction === "left" ? "100%" : "-100%" },
        visible: { x: "0%" },
      }}
      transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Track Berulang */}
      <div
        className="flex w-max pb-[5svh] motion-reduce:animate-none!"
        style={{
          animation: `wave-glide ${DURATION}s linear infinite ${direction === "left" ? "normal" : "reverse"}`,
        }}
      >
        {[...items, ...items].map((item, i) => (
          <div
            key={i}
            className="pr-3 md:pr-5"
            style={{
              transform: `translateY(${wave(i % items.length) * 5}svh)`,
            }}
          >
            <div className="relative aspect-3/4 w-[clamp(104px,15svh,150px)] overflow-hidden rounded-xl bg-gray-100 shadow-md">
              <Image
                src={item.image}
                alt=""
                fill
                loading="eager"
                sizes="150px"
                className="object-cover"
              />

              {/* Identitas */}
              <div className="absolute inset-x-1 bottom-1 rounded-lg bg-white/85 px-1.5 py-1 backdrop-blur-sm">
                <p className="truncate text-[10px] font-semibold text-gray-900">
                  dari {item.couple}
                </p>
                <p className="truncate text-[9px] text-gray-600">{item.date}</p>
                <Stars rating={item.rating} size={9} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  </motion.div>
);

export default WaveRow;
