/* ============================================
   src/components/ui/liquid-glass.tsx
   LAPISAN KACA CAIR TANPA KOTAK
   ============================================ */

import type { ReactNode } from "react";

/* ============================================
   PROPS INTERFACE
   ============================================ */
interface LiquidGlassProps {
  dark: boolean;
  className?: string;
  children: ReactNode;
}

const fadeMask = "linear-gradient(to top, black 55%, transparent)";

/* ============================================
   MAIN COMPONENT
   ============================================ */
const LiquidGlass = ({ dark, className = "", children }: LiquidGlassProps) => (
  <div
    className={`absolute inset-x-0 bottom-0 ${dark ? "text-white [text-shadow:0_0_6px_black]" : "text-gray-900 [text-shadow:0_0_6px_white]"} ${className}`}
  >
    {/* Blur Memudar */}
    <div
      aria-hidden
      className={`absolute inset-x-0 bottom-0 -top-6 bg-linear-to-t backdrop-blur-md backdrop-saturate-150 ${dark ? "from-black/55 to-transparent" : "from-white/60 to-transparent"}`}
      style={{ maskImage: fadeMask, WebkitMaskImage: fadeMask }}
    />
    <div className="relative">{children}</div>
  </div>
);

export default LiquidGlass;
