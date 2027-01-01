/* ============================================
   src/components/ui/tab-pill.tsx
   TAB PILL GLIDE - RABIKU.COM
   ============================================ */

"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  inView,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";

/* ============================================
   KECEPATAN PILL (DETIK)
   ============================================ */
const ease: [number, number, number, number] = [0.65, 0, 0.35, 1];
const lead = { duration: 0.5, ease };
const trail = { duration: 0.6, delay: 0.2, ease };

/* ============================================
   INTRO: GESER DARI KIRI LALU WOBBLE
   ============================================ */
const smooth: [number, number, number, number] = [0.22, 1, 0.36, 1];
const slideTime = 0.9;
const wobble = {
  x: [1, 1.25, 0.86, 1.12, 0.95, 1],
  y: [1, 0.78, 1.16, 0.9, 1.04, 1],
};

/* ============================================
   PROPS INTERFACE
   ============================================ */
interface TabPillProps {
  activeKey: string;
  items: { value: string; label: string; count: number }[];
  /* Isi kalau pill perlu animasi masuk */
  introDelay?: number;
}

/* ============================================
   MAIN COMPONENT
   Lapisan biru berisi teks putih, dipotong
   seukuran pill. Parent harus "relative",
   tiap tab diberi data-tab="value"
   ============================================ */
export default function TabPill({
  activeKey,
  items,
  introDelay,
}: TabPillProps) {
  const layerRef = useRef<HTMLDivElement>(null);
  const lastTarget = useRef("");
  const activeKeyRef = useRef(activeKey);
  const isWaiting = useRef(introDelay !== undefined);
  const isReduced = useReducedMotion();
  const [boxes, setBoxes] = useState<Record<string, React.CSSProperties>>({});

  const top = useMotionValue(0);
  const right = useMotionValue(0);
  const bottom = useMotionValue(0);
  const left = useMotionValue(0);
  const scaleX = useMotionValue(1);
  const scaleY = useMotionValue(1);
  const originX = useMotionValue(0.5);
  const originY = useMotionValue(0.5);
  const clipPath = useMotionTemplate`inset(${top}px ${right}px ${bottom}px ${left}px round 999px)`;

  /* ============================================
     POSISI PILL
     ============================================ */
  useEffect(() => {
    const parent = layerRef.current?.parentElement;
    if (!parent) return;
    activeKeyRef.current = activeKey;

    const measure = (glide: boolean) => {
      const tabs = [...parent.querySelectorAll<HTMLElement>("[data-tab]")];
      const active = tabs.find((tab) => tab.dataset.tab === activeKey);
      if (!active || !active.offsetWidth) return;

      // Posisi salinan teks putih
      setBoxes(
        Object.fromEntries(
          tabs.map((tab) => [
            tab.dataset.tab,
            {
              left: tab.offsetLeft,
              top: tab.offsetTop,
              width: tab.offsetWidth,
              height: tab.offsetHeight,
            },
          ]),
        ),
      );

      const next = {
        top: active.offsetTop,
        left: active.offsetLeft,
        right: parent.clientWidth - active.offsetLeft - active.offsetWidth,
        bottom: parent.clientHeight - active.offsetTop - active.offsetHeight,
      };

      // Parkir di luar kiri sebelum intro
      if (isWaiting.current) {
        const distance = active.offsetLeft + active.offsetWidth;
        top.set(next.top);
        bottom.set(next.bottom);
        left.set(next.left - distance);
        right.set(next.right + distance);
        return;
      }

      const target = Object.values(next).join();
      if (target === lastTarget.current) return;

      const isFirst = !lastTarget.current;
      lastTarget.current = target;

      if (!glide || isFirst) {
        top.set(next.top);
        right.set(next.right);
        bottom.set(next.bottom);
        left.set(next.left);
        return;
      }

      const toRight = next.left > left.get();
      animate(left, next.left, toRight ? trail : lead);
      animate(right, next.right, toRight ? lead : trail);
      animate(top, next.top, lead);
      animate(bottom, next.bottom, lead);
    };

    measure(true);
    const observer = new ResizeObserver(() => measure(false));
    observer.observe(parent);
    return () => observer.disconnect();
  }, [activeKey, top, right, bottom, left]);

  /* ============================================
     ANIMASI MASUK
     ============================================ */
  useEffect(() => {
    const parent = layerRef.current?.parentElement;
    if (!parent || introDelay === undefined || !isWaiting.current) return;

    const controls: ReturnType<typeof animate>[] = [];

    const stop = inView(parent, () => {
      const active = [
        ...parent.querySelectorAll<HTMLElement>("[data-tab]"),
      ].find((tab) => tab.dataset.tab === activeKeyRef.current);
      if (!active || !active.offsetWidth) return;

      const next = {
        top: active.offsetTop,
        left: active.offsetLeft,
        right: parent.clientWidth - active.offsetLeft - active.offsetWidth,
        bottom: parent.clientHeight - active.offsetTop - active.offsetHeight,
      };
      isWaiting.current = false;
      lastTarget.current = Object.values(next).join();

      if (isReduced) {
        left.set(next.left);
        right.set(next.right);
        return;
      }

      // Titik tengah pill untuk wobble
      originX.set((next.left + active.offsetWidth / 2) / parent.clientWidth);
      originY.set((next.top + active.offsetHeight / 2) / parent.clientHeight);

      const slide = { delay: introDelay, duration: slideTime, ease: smooth };
      const jelly = {
        delay: introDelay + slideTime * 0.6,
        duration: 0.9,
        ease: "easeInOut" as const,
      };

      controls.push(
        animate(left, next.left, slide),
        animate(right, next.right, slide),
        animate(scaleX, wobble.x, jelly),
        animate(scaleY, wobble.y, jelly),
      );
    });

    return () => {
      stop();
      controls.forEach((control) => control.stop());
    };
  }, [introDelay, isReduced, left, right, scaleX, scaleY, originX, originY]);

  return (
    <motion.div
      ref={layerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 rounded-4xl bg-rabiku-blue text-white"
      style={{
        clipPath,
        scaleX,
        scaleY,
        originX,
        originY,
        visibility: boxes[activeKey] ? "visible" : "hidden",
      }}
    >
      {items.map(({ value, label, count }) => (
        <span
          key={value}
          className="absolute whitespace-nowrap px-5 py-2.5 text-center text-sm font-medium"
          style={boxes[value]}
        >
          {label}
          <span className="ml-1.5 rounded-full bg-white/20 px-2 py-0.5 text-xs">
            {count}
          </span>
        </span>
      ))}
    </motion.div>
  );
}
