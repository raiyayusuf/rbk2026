/* ============================================
   src/hooks/useSectionSnap.ts
   SEKALI SCROLL PINDAH SECTION
   ============================================ */

import { useEffect, type RefObject } from "react";
import { useLenis } from "lenis/react";

/* ============================================
   SNAP CONFIG
   ============================================ */
const DURATION = 1.1;
const IDLE_MS = 200;
const TOLERANCE = 40;

export const useSectionSnap = (ref: RefObject<HTMLElement | null>) => {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    let busy = false;
    let holding = false;
    let lastWheel = 0;

    const onWheel = (e: WheelEvent) => {
      const el = ref.current;
      if (!el || e.ctrlKey || !e.deltaY) return;

      // Tahan sisa dorongan trackpad
      if (e.timeStamp - lastWheel >= IDLE_MS) holding = false;
      lastWheel = e.timeStamp;

      const { top, bottom } = el.getBoundingClientRect();
      const middle = window.innerHeight / 2;
      const active = top < middle && bottom > middle;
      if (!busy && !holding && !active) return;

      e.preventDefault();
      e.stopPropagation();
      if (busy || holding) return;

      const down = e.deltaY > 0;
      const here = window.scrollY + top;
      const entering = down ? top > TOLERANCE : top < -TOLERANCE;
      const next = down ? here + el.offsetHeight : here - window.innerHeight;

      busy = true;
      holding = true;
      lenis.scrollTo(entering ? here : next, {
        duration: DURATION,
        lock: true,
        force: true,
        onComplete: () => {
          busy = false;
        },
      });
    };

    const options = { capture: true, passive: false };
    window.addEventListener("wheel", onWheel, options);
    return () => window.removeEventListener("wheel", onWheel, options);
  }, [lenis, ref]);
};
