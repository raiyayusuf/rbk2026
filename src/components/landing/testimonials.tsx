/* ============================================
   src/components/landing/testimonials.tsx
   TESTIMONIALS SECTION - RABIKU.COM
   ============================================ */

"use client";

import { useEffect, useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { testimonials } from "@/constants/testimonials";
import TestimonialCard from "@/components/ui/testimonial-card";
import FlipCard from "@/components/ui/flip-card";

/* ============================================
   ANIMATION CONFIG
   ============================================ */
const ITEMS_PER_PAGE = 8;
const STEP_MS = 200;

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

/* ============================================
   TESTIMONIALS SECTION
   ============================================ */
export default function Testimonials() {
  const [currentPage, setCurrentPage] = useState(1);
  const [target, setTarget] = useState(0);
  const [shown, setShown] = useState(0);

  const totalPages = Math.ceil(testimonials.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentTestimonials = testimonials.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE,
  );

  /* ============================================
     ANTRIAN FLIP SATU PER SATU
     ============================================ */
  useEffect(() => {
    if (shown >= target) return;
    const timer = setTimeout(() => setShown((n) => n + 1), STEP_MS);
    return () => clearTimeout(timer);
  }, [shown, target]);

  /* ============================================
     HANDLER FUNCTIONS
     ============================================ */
  const goToPage = (page: number) => {
    if (page < 1 || page > totalPages || page === currentPage) return;
    setCurrentPage(page);
    setTarget(0);
    setShown(0);
  };

  const getPageNumbers = () => {
    if (totalPages <= 5)
      return Array.from({ length: totalPages }, (_, i) => i + 1);

    const start = Math.max(2, currentPage - 1);
    const end = Math.min(totalPages - 1, currentPage + 1);
    const middle = Array.from({ length: end - start + 1 }, (_, i) => start + i);

    return [
      1,
      ...(currentPage > 3 ? ["..."] : []),
      ...middle,
      ...(currentPage < totalPages - 2 ? ["..."] : []),
      totalPages,
    ];
  };

  return (
    <MotionConfig reducedMotion="user">
      <section className="section-padding bg-white" id="testimonials">
        <div className="container-custom">
          {/* Header */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center max-w-2xl mx-auto mb-10"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
              <span className="text-rabiku-pink">Cerita </span>
              <span className="text-rabiku-blue">Bahagia </span>
              dari Mereka
            </h2>
            <p className="mt-3 text-base text-gray-500">
              Pengalaman pasangan yang sudah menggunakan{" "}
              <span className="text-rabiku-pink font-semibold">Rabi</span>
              <span className="text-rabiku-blue font-semibold">ku </span>
              untuk momen spesial mereka
            </p>
          </motion.div>

          {/* Testimonial Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {currentTestimonials.map((testimonial, index) => (
              <FlipCard
                key={testimonial.id}
                show={index < shown}
                onEnter={() => setTarget((n) => Math.max(n, index + 1))}
              >
                <TestimonialCard {...testimonial} />
              </FlipCard>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-8">
              <button
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage === 1}
                aria-label="Halaman sebelumnya"
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft size={20} />
              </button>

              {getPageNumbers().map((page, index) => (
                <button
                  key={index}
                  onClick={() => typeof page === "number" && goToPage(page)}
                  disabled={page === "..."}
                  className={`w-10 h-10 rounded-lg text-sm font-medium transition-all duration-200 ${
                    page === currentPage
                      ? "bg-rabiku-blue text-white shadow-md"
                      : page === "..."
                        ? "cursor-default text-gray-400"
                        : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  {page}
                </button>
              ))}

              <button
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                aria-label="Halaman berikutnya"
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          )}
        </div>
      </section>
    </MotionConfig>
  );
}
