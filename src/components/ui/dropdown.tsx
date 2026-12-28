/* ============================================
   src/components/ui/dropdown.tsx
   DROPDOWN REUSABLE - RABIKU.COM
   ============================================ */

"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";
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

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedLabel =
    options.find((opt) => opt.value === value)?.label || label;

  return (
    <div ref={dropdownRef} className={cn("relative", className)}>
      {/* Dropdown Trigger */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-gray-600 rounded-xl transition-all duration-200",
          glass
            ? "border border-white/60 bg-white/50 shadow-sm ring-1 ring-gray-900/5 hover:bg-white/80"
            : "bg-gray-100 hover:bg-gray-200",
        )}
      >
        <span>{selectedLabel}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          <ChevronDown size={16} />
        </motion.div>
      </button>

      {/* Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -30, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -30, height: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className={cn(
              "absolute top-full left-0 mt-2 min-w-45 rounded-xl shadow-lg border py-2 z-50 overflow-hidden",
              glass
                ? "border-white/60 bg-white/70 ring-1 ring-gray-900/5 backdrop-blur-xl"
                : "border-gray-100 bg-white",
            )}
          >
            {options.map((opt, index) => (
              <motion.button
                key={opt.value}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.4,
                  delay: 0.1 + index * 0.08,
                  ease: "easeOut",
                }}
                onClick={() => {
                  onChange(opt.value);
                  setIsOpen(false);
                }}
                className={cn(
                  "block w-full text-left px-5 py-2.5 text-sm transition-all duration-200",
                  value === opt.value
                    ? "text-rabiku-blue bg-rabiku-blue/10 font-semibold"
                    : glass
                      ? "text-gray-600 hover:bg-white/70"
                      : "text-gray-600 hover:bg-gray-50",
                )}
              >
                {opt.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
