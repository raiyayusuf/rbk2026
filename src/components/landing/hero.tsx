/* ============================================
   src/components/landing/hero.tsx
   HERO SECTION LANDING PAGE - RABIKU.COM
   ============================================ */

"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Parisienne } from "next/font/google";
import { motion, useReducedMotion } from "framer-motion";

/* ============================================
   FONT SCRIPT
   ============================================ */
const scriptFont = Parisienne({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

/* ============================================
   ANIMATION VARIANTS
   ============================================ */
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const fadeInUpDelayed = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.2 } },
};

/* ============================================
   SCROLLING CARD DATA
   ============================================ */
interface HeroCard {
  gradient: [string, string];
  image?: string;
}

interface HeroColumn {
  direction: "up" | "down";
  duration: number;
  cards: HeroCard[];
}

const columns: HeroColumn[] = [
  {
    direction: "up",
    duration: 36,
    cards: [
      { gradient: ["#34d399", "#065f46"] },
      { gradient: ["#fdba74", "#ea580c"] },
      { gradient: ["#60a5fa", "#1e3a8a"] },
      { gradient: ["#f9a8d4", "#db2777"] },
      { gradient: ["#4b5563", "#030712"] },
    ],
  },
  {
    direction: "down",
    duration: 42,
    cards: [
      { gradient: ["#c4b5fd", "#6d28d9"] },
      { gradient: ["#fda4af", "#e11d48"] },
      { gradient: ["#5eead4", "#0f766e"] },
      { gradient: ["#fde68a", "#d97706"] },
      { gradient: ["#93c5fd", "#4f46e5"] },
    ],
  },
  {
    direction: "up",
    duration: 39,
    cards: [
      { gradient: ["#f0abfc", "#86198f"] },
      { gradient: ["#bef264", "#3f6212"] },
      { gradient: ["#fca5a5", "#991b1b"] },
      { gradient: ["#67e8f9", "#0369a1"] },
      { gradient: ["#d6d3d1", "#57534e"] },
    ],
  },
];

/* ============================================
   SCROLLING COLUMN COMPONENT
   ============================================ */
const ScrollingColumn = ({ direction, duration, cards }: HeroColumn) => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="flex shrink-0 flex-col"
      animate={
        reduceMotion
          ? undefined
          : { y: direction === "up" ? ["0%", "-50%"] : ["-50%", "0%"] }
      }
      transition={{ duration, ease: "linear", repeat: Infinity }}
    >
      {/* Kartu digandakan */}
      {[...cards, ...cards].map((item, index) => (
        <div key={index} className="pb-4 lg:pb-6">
          <div
            className="relative aspect-9/19 w-28 overflow-hidden rounded-3xl shadow-lg lg:w-36 xl:w-48"
            style={{
              backgroundImage: `linear-gradient(160deg, ${item.gradient[0]}, ${item.gradient[1]})`,
            }}
          >
            {item.image && (
              <Image
                src={item.image}
                alt="Contoh undangan Rabiku"
                fill
                sizes="(max-width: 1280px) 144px, 192px"
                className="object-cover"
              />
            )}
          </div>
        </div>
      ))}
    </motion.div>
  );
};

/* ============================================
   HERO COMPONENT
   ============================================ */
export default function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <section className="min-h-screen flex items-center bg-white pt-24 md:pt-20">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 space-y-4">
              <div className="h-10 w-48 bg-gray-200 rounded-lg animate-pulse" />
              <div className="h-8 w-full max-w-xl bg-gray-200 rounded-lg animate-pulse" />
              <div className="h-6 w-full max-w-lg bg-gray-200 rounded-lg animate-pulse" />
            </div>
            <div className="flex-1 flex items-center justify-center gap-4">
              <div className="w-48 h-64 bg-gray-200 rounded-2xl animate-pulse" />
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-white pt-24 md:pt-20">
      <div className="container-custom relative z-10">
        {/* Left Side - Text Content */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          className="text-center md:w-1/2 md:pr-6 md:text-left"
        >
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
            Buat Undangan Digital Impianmu dengan{" "}
            <span className="text-rabiku-blue">Sentuhan</span>{" "}
            <span
              className={`${scriptFont.className} text-[1.3em] font-normal leading-none text-rabiku-pink`}
            >
              Elegan
            </span>
          </h1>

          <motion.p
            initial="hidden"
            animate="visible"
            variants={fadeInUpDelayed}
            className="mt-4 text-sm md:text-base text-gray-500 max-w-2xl leading-relaxed md:mx-0 mx-auto"
          >
            Pilih dari puluhan tema eksklusif, tambahkan foto, RSVP dan nikmati
            revisi sepuasnya. Wujudkan pernikahan impian dengan cara yang lebih
            modern dan bermakna.
          </motion.p>
        </motion.div>
      </div>

      {/* Scrolling Card Columns */}
      <motion.div
        aria-hidden="true"
        initial="hidden"
        animate="visible"
        variants={fadeInUpDelayed}
        className="relative mt-8 h-112 w-full overflow-hidden md:absolute md:inset-y-0 md:right-0 md:mt-0 md:h-auto md:w-[65%]"
      >
        <div className="absolute inset-x-0 bottom-[20%] top-[20%] flex rotate-10 items-start justify-center gap-4 md:left-[23%] lg:gap-6">
          {columns.map((column, index) => (
            <ScrollingColumn key={index} {...column} />
          ))}
        </div>

        {/* Efek pudar atas */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-linear-to-b from-white via-white/70 to-transparent md:h-44" />

        {/* Efek pudar bawah */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-white via-white/70 to-transparent md:h-44" />
      </motion.div>
    </section>
  );
}