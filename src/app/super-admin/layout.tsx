/* ============================================
   src/app/super-admin/layout.tsx
   LAYOUT SUPER ADMIN - RABIKU.COM
   ============================================ */

import { ReactNode } from "react";
import Sidebar from "@/components/ui/sidebar";
import Topbar from "@/components/ui/topbar";

/* ============================================
   LAYOUT COMPONENT
   ============================================ */
export default function SuperAdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen flex bg-white">
      {/* Sidebar */}
      <Sidebar role="SUPER_ADMIN" />

      {/* Main Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <Topbar />

        {/* Page Content */}
        <main className="flex-1 px-6 pt-8 pb-12 lg:px-14">{children}</main>
      </div>
    </div>
  );
}
