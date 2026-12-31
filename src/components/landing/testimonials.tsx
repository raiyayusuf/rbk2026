/* ============================================
   src/components/landing/testimonials.tsx
   TESTIMONIALS SECTION - RABIKU.COM
   ============================================ */

"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { testimonials } from "@/constants/testimonials";
import WaveRow from "@/components/ui/wave-row";
import JellyWobble from "@/components/ui/jelly-wobble";
import { useSectionSnap } from "@/hooks/useSectionSnap";

/* ============================================
   ANIMATION CONFIG
   ============================================ */
const slide = (y: number, delay: number) => ({
  initial: { opacity: 0, y },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { delay, duration: 1.4, ease: [0.22, 1, 0.36, 1] as const },
});

/* ============================================
   TESTIMONIALS SECTION
   ============================================ */
export default function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  useSectionSnap(ref);

  return (
    <MotionConfig reducedMotion="user">
      <div
        ref={ref}
        className="flex h-svh min-h-150 flex-col justify-between overflow-hidden bg-white pt-20 pb-24 md:pt-24 md:pb-4"
      >
        <style>{`
          @keyframes wave-glide { to { transform: translateX(-50%); } }
          @keyframes wave-float { 0%, 100% { translate: 0 -7px; } 50% { translate: 0 7px; } }
        `}</style>

        {/* Ombak Atas */}
        <div aria-hidden>
          <WaveRow items={testimonials.slice(0, 18)} direction="left" />
        </div>

        {/* Judul */}
        <div className="container-custom text-center">
          <motion.h2
            {...slide(-40, 0.2)}
            className="text-2xl md:text-4xl font-bold text-gray-900"
          >
            <span className="text-rabiku-pink">Cerita </span>
            <span className="text-rabiku-blue">Bahagia </span>
            dari Mereka
          </motion.h2>
          <motion.p
            {...slide(40, 0.6)}
            className="mt-2 mb-4 text-sm md:text-base text-gray-500"
          >
            Pengalaman pasangan yang sudah menggunakan{" "}
            <span className="text-rabiku-pink font-semibold">Rabi</span>
            <span className="text-rabiku-blue font-semibold">ku </span>
            untuk momen spesial mereka
          </motion.p>
          <JellyWobble>
            <Link
              href="/testimonial"
              className="inline-flex items-center gap-2 rounded-full bg-rabiku-pink px-7 py-3 text-sm font-semibold text-white shadow-md hover:shadow-lg"
            >
              Baca Semua Cerita <ArrowRight size={18} />
            </Link>
          </JellyWobble>
        </div>

        {/* Ombak Bawah */}
        <div aria-hidden>
          <WaveRow items={testimonials.slice(18, 36)} direction="right" />
        </div>
      </div>
    </MotionConfig>
  );
}
