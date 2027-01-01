/* ============================================
   src/components/providers/session-provider.tsx
   SESSION PROVIDER - RABIKU.COM
   ============================================ */

"use client";

import { SessionProvider as NextAuthSessionProvider } from "next-auth/react";
import IdleLogout from "@/components/providers/idle-logout";

export function SessionProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextAuthSessionProvider refetchOnWindowFocus={false}>
      {/* Pemantau aktivitas */}
      <IdleLogout />
      {children}
    </NextAuthSessionProvider>
  );
}
