/* ============================================
   src/components/testimonial/testimonial-hero.tsx
   HERO HALAMAN TESTIMONIAL
   ============================================ */

"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, MotionConfig } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { testimonials, type Testimonial } from "@/constants/testimonials";
import Stars from "@/components/ui/stars";
import LiquidGlass from "@/components/ui/liquid-glass";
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
   STACK CARD
   ============================================ */
interface StackCardProps {
  item: Testimonial;
  rotate: number;
  open: boolean;
  onRaise: () => void;
  onToggle: () => void;
}

const StackCard = ({
  item,
  rotate,
  open,
  onRaise,
  onToggle,
}: StackCardProps) => {
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      onHoverStart={onRaise}
      onFocus={onRaise}
      aria-expanded={open}
      aria-label={`Cerita ${item.couple}`}
      initial={false}
      animate={{ rotate: open ? 0 : rotate, scale: open ? 1.35 : 1, y: 0 }}
      whileHover={{ rotate: 0, scale: open ? 1.35 : 1.18, y: -12 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className="group relative block size-full cursor-pointer rounded-2xl text-left shadow-lg hover:shadow-2xl"
    >
      {/* Potong Sudut */}
      <span className="absolute inset-0 isolate block overflow-hidden rounded-2xl border border-white bg-gray-100 [clip-path:inset(0_round_1rem)]">
        <Image
          src={item.image}
          alt=""
          fill
          loading="eager"
          sizes="(min-width: 768px) 220px, 37vw"
          className="object-cover"
        />

        {/* Detail dan Cerita */}
        <LiquidGlass
          className={`px-2 pb-2 transition-opacity ${open ? "" : "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"}`}
        >
          <span className="block truncate text-[11px] font-semibold">
            {item.couple}
          </span>
          <span className="block text-[10px]">{item.date}</span>
          <Stars rating={item.rating} size={10} />
          {open && (
            <span
              data-lenis-prevent
              className="mt-1 block max-h-24 overflow-y-auto text-[10px] leading-snug scrollbar-hide"
            >
              {item.text}
            </span>
          )}
        </LiquidGlass>
      </span>
    </motion.button>
  );
};

/* ============================================
   MAIN COMPONENT
   ============================================ */
export default function TestimonialHero() {
  const [openId, setOpenId] = useState<number | null>(null);
  const [order, setOrder] = useState(() => stack.map((card) => card.id));

  // Card terakhir disentuh jadi paling atas
  const raise = (id: number) =>
    setOrder((prev) => [...prev.filter((n) => n !== id), id]);

  const toggle = (id: number) => {
    raise(id);
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <MotionConfig reducedMotion="user">
      <section className="flex min-h-svh items-center pt-20">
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
                <motion.div
                  key={id}
                  initial={{ opacity: 0, y: 60 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.12, duration: 0.6 }}
                  style={{
                    left: `${left}%`,
                    top: `${top}%`,
                    zIndex: order.indexOf(id) + 1,
                  }}
                  className="absolute aspect-3/4 w-[27%]"
                >
                  <StackCard
                    item={item}
                    rotate={rotate}
                    open={openId === id}
                    onRaise={() => raise(id)}
                    onToggle={() => toggle(id)}
                  />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
