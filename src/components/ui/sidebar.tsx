/* ============================================
   src/components/ui/sidebar.tsx
   SIDEBAR - RABIKU.COM
   ============================================ */

"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  House,
  CircleUserRound,
  Palette,
  Music,
  Settings,
  LogOut,
} from "lucide-react";
import JellyWobble from "@/components/ui/jelly-wobble";

/* ============================================
   MENU CONFIG
   ============================================ */
const adminMenus = [
  { href: "/super-admin", label: "Dashboard", icon: House },
  { href: "/super-admin/customers", label: "Customer", icon: CircleUserRound },
  { href: "/super-admin/themes", label: "Tema", icon: Palette },
  { href: "/super-admin/songs", label: "Lagu", icon: Music },
  { href: "/super-admin/settings", label: "Pengaturan", icon: Settings },
];

const userMenus = [
  { href: "/dashboard", label: "Dashboard", icon: House },
  { href: "/dashboard/edit", label: "Edit Undangan", icon: Palette },
  { href: "/dashboard/guests", label: "Daftar Tamu", icon: CircleUserRound },
  { href: "/dashboard/settings", label: "Pengaturan", icon: Settings },
];

/* ============================================
   LEKUKAN
   Ukuran radius lekukan atas & bawah (px), ikut Figma.
   Kalau mau simetris, samain aja dua angkanya.
   ============================================ */
const CURVE_TOP = 24;
const CURVE_BOTTOM = 24;

/* Kotak kecil putih dengan "gigitan" seperempat lingkaran transparan */
function Curve({ position }: { position: "top" | "bottom" }) {
  const isTop = position === "top";
  const r = isTop ? CURVE_TOP : CURVE_BOTTOM;

  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute right-0 ${
        isTop ? "bottom-full" : "top-full"
      }`}
      style={{
        width: r,
        height: r,
        background: `radial-gradient(circle at ${
          isTop ? "0 0" : "0 100%"
        }, transparent ${r - 0.5}px, #fff ${r}px)`,
      }}
    />
  );
}

/* ============================================
   SIDEBAR COMPONENT
   ============================================ */
interface SidebarProps {
  role?: "SUPER_ADMIN" | "USER";
}

export default function Sidebar({ role = "SUPER_ADMIN" }: SidebarProps) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const menus = role === "SUPER_ADMIN" ? adminMenus : userMenus;

  return (
    <aside
      className={`sticky top-0 z-20 flex h-screen shrink-0 flex-col bg-white transition-[width] duration-300 ${
        collapsed ? "w-27.5" : "w-65"
      }`}
    >
      {/* Logo = tombol buka/tutup sidebar */}
      <div
        className={`flex shrink-0 items-center ${
          collapsed ? "justify-center pl-4.5" : "pl-10"
        }`}
        style={{ height: 100 }}
      >
        <button
          type="button"
          onClick={() => setCollapsed(!collapsed)}
          className="cursor-pointer rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-rabiku-pink"
          aria-label={collapsed ? "Buka sidebar" : "Tutup sidebar"}
          aria-expanded={!collapsed}
          title={collapsed ? "Buka sidebar" : "Tutup sidebar"}
        >
          <JellyWobble>
            <Image
              src={
                collapsed
                  ? "/logo/logo-rabiku-color.png"
                  : "/logo/logo-rabiku-text-color.png"
              }
              alt="Rabiku.com"
              width={collapsed ? 60 : 180}
              height={60}
              className={
                collapsed
                  ? "h-auto w-10 object-contain"
                  : "h-auto w-32 object-contain"
              }
              priority
            />
          </JellyWobble>
        </button>
      </div>

      {/* Badan biru: cuma pojok kanan atas yang bulat, nempel sampai bawah */}
      <nav className="flex flex-1 flex-col overflow-y-auto overflow-x-hidden rounded-tr-[60px] bg-rabiku-blue pb-6 pt-[clamp(72px,16vh,346px)]">
        <ul className="space-y-1.5">
          {menus.map(({ href, label, icon: Icon }, index) => {
            /* Menu pertama (Dashboard) harus sama persis, sisanya termasuk sub-halaman */
            const active =
              pathname === href ||
              (index > 0 && pathname.startsWith(`${href}/`));

            return (
              <li key={href}>
                <Link
                  href={href}
                  title={collapsed ? label : undefined}
                  aria-label={label}
                  aria-current={active ? "page" : undefined}
                  className={`relative ml-4.5 flex h-14 items-center gap-4 rounded-l-full pl-5 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-rabiku-pink ${
                    active
                      ? "bg-white font-bold text-rabiku-blue"
                      : "font-medium text-white/80 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {active && <Curve position="top" />}
                  <Icon size={24} strokeWidth={1.5} className="shrink-0" />
                  {!collapsed && (
                    <span className="whitespace-nowrap text-base">{label}</span>
                  )}
                  {active && <Curve position="bottom" />}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Tombol keluar */}
        {role === "SUPER_ADMIN" && (
          <button
            type="button"
            onClick={() => signOut({ callbackUrl: "/login" })}
            aria-label="Keluar"
            title={collapsed ? "Keluar" : undefined}
            className="ml-4.5 mt-auto flex h-14 shrink-0 cursor-pointer items-center gap-4 rounded-l-full pl-5 font-medium text-white/80 outline-none hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-rabiku-pink"
          >
            <LogOut size={24} strokeWidth={1.5} className="shrink-0" />
            {!collapsed && <span className="text-base">Keluar</span>}
          </button>
        )}
      </nav>
    </aside>
  );
}