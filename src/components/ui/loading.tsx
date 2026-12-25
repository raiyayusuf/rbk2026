/* ============================================
   src/components/ui/loading.tsx
   LOADING SCREEN - RABIKU.COM
   ============================================ */

"use client";

import Image from "next/image";
import { motion } from "framer-motion";

/* ============================================
   LOADING COMPONENT
   ============================================ */
export default function Loading() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        {/* Logo Jumping */}
        <motion.div
          animate={{
            y: [0, -18, 0],
            scale: [1, 0.96, 1],
          }}
          transition={{
            duration: 0.9,
            repeat: Infinity,
            ease: "easeInOut",
            times: [0, 0.5, 1],
          }}
        >
          <Image
            src="/logo/logo-rabiku-color.png"
            alt="Rabiku.com"
            width={80}
            height={80}
            className="h-16 w-16 md:h-20 md:w-20 object-contain"
            priority
            loading="eager"
          />
        </motion.div>

        {/* Shadow Bawah (Ikut Mengecil) */}
        <motion.div
          animate={{
            scaleX: [1, 0.6, 1],
            opacity: [0.25, 0.1, 0.25],
          }}
          transition={{
            duration: 0.9,
            repeat: Infinity,
            ease: "easeInOut",
            times: [0, 0.5, 1],
          }}
          className="w-16 h-1.5 bg-rabiku-blue/30 rounded-full blur-sm"
        />

        {/* Loading Text */}
        <motion.p
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="text-xs text-gray-400 font-medium"
        >
          Memuat...
        </motion.p>
      </div>
    </div>
  );
}
