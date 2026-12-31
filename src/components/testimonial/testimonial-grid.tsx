/* ============================================
   src/components/testimonial/testimonial-grid.tsx
   GRID TESTIMONIAL 5X3 + PAGINATION
   ============================================ */

"use client";

import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { testimonials } from "@/constants/testimonials";
import TestimonialCard from "@/components/ui/testimonial-card";
import FlipCard from "@/components/ui/flip-card";

/* ============================================
   GRID CONFIG
   ============================================ */
const PER_PAGE = 15;
const STEP_MS = 120;
const totalPages = Math.ceil(testimonials.length / PER_PAGE);

/* ============================================
   MAIN COMPONENT
   ============================================ */
export default function TestimonialGrid() {
  const [page, setPage] = useState(1);
  const [target, setTarget] = useState(0);
  const [shown, setShown] = useState(0);
  const items = testimonials.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  /* ============================================
     ANTRIAN FLIP SATU PER SATU
     ============================================ */
  useEffect(() => {
    if (shown >= target) return;
    const timer = setTimeout(() => setShown((n) => n + 1), STEP_MS);
    return () => clearTimeout(timer);
  }, [shown, target]);

  const goToPage = (next: number) => {
    if (next === page) return;
    setPage(next);
    setTarget(0);
    setShown(0);
    document.getElementById("cerita")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <MotionConfig reducedMotion="user">
      <section id="cerita" className="section-padding scroll-mt-4">
        <div className="container-custom">
          {/* Testimonial Grid */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
            {items.map((item, index) => (
              <FlipCard
                key={item.id}
                show={index < shown}
                onEnter={() => setTarget((n) => Math.max(n, index + 1))}
              >
                <TestimonialCard {...item} />
              </FlipCard>
            ))}
          </div>

          {/* Pagination */}
          <div className="mt-8 flex justify-center gap-2">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => goToPage(n)}
                className={`size-10 cursor-pointer rounded-lg text-sm font-medium ${
                  n === page
                    ? "bg-rabiku-blue text-white shadow-md"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
