/* ============================================
   src/components/ui/scroll-tour.tsx
   AUTO BUKA FITUR SAAT SCROLL - RABIKU.COM
   ============================================ */

"use client";

import { ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { useLenis } from "lenis/react";

/* ============================================
   PENGATURAN SCROLL
   STEP makin besar = makin tidak sensitif
   DELAY = jeda minimal antar fitur (ms)
   ============================================ */
const STEP = 220;
const DELAY = 400;
const NAVBAR = 80;

/* ============================================
   PROPS INTERFACE
   ============================================ */
interface ScrollTourProps {
  steps: number;
  onStep: (index: number) => void;
  children: ReactNode;
}

/* ============================================
   MAIN COMPONENT
   ============================================ */
const ScrollTour = ({ steps, onStep, children }: ScrollTourProps) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const current = useRef(0);
  const anchor = useRef(0);
  const [pin, setPin] = useState<{ height: number; top: number } | null>(null);
  const [done, setDone] = useState(false);
  const reduceMotion = useReducedMotion();
  const lenis = useLenis();

  /* ============================================
     UKUR KONTEN, NEMPEL HANYA KALAU MUAT
     ============================================ */
  useEffect(() => {
    const content = contentRef.current;
    if (!content || done || reduceMotion) return;

    const measure = () => {
      const height = content.offsetHeight;
      const fits = height + NAVBAR <= window.innerHeight;
      const next = fits
        ? {
            height: height + steps * STEP,
            top: Math.max(NAVBAR, (window.innerHeight - height) / 2),
          }
        : null;
      setPin((prev) =>
        prev?.height === next?.height && prev?.top === next?.top ? prev : next,
      );
    };

    const observer = new ResizeObserver(measure);
    observer.observe(content);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [steps, done, reduceMotion]);

  /* ============================================
     BUKA FITUR SATU PER SATU, BISA NAIK TURUN
     ============================================ */
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap || !pin || done) return;

    let stepTimer: ReturnType<typeof setTimeout> | null = null;

    const move = () => {
      stepTimer = null;
      const { top, bottom } = wrap.getBoundingClientRect();
      if (bottom <= 0 || top >= window.innerHeight) return;

      const passed = Math.floor((pin.top - top) / STEP);
      const target = Math.max(0, Math.min(steps - 1, passed));
      if (target === current.current) return;

      current.current += Math.sign(target - current.current);
      onStep(current.current);
      stepTimer = setTimeout(move, DELAY);
    };

    const check = () => {
      /* Lepas begitu navbar Testimonial aktif */
      const next = document.getElementById("testimonials");
      const content = contentRef.current;
      if (
        content &&
        next &&
        next.getBoundingClientRect().top <= window.innerHeight * 0.4
      ) {
        anchor.current = content.getBoundingClientRect().top;
        setDone(true);
        return;
      }
      if (!stepTimer) move();
    };

    window.addEventListener("scroll", check, { passive: true });
    return () => {
      if (stepTimer) clearTimeout(stepTimer);
      window.removeEventListener("scroll", check);
    };
  }, [pin, done, steps, onStep]);

  /* ============================================
     JAGA POSISI DAN LUNCURAN SCROLL
     ============================================ */
  useLayoutEffect(() => {
    if (!done || !contentRef.current) return;
    const delta =
      contentRef.current.getBoundingClientRect().top - anchor.current;
    if (!delta) return;

    if (!lenis) {
      window.scrollBy({ top: delta, behavior: "instant" });
      return;
    }

    /* Sisa luncuran sebelum dipindah */
    const rest = lenis.targetScroll - lenis.animatedScroll;
    const position = window.scrollY + delta;
    lenis.resize();
    lenis.scrollTo(position, { immediate: true, force: true });
    if (Math.abs(rest) > 1) {
      lenis.scrollTo(position + rest, { programmatic: false });
    }
  }, [done, lenis]);

  const pinned = pin && !done;

  return (
    <div ref={wrapRef} style={pinned ? { height: pin.height } : undefined}>
      <div
        ref={contentRef}
        className={pinned ? "sticky" : undefined}
        style={pinned ? { top: pin.top } : undefined}
      >
        {children}
      </div>
    </div>
  );
};

export default ScrollTour;
