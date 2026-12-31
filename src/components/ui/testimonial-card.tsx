/* ============================================
   src/components/ui/testimonial-card.tsx
   TESTIMONIAL CARD - RABIKU.COM
   ============================================ */

"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronDown, ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Stars from "@/components/ui/stars";
import LiquidGlass from "@/components/ui/liquid-glass";
import type { Testimonial } from "@/constants/testimonials";

/* ============================================
   MAIN COMPONENT
   ============================================ */
export default function TestimonialCard({
  couple,
  date,
  rating,
  text,
  image,
}: Testimonial) {
  const [isExpanded, setIsExpanded] = useState(false);
  const ToggleIcon = isExpanded ? ChevronUp : ChevronDown;

  return (
    <div
      className="group relative aspect-3/4 h-full w-full cursor-pointer rounded-2xl shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
      onClick={() => setIsExpanded(!isExpanded)}
    >
      {/* Potong Sudut */}
      <div className="absolute inset-0 isolate overflow-hidden rounded-2xl bg-gray-100 [clip-path:inset(0_round_1rem)]">
        <Image
          src={image}
          alt={couple}
          fill
          loading="eager"
          sizes="(max-width: 1024px) 50vw, 20vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Identitas dan Cerita */}
        <LiquidGlass className="max-h-[85%] px-3 pb-3">
          <div className="flex items-end justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold">dari {couple}</h3>
              <p className="mb-1 text-xs">{date}</p>
              <Stars rating={rating} />
            </div>
            <button
              type="button"
              className="cursor-pointer"
              aria-expanded={isExpanded}
              aria-label={
                isExpanded ? "Sembunyikan testimonial" : "Tampilkan testimonial"
              }
            >
              <ToggleIcon size={18} />
            </button>
          </div>

          <AnimatePresence initial={false}>
            {isExpanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <p
                  data-lenis-prevent
                  className="mt-2 max-h-32 overflow-y-auto text-xs leading-relaxed scrollbar-hide"
                >
                  {text}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </LiquidGlass>
      </div>
    </div>
  );
}
