/* ============================================
   src/components/ui/greeting.tsx
   SAPAAN & TANGGAL DASHBOARD - RABIKU.COM
   ============================================ */

"use client";

import { useEffect, useState } from "react";

/* ============================================
   HELPER FUNCTIONS
   ============================================ */
const getGreeting = (hour: number) => {
  if (hour >= 4 && hour < 12) return "Good Morning!";
  if (hour >= 12 && hour < 18) return "Good Afternoon!";
  return "Good Evening!";
};

/* ============================================
   MAIN COMPONENT
   ============================================ */
export default function Greeting() {
  const [now, setNow] = useState(() => new Date());

  /* Waktu diperbarui tiap menit */
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      {/* Sapaan */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          {getGreeting(now.getHours())}
        </h1>
        <p className="mt-1 text-sm text-gray-700">
          Selamat Datang Admin Rabiku
        </p>
      </div>

      {/* Tanggal hari ini */}
      <p className="text-sm font-bold text-gray-900">
        {now.toLocaleDateString("id-ID", {
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric",
        })}
      </p>
    </div>
  );
}
