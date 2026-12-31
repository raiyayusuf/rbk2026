/* ============================================
   src/components/testimonial/testimonial-grid.tsx
   GRID SEMUA TESTIMONIAL
   ============================================ */

"use client";

import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { testimonials } from "@/constants/testimonials";
import TestimonialCard from "@/components/ui/testimonial-card";
import FlipCard from "@/components/ui/flip-card";

/* ============================================
   GRID CONFIG
   ============================================ */
const BATCH = 25;
const STEP_MS = 100;

/* ============================================
   MAIN COMPONENT
   ============================================ */
export default function TestimonialGrid() {
  const [limit, setLimit] = useState(BATCH);
  const [target, setTarget] = useState(0);
  const [shown, setShown] = useState(0);
  const hasMore = limit < testimonials.length;

  /* ============================================
     ANTRIAN FLIP SATU PER SATU
     ============================================ */
  useEffect(() => {
    if (shown >= target) return;
    const timer = setTimeout(() => setShown((n) => n + 1), STEP_MS);
    return () => clearTimeout(timer);
  }, [shown, target]);

  const backToTop = () =>
    document.getElementById("cerita")?.scrollIntoView({ behavior: "smooth" });

  return (
    <MotionConfig reducedMotion="user">
      <section id="cerita" className="section-padding">
        <div className="container-custom">
          {/* Testimonial Grid */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
            {testimonials.slice(0, limit).map((item, index) => (
              <FlipCard
                key={item.id}
                show={index < shown}
                onEnter={() => setTarget((n) => Math.max(n, index + 1))}
              >
                <TestimonialCard {...item} />
              </FlipCard>
            ))}
          </div>

          {/* Muat Lagi atau Ke Atas */}
          <div className="mt-10 flex justify-center">
            {hasMore ? (
              <button
                type="button"
                onClick={() => setLimit((n) => n + BATCH)}
                className="cursor-pointer text-sm font-semibold text-rabiku-blue hover:underline"
              >
                Lihat cerita lainnya
              </button>
            ) : (
              <button
                type="button"
                onClick={backToTop}
                aria-label="Kembali ke atas"
                className="cursor-pointer text-rabiku-blue transition-transform hover:-translate-y-1"
              >
                <ArrowUp size={28} />
              </button>
            )}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
