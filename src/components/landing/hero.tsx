/* ============================================
   src/components/landing/hero.tsx
   HERO SECTION LANDING PAGE - RABIKU.COM
   ============================================ */

"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Parisienne } from "next/font/google";
import { motion, MotionConfig } from "framer-motion";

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
const smooth: [number, number, number, number] = [0.22, 1, 0.36, 1];

/* Jarak awal kartu dari posisi normal */
const introOffset = 85;
/* Lama intro kartu (detik) */
const introTime = 3.5;

/* Tinggi naik (px): huruf di-hover, tetangga, tetangga kedua */
const lift = [-14, -7, -2];

/* ============================================
   TITLE ANIMATION DATA
   ============================================ */
const titleWords = "Buat Undangan Digital Impianmu dengan".split(" ");
const mountainLetters = "Sentuhan".split("");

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
  const windowRef = useRef<HTMLDivElement>(null);
  const [endSlope, setEndSlope] = useState<number | null>(null);

  // Akhir intro = kecepatan scroll
  useEffect(() => {
    const el = windowRef.current;
    const track = el?.firstElementChild as HTMLElement | null;
    if (!el || !track) return;

    const distance = (el.offsetHeight * introOffset) / 100;
    const speed = track.offsetHeight / 2 / duration;
    setEndSlope(Math.min((speed * introTime) / distance, 1));
  }, [duration]);

  const start = `${direction === "up" ? introOffset : -introOffset}%`;

  return (
    <motion.div
      ref={windowRef}
      className="-mx-3 h-full overflow-hidden px-3"
      initial={{ y: start }}
      animate={{ y: endSlope === null ? start : "0%" }}
      transition={{
        duration: introTime,
        ease: [0.25, 0.5, 0.6, 1 - 0.4 * (endSlope ?? 0)],
      }}
    >
      <div
        className="flex shrink-0 flex-col will-change-transform motion-reduce:animate-none!"
        style={{
          animation:
            endSlope !== null
              ? `hero-scroll ${duration}s linear ${introTime}s infinite ${direction === "up" ? "normal" : "reverse"}`
              : undefined,
        }}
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
      </div>
    </motion.div>
  );
};

/* ============================================
   MOUNTAIN WORD COMPONENT
   ============================================ */
const MountainWord = () => {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <span
      className="inline-block whitespace-nowrap text-rabiku-blue"
      onMouseLeave={() => setHovered(null)}
    >
      {mountainLetters.map((letter, i) => (
        <motion.span
          key={i}
          className="inline-block"
          onMouseEnter={() => setHovered(i)}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 + i * 0.06, duration: 0.7, ease: smooth }}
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
    <MotionConfig reducedMotion="user">
      <section className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-white pt-24 md:pt-20">
        <div className="container-custom relative z-10">
          {/* Left Side - Text Content */}
          <div className="text-center md:w-1/2 md:pr-6 md:text-left">
            <h1
              aria-label="Buat Undangan Digital Impianmu dengan Sentuhan Elegan"
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight"
            >
              <span aria-hidden="true">
                {/* Slide per kata */}
                {titleWords.map((word, i) => (
                  <span key={word}>
                    <motion.span
                      className="inline-block"
                      initial={{ opacity: 0, x: -40 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: 0.4 + i * 0.25,
                        duration: 0.9,
                        ease: smooth,
                      }}
                    >
                      {word}
                    </motion.span>{" "}
                  </span>
                ))}
                {/* Efek gunung */}
                <MountainWord /> {/* Fade in Elegan */}
                <motion.span
                  className={`${scriptFont.className} inline-block text-[1.3em] font-normal leading-none text-rabiku-pink`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 2, duration: 1.2, ease: "easeInOut" }}
                >
                  Elegan
                </motion.span>
              </span>
            </h1>

            {/* Paragraf slide up */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.4, duration: 1, ease: smooth }}
              className="mt-4 text-sm md:text-base text-gray-500 max-w-2xl leading-relaxed md:mx-0 mx-auto"
            >
              Pilih dari puluhan tema eksklusif, tambahkan foto, RSVP dan
              nikmati revisi sepuasnya. Wujudkan pernikahan impian dengan cara
              yang lebih modern dan bermakna.
            </motion.p>
          </div>
        </div>

        {/* Animasi scroll kartu */}
        <style>{`@keyframes hero-scroll { to { transform: translateY(-50%); } }`}</style>

        {/* Scrolling Card Columns */}
        <div
          aria-hidden="true"
          className="relative mt-8 h-112 w-full overflow-hidden md:absolute md:inset-y-0 md:right-0 md:mt-0 md:h-auto md:w-[65%]"
        >
          <div className="absolute inset-x-0 -bottom-1/5 -top-1/5 flex rotate-10 items-start justify-center gap-4 md:left-[23%] lg:gap-6">
            {columns.map((column, index) => (
              <ScrollingColumn key={index} {...column} />
            ))}
          </div>

          {/* Efek pudar atas */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-linear-to-b from-white via-white/70 to-transparent md:h-44" />

          {/* Efek pudar bawah */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-white via-white/70 to-transparent md:h-44" />
        </div>
      </section>
    </MotionConfig>
  );
}
