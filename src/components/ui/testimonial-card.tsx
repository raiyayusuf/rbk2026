/* ============================================
   src/components/ui/testimonial-card.tsx
   TESTIMONIAL CARD - RABIKU.COM
   ============================================ */

"use client";

import { useState } from "react";
import Image from "next/image";
import { Star, ChevronDown, ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

/* ============================================
   PROPS INTERFACE
   ============================================ */
interface TestimonialCardProps {
  name: string;
  couple: string;
  date: string;
  rating: number;
  text: string;
  image: string;
}

/* ============================================
   GLASS THEMES
   ============================================ */
const THEMES = {
  light: {
    box: "bg-white/25 [text-shadow:0_0_8px_white]",
    boxOpen: "bg-white/45 [text-shadow:0_0_8px_white]",
    title: "text-gray-900",
    date: "text-gray-700",
    body: "text-gray-900",
    first: "text-rabiku-pink-dark",
    second: "text-rabiku-blue",
    icon: "text-rabiku-blue",
    emptyStar: "text-gray-500",
  },
  dark: {
    box: "bg-black/30 [text-shadow:0_0_8px_black]",
    boxOpen: "bg-black/45 [text-shadow:0_0_8px_black]",
    title: "text-white",
    date: "text-white/85",
    body: "text-white",
    first: "text-pink-200",
    second: "text-blue-200",
    icon: "text-white",
    emptyStar: "text-white/60",
  },
};

/* ============================================
   HELPER FUNCTIONS
   ============================================ */
const isDarkImage = (img: HTMLImageElement) => {
  const size = 32;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return false;

  // Potongan sesuai object-cover 3:4
  const { naturalWidth: w, naturalHeight: h } = img;
  const cropW = Math.min(w, h * 0.75);
  const cropH = Math.min(h, w / 0.75);
  const x = (w - cropW) / 2;
  const y = (h - cropH) / 2;

  // Ambil 45% area bawah
  ctx.fillStyle = "white";
  ctx.fillRect(0, 0, size, size);
  ctx.drawImage(
    img,
    x,
    y + cropH * 0.55,
    cropW,
    cropH * 0.45,
    0,
    0,
    size,
    size,
  );

  const { data } = ctx.getImageData(0, 0, size, size);
  let darkPixels = 0;
  for (let i = 0; i < data.length; i += 4) {
    const luma = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
    if (luma < 100) darkPixels++;
  }

  return darkPixels / (size * size) > 0.35;
};

/* ============================================
   MAIN COMPONENT
   ============================================ */
export default function TestimonialCard({
  name,
  couple,
  date,
  rating,
  text,
  image,
}: TestimonialCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const theme = isDark ? THEMES.dark : THEMES.light;
  const ToggleIcon = isExpanded ? ChevronUp : ChevronDown;
  const [first, second] = couple.split(" & ");

  return (
    <div className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 hover:-translate-y-1 h-full flex flex-col">
      {/* Foto Pasangan */}
      <div className="relative aspect-3/4 bg-gray-100 overflow-hidden shrink-0">
        <Image
          src={image}
          alt={name}
          fill
          loading="eager"
          sizes="(max-width: 1024px) 50vw, 25vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          onLoad={(e) => setIsDark(isDarkImage(e.currentTarget))}
        />

        {/* Box Testimoni */}
        <div
          className={`absolute bottom-3 left-3 right-3 p-4 backdrop-blur-lg border border-white/50 rounded-xl shadow-md cursor-pointer transition-colors duration-300 max-h-[90%] overflow-hidden flex flex-col ${
            isExpanded ? theme.boxOpen : theme.box
          }`}
          onClick={() => setIsExpanded(!isExpanded)}
        >
          {/* Header Testimoni */}
          <div className="flex flex-wrap items-start justify-between gap-x-2 gap-y-1 shrink-0">
            {/* Nama dan Tanggal */}
            <div>
              <h3 className={`text-sm font-semibold ${theme.title}`}>
                dari{" "}
                {second ? (
                  <>
                    <span className={theme.first}>{first}</span> &{" "}
                    <span className={theme.second}>{second}</span>
                  </>
                ) : (
                  couple
                )}
              </h3>
              <p className={`text-xs mt-0.5 ${theme.date}`}>{date}</p>
            </div>

            {/* Rating dan Toggle */}
            <div className="ml-auto flex flex-col items-end gap-1">
              <div className="flex items-center gap-0.5 h-5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`size-3 md:size-3.5 ${
                      i < rating
                        ? "fill-yellow-400 text-yellow-400"
                        : theme.emptyStar
                    }`}
                  />
                ))}
              </div>

              {/* Tombol Toggle */}
              <button
                type="button"
                className={`shrink-0 cursor-pointer ${theme.icon}`}
                aria-expanded={isExpanded}
                aria-label={
                  isExpanded
                    ? "Sembunyikan testimonial"
                    : "Tampilkan testimonial"
                }
              >
                <ToggleIcon size={18} />
              </button>
            </div>
          </div>

          {/* Isi Testimoni */}
          <AnimatePresence initial={false}>
            {isExpanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="overflow-hidden min-h-0"
              >
                <div className="mt-2 overflow-y-auto max-h-30 md:max-h-40 scrollbar-hide">
                  <p
                    className={`text-xs leading-relaxed pt-2 border-t border-white/60 ${theme.body}`}
                  >
                    {text}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
