/* ============================================
   src/components/modals/modal.tsx
   KERANGKA MODAL REUSABLE - RABIKU.COM
   ============================================ */

"use client";

import { ReactNode, useEffect } from "react";
import { motion, MotionConfig } from "framer-motion";
import { X } from "lucide-react";

/* ============================================
   PROPS INTERFACE
   ============================================ */
interface ModalProps {
  title: string;
  onClose: () => void;
  children: ReactNode;
}

/* ============================================
   MAIN COMPONENT
   ============================================ */
export default function Modal({ title, onClose, children }: ModalProps) {
  /* Tutup pakai Escape */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Overlay: fade masuk & keluar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          onClick={onClose}
        />

        {/* Konten modal: slide naik & turun */}
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{
            opacity: 0,
            y: 60,
            scale: 0.96,
            transition: { duration: 0.2, ease: "easeIn" },
          }}
          transition={{ type: "spring", stiffness: 300, damping: 28 }}
          role="dialog"
          aria-modal="true"
          aria-label={title}
          className="relative max-h-full w-full max-w-md overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"
        >
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-bold text-gray-900">{title}</h3>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup"
              className="text-gray-400 hover:text-gray-600"
            >
              <X size={20} />
            </button>
          </div>
          {children}
        </motion.div>
      </div>
    </MotionConfig>
  );
}
