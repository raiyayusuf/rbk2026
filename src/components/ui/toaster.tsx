/* ============================================
   src/components/ui/toaster.tsx
   GLOBAL TOAST NOTIFICATION - RABIKU.COM
   ============================================ */

"use client";

import { Toaster } from "sonner";

export default function AppToaster() {
  return (
    <Toaster
      position="bottom-right"
      duration={5000}
      richColors
      toastOptions={{
        style: { borderRadius: 12, padding: 16, fontFamily: "inherit" },
      }}
    />
  );
}
