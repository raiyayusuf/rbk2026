/* ============================================
   src/components/testimonial/testimonial-hero.tsx
   HERO HALAMAN TESTIMONIAL
   ============================================ */

"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { testimonials, type Testimonial } from "@/constants/testimonials";
import Modal from "@/components/modals/modal";
import Stars from "@/components/ui/stars";
import JellyWobble from "@/components/ui/jelly-wobble";

/* ============================================
   STACK LAYOUT (SESUAI FIGMA)
   urutan = tumpukan bawah ke atas
   ============================================ */
const stack = [
  { id: 2, left: 4, top: 36, rotate: -15 },
  { id: 14, left: 39, top: 2, rotate: -6 },
  { id: 21, left: 62, top: 7, rotate: 10 },
  { id: 26, left: 27, top: 43, rotate: 2 },
  { id: 31, left: 14, top: 6, rotate: -15 },
  { id: 39, left: 49, top: 49, rotate: 6 },
  { id: 42, left: 72, top: 31, rotate: 3 },
];

const average = (
  testimonials.reduce((sum, t) => sum + t.rating, 0) / testimonials.length
).toLocaleString("id-ID", { maximumFractionDigits: 1 });

/* ============================================
   MAIN COMPONENT
   ============================================ */
export default function TestimonialHero() {
  const [selected, setSelected] = useState<Testimonial | null>(null);

  return (
    <MotionConfig reducedMotion="user">
      <section className="flex min-h-svh items-center overflow-hidden pt-20">
        <div className="container-custom grid items-center gap-12 py-8 md:grid-cols-2">
          {/* Teks Hero */}
          <div className="text-center md:text-left">
            <h1 className="text-3xl lg:text-5xl font-bold leading-tight text-gray-900">
              Mereka udah{" "}
              <span className="text-rabiku-blue">sebar undangan.</span>{" "}
              <span className="text-rabiku-pink">Giliran kalian.</span>
            </h1>
            <p className="mt-4 text-sm md:text-base leading-relaxed text-gray-500">
              Baca cerita pasangan yang nyiapin hari besarnya bareng Rabiku,
              dari isi data pertama sampai tamu terakhir konfirmasi.
            </p>

            {/* Rating */}
            <p className="mt-8 flex items-center justify-center gap-2 text-4xl font-bold text-gray-900 md:justify-start">
              {average}
              <span className="text-yellow-400">★</span>
            </p>
            <p className="mb-6 text-sm text-gray-500">
              Penilaian dari {testimonials.length} pasangan
            </p>

            <JellyWobble>
              <a
                href="#cerita"
                className="inline-flex items-center gap-2 rounded-full bg-rabiku-pink px-7 py-3 text-sm font-semibold text-white shadow-md"
              >
                Intip Cerita Mereka <ArrowDown size={18} />
              </a>
            </JellyWobble>
          </div>

          {/* Tumpukan Card */}
          <div className="relative mx-auto aspect-4/3 w-full max-w-xl">
            {stack.map(({ id, left, top, rotate }, i) => {
              const item = testimonials.find((t) => t.id === id);
              if (!item) return null;

              return (
                <motion.button
                  key={id}
                  type="button"
                  onClick={() => setSelected(item)}
                  aria-label={`Baca cerita ${item.couple}`}
                  initial={{ opacity: 0, y: 60, rotate: 0 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    rotate,
                    transition: { delay: i * 0.12, duration: 0.6 },
                  }}
                  whileHover={{ scale: 1.18, rotate: 0, y: -12 }}
                  whileFocus={{ scale: 1.18, rotate: 0, y: -12 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                  style={{ left: `${left}%`, top: `${top}%` }}
                  className="group absolute aspect-3/4 w-[27%] cursor-pointer overflow-hidden rounded-2xl border-4 border-white bg-gray-100 shadow-lg hover:z-20 hover:shadow-2xl focus-visible:z-20"
                >
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    loading="eager"
                    sizes="(min-width: 768px) 170px, 27vw"
                    className="object-cover"
                  />
                  <span className="absolute inset-x-0 bottom-0 bg-white/85 py-1 text-[10px] font-semibold text-gray-900 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                    {item.couple}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Popup Cerita */}
      <AnimatePresence>
        {selected && (
          <Modal
            title={`dari ${selected.couple}`}
            onClose={() => setSelected(null)}
          >
            <Stars rating={selected.rating} size={16} />
            <p className="mt-1 text-xs text-gray-500">{selected.date}</p>
            <p className="mt-4 text-sm leading-relaxed text-gray-700">
              {selected.text}
            </p>
          </Modal>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
