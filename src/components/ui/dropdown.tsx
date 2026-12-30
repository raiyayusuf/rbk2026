/* ============================================
   src/components/ui/dropdown.tsx
   DROPDOWN REUSABLE - RABIKU.COM
   ============================================ */

"use client";

import { useState, useRef, useEffect } from "react";
import { Check, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/utils";

/* ============================================
   PROPS INTERFACE
   ============================================ */
interface DropdownProps {
  label: string;
  options: { label: string; value: string }[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
  glass?: boolean;
}

/* ============================================
   ANIMATION VARIANTS
   ============================================ */
const smooth: [number, number, number, number] = [0.22, 1, 0.36, 1];

const menuVariants = {
  hidden: {
    opacity: 0,
    y: -10,
    scale: 0.95,
    transition: { duration: 0.7, ease: smooth },
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.8, ease: smooth, staggerChildren: 0.09 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -14, transition: { duration: 0.5 } },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: smooth } },
};

/* ============================================
   DROPDOWN COMPONENT
   ============================================ */
export default function Dropdown({
  label,
  options,
  value,
  onChange,
  className,
  glass = false,
}: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selectedLabel =
    options.find((opt) => opt.value === value)?.label || label;

  /* ============================================
     TUTUP SAAT KLIK LUAR / ESC
     ============================================ */
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (!dropdownRef.current?.contains(e.target as Node)) setIsOpen(false);
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <div ref={dropdownRef} className={cn("relative", className)}>
      {/* Dropdown Trigger */}
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "inline-flex cursor-pointer items-center gap-2 px-4 py-2.5 text-sm font-medium text-gray-700 transition-colors duration-200",
          glass
            ? "rounded-full border border-white/60 bg-white/50 shadow-sm ring-1 ring-gray-900/5 hover:bg-white/80"
            : "rounded-xl bg-gray-100 hover:bg-gray-200",
        )}
      >
        <span>{selectedLabel}</span>
        <ChevronDown
          size={16}
          className={cn(
            "text-gray-400 transition-transform duration-200",
            isOpen && "rotate-180",
          )}
        />
      </button>

      {/* Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className={cn(
              "absolute top-full right-0 z-50 mt-3 w-52 origin-top-right rounded-2xl border p-1.5",
              glass
                ? "border-white/70 bg-white/60 shadow-[0_16px_40px_rgba(15,23,42,0.18)] ring-1 ring-gray-900/5 backdrop-blur-2xl backdrop-saturate-150"
                : "border-gray-100 bg-white shadow-lg",
            )}
          >
            {options.map((opt) => {
              const isActive = value === opt.value;
              return (
                <motion.button
                  key={opt.value}
                  variants={itemVariants}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => {
                    onChange(opt.value);
                    setIsOpen(false);
                  }}
                  className={cn(
                    "flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2 text-left text-sm transition-colors duration-150",
                    isActive
                      ? "bg-white/80 font-semibold text-gray-900 shadow-sm"
                      : "text-gray-700 hover:bg-white/60",
                    !glass && "hover:bg-gray-100",
                  )}
                >
                  <span className="flex-1">{opt.label}</span>
                  {isActive && <Check size={16} className="text-rabiku-blue" />}
                </motion.button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
