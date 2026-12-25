/* ============================================
   src/app/not-found.tsx
   NOT FOUND PAGE (404) - RABIKU.COM
   ============================================ */

"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";

/* ============================================
   ANIMATION VARIANTS
   ============================================ */
const smoothEase = [0.22, 1, 0.36, 1] as const;

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 1, ease: smoothEase },
  },
};

const logoZero = {
  hidden: { opacity: 0, scale: 0.6, rotate: -30 },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: { duration: 0.9, ease: smoothEase, delay: 0.3 },
  },
};

const fadeDown = {
  hidden: { opacity: 0, y: -30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: smoothEase },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: smoothEase },
  },
};

const blobFloat = (delay = 0) => ({
  animate: {
    y: [0, -15, 0],
    x: [0, 8, 0],
    scale: [1, 1.04, 1],
    transition: {
      duration: 12,
      repeat: Infinity,
      ease: "easeInOut" as const,
      delay,
    },
  },
});

/* ============================================
   FLOATING HEARTS CONFIG
   ============================================ */
interface FloatingHeart {
  top?: string;
  right?: string;
  bottom?: string;
  left?: string;
  size: number;
  delay: number;
  distance: number;
  color: "pink" | "blue";
}

const floatingHearts: FloatingHeart[] = [
  { top: "12%", left: "10%", size: 28, delay: 0, distance: 14, color: "pink" },
  {
    top: "18%",
    right: "12%",
    size: 20,
    delay: 1.2,
    distance: 10,
    color: "blue",
  },
  {
    bottom: "18%",
    left: "14%",
    size: 16,
    delay: 0.6,
    distance: 8,
    color: "pink",
  },
  {
    bottom: "14%",
    right: "18%",
    size: 32,
    delay: 1.8,
    distance: 16,
    color: "blue",
  },
  { top: "42%", left: "6%", size: 14, delay: 0.9, distance: 10, color: "pink" },
  {
    top: "38%",
    right: "7%",
    size: 18,
    delay: 1.5,
    distance: 12,
    color: "blue",
  },
];

/* ============================================
   NOT FOUND PAGE COMPONENT
   ============================================ */
export default function NotFound() {
  const router = useRouter();

  const fullText =
    "Sepertinya halaman yang kamu cari tidak ada atau sudah dipindahkan. Silakan kembali ke halaman sebelumnya.";
  const [typedText, setTypedText] = useState("");

  /* Typing Effect */
  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index < fullText.length) {
        setTypedText(fullText.slice(0, index + 1));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 60);

    return () => clearInterval(timer);
  }, [fullText]);

  /* Back Handler With Fallback */
  const handleBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push("/");
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center py-12 px-4 overflow-hidden bg-white">
      {/* Background Blob - Pink Kiri Atas */}
      <motion.div
        {...blobFloat(0)}
        className="absolute -top-64 -left-64 w-200 h-200 bg-rabiku-pink/45 rounded-full blur-3xl pointer-events-none"
      />

      {/* Background Blob - Biru Kanan Bawah */}
      <motion.div
        {...blobFloat(1.5)}
        className="absolute -bottom-64 -right-64 w-200 h-200 bg-rabiku-blue/45 rounded-full blur-3xl pointer-events-none"
      />

      {/* Floating Hearts - Slide-In + Float */}
      {floatingHearts.map((heart, index) => {
        const fromLeft = heart.color === "pink";

        return (
          <motion.div
            key={index}
            initial={{
              opacity: 0,
              x: fromLeft ? -80 : 80,
              scale: 0.6,
            }}
            animate={{
              opacity: 1,
              x: 0,
              scale: 1,
            }}
            transition={{
              duration: 0.9,
              ease: smoothEase,
              delay: 0.2 + index * 0.12,
            }}
            className="absolute pointer-events-none"
            style={{
              top: heart.top,
              left: heart.left,
              right: heart.right,
              bottom: heart.bottom,
            }}
            aria-hidden
          >
            {/* Inner Float Loop */}
            <motion.div
              animate={{
                y: [0, -heart.distance, 0],
                rotate: [0, 8, -8, 0],
                scale: [1, 1.08, 1],
              }}
              transition={{
                duration: 6 + heart.delay,
                repeat: Infinity,
                ease: "easeInOut",
                delay: heart.delay,
              }}
            >
              <Heart
                size={heart.size}
                className={
                  heart.color === "pink"
                    ? "fill-rabiku-pink text-rabiku-pink"
                    : "fill-rabiku-blue text-rabiku-blue"
                }
              />
            </motion.div>
          </motion.div>
        );
      })}

      {/* Glass Card */}
      <motion.div
        variants={cardVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-full max-w-2xl rounded-3xl backdrop-blur-xl bg-white/40 border border-white/60 shadow-2xl shadow-rabiku-blue/10 overflow-hidden px-8 py-12 md:px-16 md:py-16"
      >
        {/* 404 + Logo */}
        <motion.div
          className="flex items-center justify-center gap-2 md:gap-4 select-none"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
        >
          <span className="text-6xl md:text-8xl font-bold text-rabiku-blue leading-none">
            4
          </span>

          {/* Logo sebagai angka 0 */}
          <motion.div
            variants={logoZero}
            className="relative w-16 h-16 md:w-24 md:h-24 shrink-0"
          >
            <Image
              src="/logo/logo-rabiku-color.png"
              alt="Rabiku.com"
              fill
              className="object-contain"
              priority
              loading="eager"
            />
          </motion.div>

          <span className="text-6xl md:text-8xl font-bold text-rabiku-pink leading-none">
            4
          </span>
        </motion.div>

        {/* Title - Slide Dari Atas ke Bawah */}
        <motion.h1
          initial="hidden"
          animate="visible"
          variants={fadeDown}
          className="text-center text-2xl md:text-3xl font-bold text-gray-900 mt-8"
        >
          Ups, Halaman Tidak Ditemukan
        </motion.h1>

        {/* Description - Typing Effect */}
        <p className="text-center text-gray-500 text-base mt-3 max-w-md mx-auto leading-relaxed min-h-16">
          {typedText}
        </p>

        {/* Action Links - Kembali Dulu, Lihat Tema Nyusul */}
        <div className="flex items-center justify-center gap-6 mt-8">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ delay: 0.3 }}
          >
            <button
              type="button"
              onClick={handleBack}
              className="text-rabiku-blue font-semibold hover:text-rabiku-blue-dark transition-colors duration-200 focus:outline-none cursor-pointer"
            >
              Kembali
            </button>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ delay: 0.5 }}
          >
            <Link
              href="/#themes"
              className="text-rabiku-pink font-semibold hover:text-rabiku-pink-dark transition-colors duration-200 focus:outline-none"
            >
              Lihat Tema
            </Link>
          </motion.div>
        </div>

        {/* Footer Logo */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ delay: 0.6 }}
          className="flex items-center justify-center mt-10"
        >
          <Link
            href="/"
            className="inline-flex items-center justify-center transition-transform duration-300 hover:scale-105 active:scale-95 focus:outline-none"
            aria-label="Kembali ke beranda"
          >
            <Image
              src="/logo/logo-rabiku-text-color.png"
              alt="Rabiku.com"
              width={160}
              height={45}
              className="h-10 w-auto"
              priority
              loading="eager"
            />
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}
