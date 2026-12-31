/* ============================================
   src/components/ui/wave-row.tsx
   BARIS CARD BERBENTUK OMBAK
   ============================================ */

"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import Stars from "@/components/ui/stars";
import LiquidGlass from "@/components/ui/liquid-glass";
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
const FLOAT_TIME = 4;
const HEIGHT = 7;

const wave = (i: number) => (1 - Math.cos((2 * Math.PI * i) / PERIOD)) / 2;

/* ============================================
   WAVE CARD
   ============================================ */
const WaveCard = ({ item }: { item: Testimonial }) => {
  return (
    <div className="relative aspect-3/4 w-[clamp(104px,15svh,150px)] rounded-xl shadow-md">
      {/* Potong Sudut */}
      <div className="absolute inset-0 isolate overflow-hidden rounded-xl bg-gray-100 [clip-path:inset(0_round_0.75rem)]">
        <Image
          src={item.image}
          alt=""
          fill
          loading="eager"
          sizes="150px"
          className="object-cover"
        />

        {/* Identitas */}
        <LiquidGlass blur={false} className="px-2 pb-1.5">
          <p className="truncate text-[10px] font-semibold">
            dari {item.couple}
          </p>
          <p className="truncate text-[9px]">{item.date}</p>
          <Stars rating={item.rating} size={9} />
        </LiquidGlass>
      </div>
    </div>
  );
};

/* ============================================
   MAIN COMPONENT
   ============================================ */
const WaveRow = ({ items, direction }: WaveRowProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref);

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className={visible ? "" : "**:[animation-play-state:paused]!"}
    >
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
          className="flex w-max pt-2 motion-reduce:animate-none!"
          style={{
            paddingBottom: `calc(${HEIGHT}svh + 8px)`,
            animation: `wave-glide ${DURATION}s linear infinite ${direction === "left" ? "normal" : "reverse"}`,
          }}
        >
          {[...items, ...items].map((item, i) => (
            <div
              key={i}
              className="pr-3 md:pr-5"
              style={{
                transform: `translateY(${wave(i % items.length) * HEIGHT}svh)`,
              }}
            >
              {/* Efek Mengambang */}
              <div
                className="motion-reduce:animate-none!"
                style={{
                  animation: `wave-float ${FLOAT_TIME}s ease-in-out infinite`,
                  animationDelay: `${-((i % PERIOD) * FLOAT_TIME) / PERIOD}s`,
                }}
              >
                <WaveCard item={item} />
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default WaveRow;
