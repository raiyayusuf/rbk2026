/* ============================================
   src/app/super-admin/layout.tsx
   LAYOUT SUPER ADMIN - RABIKU.COM
   ============================================ */

"use client";

import { ReactNode } from "react";
import { useSession, signOut } from "next-auth/react";
import { CircleUserRound, LogOut } from "lucide-react";
import Sidebar from "@/components/ui/sidebar";

/* ============================================
   LAYOUT COMPONENT
   ============================================ */
export default function SuperAdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  const { data: session } = useSession();

  return (
    <div className="min-h-screen flex bg-white">
      {/* Sidebar */}
      <Sidebar role="SUPER_ADMIN" />

      {/* Main Area */}
      <div className="flex-1 flex flex-col min-w-0 bg-white">
        {/* Topbar */}
        <header className="h-20 flex items-center justify-end px-8 shrink-0">
          <div className="flex items-center gap-3">
            <CircleUserRound className="text-rabiku-blue" size={28} />
            <span className="text-sm font-semibold text-rabiku-blue">
              {session?.user?.name || "Super Admin"}
            </span>
            <button
              onClick={() => signOut({ callbackUrl: "/login" })}
              className="ml-2 flex items-center gap-1.5 px-3 py-1.5 text-sm text-red-600 hover:bg-red-50 rounded-xl transition-colors"
            >
              <LogOut size={16} />
              <span>Keluar</span>
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto px-8 pb-12 bg-white">
          {children}
        </main>
      </div>
    </div>
  );
}
