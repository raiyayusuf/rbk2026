/* ============================================
   src/components/ui/topbar.tsx
   TOPBAR SUPER ADMIN - RABIKU.COM
   ============================================ */

"use client";

import { useSession } from "next-auth/react";
import { Bell, CircleUserRound, Search } from "lucide-react";

/* ============================================
   MAIN COMPONENT
   ============================================ */
export default function Topbar() {
  const { data: session } = useSession();

  return (
    <header className="sticky top-0 z-10 ml-2 flex h-22 shrink-0 items-center justify-between gap-4 rounded-bl-[48px] bg-rabiku-blue pl-4 pr-6 text-white lg:ml-4 lg:pl-10 lg:pr-14">
      {/* Search bar glass */}
      <label className="flex h-11 w-full max-w-lg cursor-text items-center gap-3 rounded-full border border-white/30 bg-white/15 px-4 backdrop-blur-md transition-all duration-300 hover:border-white/60 hover:bg-white/20 hover:shadow-lg hover:shadow-black/15 focus-within:border-white/80 focus-within:bg-white/25">
        <Search size={20} className="shrink-0" />
        <input
          type="search"
          placeholder="Search"
          aria-label="Search"
          className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-white/70"
        />
      </label>

      <div className="flex shrink-0 items-center gap-6">
        {/* Notifikasi */}
        <button
          type="button"
          aria-label="Notifikasi"
          className="cursor-pointer rounded-full p-2 hover:bg-white/15"
        >
          <Bell size={22} strokeWidth={1.5} />
        </button>

        {/* Profil */}
        <div className="flex items-center gap-3">
          <CircleUserRound size={36} strokeWidth={1.5} />
          <span className="text-sm font-semibold">
            {session?.user?.name || "Super Admin"}
          </span>
        </div>
      </div>
    </header>
  );
}
