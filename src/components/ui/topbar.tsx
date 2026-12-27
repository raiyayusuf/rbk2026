/* ============================================
   src/components/ui/topbar.tsx
   TOPBAR SUPER ADMIN - RABIKU.COM
   ============================================ */

"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { CircleUserRound } from "lucide-react";

/* ============================================
   HELPER FUNCTIONS
   ============================================ */
const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour >= 4 && hour < 12) return "Good Morning!";
  if (hour >= 12 && hour < 18) return "Good Afternoon!";
  return "Good Evening!";
};

/* ============================================
   MAIN COMPONENT
   ============================================ */
export default function Topbar() {
  const { data: session } = useSession();
  const [greeting, setGreeting] = useState("");

  /* Sapaan diperbarui tiap menit */
  useEffect(() => {
    const update = () => setGreeting(getGreeting());
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="sticky top-0 z-10 ml-8 flex h-22 shrink-0 items-center justify-between gap-4 rounded-bl-[48px] bg-rabiku-blue pl-6 pr-14 text-white">
      {/* Sapaan */}
      <div className="min-w-0">
        <p className="min-h-8 truncate text-2xl font-bold">{greeting}</p>
        <p className="truncate text-sm text-white/90">Selamat Datang Admin</p>
      </div>

      {/* Profil */}
      <div className="flex shrink-0 items-center gap-3">
        <CircleUserRound size={36} strokeWidth={1.5} />
        <span className="text-sm font-semibold">
          {session?.user?.name || "Super Admin"}
        </span>
      </div>
    </header>
  );
}
