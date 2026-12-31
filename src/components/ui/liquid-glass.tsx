/* ============================================
   src/components/ui/liquid-glass.tsx
   LAPISAN KACA CAIR TANPA KOTAK
   ============================================ */

import type { ReactNode } from "react";

/* ============================================
   PROPS INTERFACE
   ============================================ */
interface LiquidGlassProps {
  blur?: boolean;
  className?: string;
  children: ReactNode;
}

const fadeMask = "linear-gradient(to top, black 60%, transparent)";

/* ============================================
   MAIN COMPONENT
   ============================================ */
const LiquidGlass = ({
  blur = true,
  className = "",
  children,
}: LiquidGlassProps) => (
  <div
    className={`absolute inset-x-0 bottom-0 text-white [text-shadow:0_1px_3px_rgb(0_0_0/0.6)] ${className}`}
  >
    {/* Blur Memudar */}
    <div
      aria-hidden
      className={`absolute inset-x-0 bottom-0 -top-6 bg-linear-to-t from-slate-900/75 via-slate-900/50 to-transparent ${blur ? "backdrop-blur-md backdrop-saturate-150" : ""}`}
      style={
        blur ? { maskImage: fadeMask, WebkitMaskImage: fadeMask } : undefined
      }
    />
    <div className="relative">{children}</div>
  </div>
);

export default LiquidGlass;
