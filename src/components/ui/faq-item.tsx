/* ============================================
   src/components/ui/faq-item.tsx
   FAQ ITEM - RABIKU.COM
   ============================================ */

"use client";

import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

/* ============================================
   PROPS INTERFACE
   ============================================ */
interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

/* ============================================
   FAQ ITEM COMPONENT
   ============================================ */
export default function FAQItem({
  question,
  answer,
  isOpen,
  onToggle,
}: FAQItemProps) {
  return (
    <motion.div
      className="border-b border-gray-100 last:border-0"
      whileHover={{ x: 4 }}
      transition={{ duration: 0.2 }}
    >
      {/* FAQ Trigger */}
      <button
        onClick={onToggle}
        className="flex items-center justify-between w-full py-4 text-left transition-colors group"
      >
        {/* Question Text */}
        <span
          className={`
            text-md font-medium pr-4 transition-colors
            ${
              isOpen
                ? "text-rabiku-blue"
                : "text-gray-800 group-hover:text-rabiku-blue"
            }
          `}
        >
          {question}
        </span>

        {/* Chevron Icon */}
        <ChevronDown
          size={18}
          className={`shrink-0 transition-all duration-300 ${
            isOpen
              ? "rotate-180 text-rabiku-blue"
              : "text-gray-400 group-hover:text-rabiku-blue"
          }`}
        />
      </button>

      {/* Answer Content */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-4 text-md text-gray-500 leading-relaxed">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}