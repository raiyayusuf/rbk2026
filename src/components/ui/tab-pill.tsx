/* ============================================
   src/components/ui/tab-pill.tsx
   TAB PILL GLIDE - RABIKU.COM
   ============================================ */

"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
} from "framer-motion";

/* ============================================
   KECEPATAN PILL (DETIK)
   ============================================ */
const ease: [number, number, number, number] = [0.65, 0, 0.35, 1];
const lead = { duration: 0.5, ease };
const trail = { duration: 0.6, delay: 0.2, ease };

/* ============================================
   PROPS INTERFACE
   ============================================ */
interface TabPillProps {
  activeKey: string;
  items: { value: string; label: string; count: number }[];
}

/* ============================================
   MAIN COMPONENT
   Lapisan biru berisi teks putih, dipotong
   seukuran pill. Parent harus "relative",
   tiap tab diberi data-tab="value"
   ============================================ */
export default function TabPill({ activeKey, items }: TabPillProps) {
  const layerRef = useRef<HTMLDivElement>(null);
  const lastTarget = useRef("");
  const [boxes, setBoxes] = useState<Record<string, React.CSSProperties>>({});

  const top = useMotionValue(0);
  const right = useMotionValue(0);
  const bottom = useMotionValue(0);
  const left = useMotionValue(0);
  const clipPath = useMotionTemplate`inset(${top}px ${right}px ${bottom}px ${left}px round 999px)`;

  useEffect(() => {
    const parent = layerRef.current?.parentElement;
    if (!parent) return;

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

  return (
    <motion.div
      ref={layerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 bg-rabiku-blue text-white"
      style={{ clipPath, visibility: boxes[activeKey] ? "visible" : "hidden" }}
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
