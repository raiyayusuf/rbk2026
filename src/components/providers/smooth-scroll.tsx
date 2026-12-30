/* ============================================
   src/components/providers/smooth-scroll.tsx
   SMOOTH SCROLL LANDING PAGE - RABIKU.COM
   ============================================ */

"use client";

import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";

/* ============================================
   SMOOTH SCROLL OPTIONS
   lerp makin kecil = makin halus
   ============================================ */
const options = {
  lerp: 0.08,
  allowNestedScroll: true,
  stopInertiaOnNavigate: true,
};

/* ============================================
   MAIN COMPONENT
   ============================================ */
export default function SmoothScroll() {
  return <ReactLenis root options={options} />;
}
