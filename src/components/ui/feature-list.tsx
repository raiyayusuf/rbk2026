/* ============================================
   src/components/ui/feature-list.tsx
   DAFTAR FITUR DENGAN PILL GLIDE - RABIKU.COM
   ============================================ */

"use client";

import { useEffect } from "react";
import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
} from "framer-motion";
import type { LucideIcon } from "lucide-react";

/* ============================================
   UKURAN DAN KECEPATAN
   ============================================ */
const ROW = 44; // tinggi fitur biasa (px)
const OPEN = 160; // tinggi fitur terpilih (px)
const ease: [number, number, number, number] = [0.65, 0, 0.35, 1];
const lead = { duration: 0.55, ease };
const trail = { duration: 0.65, delay: 0.18, ease };

/* ============================================
   PROPS INTERFACE
   ============================================ */
interface FeatureListProps {
  items: { icon: LucideIcon; title: string; description: string }[];
  active: number;
  onSelect: (index: number) => void;
}

/* ============================================
   MAIN COMPONENT
   Lapisan bawah: teks pink
   Lapisan atas: box pink, dipotong seukuran pill
   ============================================ */
export default function FeatureList({
  items,
  active,
  onSelect,
}: FeatureListProps) {
  const top = useMotionValue(active * ROW);
  const bottom = useMotionValue((items.length - 1 - active) * ROW);
  const clipPath = useMotionTemplate`inset(${top}px 0px ${bottom}px 0px round 16px)`;

  useEffect(() => {
    const nextTop = active * ROW;
    const goingDown = nextTop > top.get();

    // Ujung depan jalan duluan
    animate(top, nextTop, goingDown ? trail : lead);
    animate(
      bottom,
      (items.length - 1 - active) * ROW,
      goingDown ? lead : trail,
    );
  }, [active, items.length, top, bottom]);

  const renderRows = (onPill: boolean) =>
    items.map(({ icon: Icon, title, description }, i) => {
      const isActive = i === active;
      return (
        <motion.div
          key={title}
          initial={false}
          animate={{ height: isActive ? OPEN : ROW }}
          transition={lead}
          className="relative overflow-hidden"
        >
          <button
            type="button"
            tabIndex={onPill ? -1 : 0}
            aria-pressed={isActive}
            onClick={() => onSelect(i)}
            className={`flex h-full w-full cursor-pointer items-start gap-3 rounded-2xl px-3 text-left ${
              onPill
                ? "text-white"
                : "text-rabiku-pink/55 transition-colors duration-300 hover:text-rabiku-pink focus-visible:text-rabiku-pink"
            }`}
          >
            {/* Ikon membesar halus */}
            <span className="flex h-11 w-10 shrink-0 items-center justify-center">
              <motion.span
                initial={false}
                animate={{ scale: isActive ? 1 : 0.65 }}
                transition={lead}
                className="flex"
              >
                <Icon size={34} strokeWidth={1.75} />
              </motion.span>
            </span>

            <span className="min-w-0 flex-1">
              <span className="block text-base font-bold leading-11">
                {title}
              </span>

              {/* Box deskripsi */}
              <motion.span
                initial={false}
                animate={{ opacity: isActive ? 1 : 0 }}
                transition={{ duration: 0.4, delay: isActive ? 0.25 : 0 }}
                className={`flex items-center rounded-xl p-3 text-sm leading-snug ${
                  onPill ? "bg-white text-rabiku-pink-dark" : "sr-only"
                }`}
                style={{ height: OPEN - ROW - 12 }}
              >
                {description}
              </motion.span>
            </span>
          </button>
        </motion.div>
      );
    });

  return (
    <div className="relative">
      {renderRows(false)}

      {/* Box pink meluncur */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-rabiku-pink"
        style={{ clipPath }}
      >
        {renderRows(true)}
      </motion.div>
    </div>
  );
}
