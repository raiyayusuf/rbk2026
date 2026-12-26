/* ============================================
   src/components/ui/under-construction.tsx
   UNDER CONSTRUCTION COMPONENT - RABIKU.COM
   ============================================ */

import Image from "next/image";
import { Construction } from "lucide-react";

/* ============================================
   UNDER CONSTRUCTION COMPONENT
   ============================================ */
interface UnderConstructionProps {
  title?: string;
  description?: string;
}

export default function UnderConstruction({
  title = "Halaman Sedang Dalam Pengembangan",
  description = "Kami sedang bekerja keras untuk menghadirkan fitur ini. Silakan kembali lagi nanti.",
}: UnderConstructionProps) {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="flex flex-col items-center text-center max-w-md">
        {/* Icon Construction - Gede, Hitam, Tanpa Box */}
        <Construction
          size={106}
          strokeWidth={1.5}
          className="text-gray-900 mb-6"
        />

        {/* Title */}
        <h2 className="text-2xl font-bold text-gray-900">{title}</h2>

        {/* Description */}
        <p className="text-gray-500 text-base mt-3 leading-relaxed">
          {description}
        </p>

        {/* Dot Pulse */}
        <div className="mt-6 flex items-center gap-2 text-sm text-gray-400">
          <span>Mohon tunggu update selanjutnya</span>
        </div>

        {/* Logo Rabiku - Kecil di Bawah */}
        <div className="mt-8">
          <Image
            src="/logo/logo-rabiku-text-color.png"
            alt="Rabiku.com"
            width={120}
            height={32}
            className="h-8 w-auto"
            priority
            loading="eager"
          />
        </div>
      </div>
    </div>
  );
}
