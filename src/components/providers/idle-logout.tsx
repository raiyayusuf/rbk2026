/* ============================================
   src/components/providers/idle-logout.tsx
   LOGOUT OTOMATIS SAAT TIDAK AKTIF
   ============================================ */

"use client";

import { useEffect } from "react";
import { getSession, signOut, useSession } from "next-auth/react";
import { SESSION_IDLE_SECONDS } from "@/constants/session";

/* ============================================
   IDLE CONFIG
   ============================================ */
const STORAGE_KEY = "rabiku:last-activity";
const IDLE_MS = SESSION_IDLE_SECONDS * 1000;
const REFRESH_MS = 60_000;
const CHECK_MS = 15_000;
const EVENTS = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart"];
const PROTECTED = ["/dashboard", "/super-admin"];

/* ============================================
   MAIN COMPONENT
   ============================================ */
export default function IdleLogout() {
  const { status } = useSession();

  useEffect(() => {
    if (status !== "authenticated") return;

    let lastLocal = Date.now();
    let lastRefresh = Date.now();
    let leaving = false;

    /* Disimpan agar antar tab sinkron */
    const save = (time: number) => {
      lastLocal = time;
      try {
        localStorage.setItem(STORAGE_KEY, String(time));
      } catch {}
    };

    const read = () => {
      try {
        return Math.max(
          lastLocal,
          Number(localStorage.getItem(STORAGE_KEY)) || 0,
        );
      } catch {
        return lastLocal;
      }
    };

    const expired = () => {
      if (leaving) return true;
      if (Date.now() - read() < IDLE_MS) return false;

      leaving = true;
      const { pathname } = window.location;
      const isProtected = PROTECTED.some((path) => pathname.startsWith(path));
      signOut({ callbackUrl: isProtected ? "/login" : pathname });
      return true;
    };

    const onActivity = () => {
      const now = Date.now();
      if (now - lastLocal < 1000 || expired()) return;
      save(now);

      /* Perpanjang sesi di server */
      if (now - lastRefresh >= REFRESH_MS) {
        lastRefresh = now;
        getSession();
      }
    };

    save(Date.now());
    const timer = setInterval(expired, CHECK_MS);
    EVENTS.forEach((name) =>
      window.addEventListener(name, onActivity, { passive: true }),
    );

    return () => {
      clearInterval(timer);
      EVENTS.forEach((name) => window.removeEventListener(name, onActivity));
    };
  }, [status]);

  return null;
}
