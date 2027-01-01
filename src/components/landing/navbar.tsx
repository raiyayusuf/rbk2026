/* ============================================
   src/components/landing/navbar.tsx
   NAVBAR LANDING PAGE - RABIKU.COM
   ============================================ */

"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, MotionConfig } from "framer-motion";
import {
  ArrowLeft,
  LogIn,
  Palette,
  SquareText,
  MessageCircleHeart,
  CircleQuestionMark,
} from "lucide-react";

/* ============================================
   NAVIGATION LINKS
   ============================================ */
const navLinks = [
  { href: "#themes", label: "Tema", icon: Palette },
  { href: "#benefits", label: "Tentang", icon: SquareText },
  { href: "#testimonials", label: "Testimonial", icon: MessageCircleHeart },
  { href: "#faq", label: "FAQ", icon: CircleQuestionMark },
];

/* ============================================
   GLASS BOTTOM NAVBAR
   bg-white/xx = ketebalan warna, backdrop-blur-xx = tingkat blur
   ============================================ */
const glass = {
  normal: "border-white/60 bg-white/55",
  onFooter: "border-white/30 bg-white/10",
};

/* ============================================
   ANIMATION INTRO
   ============================================ */
const smooth: [number, number, number, number] = [0.22, 1, 0.36, 1];

const slideIn = (from: { x?: number; y?: number }, delay: number) => ({
  initial: { opacity: 0, ...from },
  animate: { opacity: 1, x: 0, y: 0 },
  transition: { delay, duration: 1.4, ease: smooth },
});

/* ============================================
   NAV BUTTON COMPONENT
   ============================================ */
const jelly = {
  scaleX: [1, 1.16, 0.92, 1.06, 0.98, 1],
  scaleY: [1, 0.86, 1.1, 0.95, 1.02, 1],
};

const NavButton = ({ children }: { children: React.ReactNode }) => (
  <motion.button
    whileHover={jelly}
    transition={{ duration: 0.6, ease: "easeInOut" }}
    className="inline-flex min-h-12 min-w-30 cursor-pointer items-center justify-center gap-2 rounded-full bg-rabiku-pink px-7 py-3 text-sm font-semibold text-white shadow-md transition-[box-shadow,background-color] duration-200 hover:shadow-lg hover:shadow-rabiku-pink/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-rabiku-pink/50 active:bg-rabiku-pink-dark"
  >
    {children}
  </motion.button>
);

/* ============================================
   BACK LINK COMPONENT
   Wobble seolah terdorong ke kiri
   ============================================ */
const pushWobble = {
  hover: {
    x: [0, -6, 2, -2, 0],
    scaleX: [1, 1.12, 0.95, 1.03, 1],
    scaleY: [1, 0.9, 1.05, 0.98, 1],
    transition: { duration: 0.7, delay: 0.1, ease: "easeInOut" as const },
  },
};

const BackLink = () => (
  <motion.span
    whileHover="hover"
    className="absolute inset-y-0 right-full flex items-center pr-2"
  >
    <motion.span variants={pushWobble} className="flex origin-right">
      <Link
        href="/#testimonials"
        aria-label="Kembali"
        className="group flex h-9 min-w-9 items-center justify-center rounded-full bg-rabiku-blue px-2 text-sm font-semibold text-white shadow-md md:h-12 md:min-w-12 md:px-3.5"
      >
        <ArrowLeft size={20} className="shrink-0" />

        {/* Teks masuk dari kanan */}
        <span className="hidden max-w-0 overflow-hidden whitespace-nowrap opacity-0 transition-all duration-300 group-hover:max-w-24 group-hover:opacity-100 group-focus-visible:max-w-24 group-focus-visible:opacity-100 md:block">
          <span className="block translate-x-full px-1.5 transition-transform duration-300 group-hover:translate-x-0 group-focus-visible:translate-x-0">
            Kembali
          </span>
        </span>
      </Link>
    </motion.span>
  </motion.span>
);

/* ============================================
   NAVBAR COMPONENT
   ============================================ */
export default function Navbar() {
  const [activeLink, setActiveLink] = useState("");
  const [onFooter, setOnFooter] = useState(false);
  const bottomNavRef = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const currentLink =
    pathname === "/testimonial" ? "#testimonials" : activeLink;
  const toHref = (href: string) => (isHome ? href : `/${href}`);

  /* ============================================
     DETEKSI NAVBAR BAWAH MENYENTUH FOOTER
     ============================================ */
  useEffect(() => {
    const checkFooter = () => {
      const footer = document.querySelector("main > footer");
      const nav = bottomNavRef.current;
      if (!footer || !nav) return;

      const { top, height } = nav.getBoundingClientRect();
      setOnFooter(footer.getBoundingClientRect().top <= top + height / 2);
    };

    checkFooter();
    window.addEventListener("scroll", checkFooter, { passive: true });
    window.addEventListener("resize", checkFooter);
    return () => {
      window.removeEventListener("scroll", checkFooter);
      window.removeEventListener("resize", checkFooter);
    };
  }, []);

  /* ============================================
     SCROLL SPY - DETECT ACTIVE SECTION
     ============================================ */
  useEffect(() => {
    const checkSection = () => {
      const sections = navLinks
        .map(({ href }) => document.querySelector(href))
        .filter((el): el is Element => el !== null);
      if (sections.length === 0) return;

      const line = window.innerHeight * 0.4;
      const isMobile = window.innerWidth < 768;
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;

      const current = atBottom
        ? sections[sections.length - 1]
        : sections.findLast((el) => {
            const limit = isMobile && el === sections[0] ? 96 : line;
            return el.getBoundingClientRect().top <= limit;
          });

      setActiveLink(current ? `#${current.id}` : "");
    };

    const initialCheck = setTimeout(checkSection, 200);
    window.addEventListener("scroll", checkSection, { passive: true });
    window.addEventListener("resize", checkSection);
    return () => {
      clearTimeout(initialCheck);
      window.removeEventListener("scroll", checkSection);
      window.removeEventListener("resize", checkSection);
    };
  }, []);

  /* ============================================
     KLIK LOGO KEMBALI KE ATAS
     ============================================ */
  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (window.location.pathname !== "/") return;
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;

    e.preventDefault();
    window.history.replaceState(null, "", "/");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <MotionConfig reducedMotion="user">
      {/* Navbar atas: glass */}
      <motion.nav
        initial={{ y: "-100%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 1.2, ease: smooth }}
        className="fixed top-0 left-0 right-0 z-50 border-b border-white/40 bg-white/60 shadow-sm backdrop-blur-xl -translate-y-(--nav-push) transition-[translate] duration-(--nav-push-time)"
      >
        <div className="container-custom">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <motion.div {...slideIn({ x: -80 }, 0.8)} className="shrink-0">
              <Link
                href="/"
                onClick={scrollToTop}
                className="flex items-center"
              >
                <motion.div whileHover={jelly} transition={{ duration: 0.6 }}>
                  <Image
                    src="/logo/logo-rabiku-text-color.png"
                    alt="Rabiku.com"
                    width={160}
                    height={45}
                    className="h-9 w-auto object-contain"
                    priority
                    loading="eager"
                  />
                </motion.div>
              </Link>
            </motion.div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center justify-center gap-10 flex-1">
              {navLinks.map(({ href, label }, i) => {
                const isActive = currentLink === href;
                return (
                  <motion.div
                    key={href}
                    {...slideIn({ y: -40 }, 1.2 + i * 0.3)}
                  >
                    <Link
                      href={toHref(href)}
                      className={`relative text-base font-medium transition-all duration-200 ${
                        isActive
                          ? "text-rabiku-blue"
                          : "text-gray-400 hover:text-rabiku-blue"
                      }`}
                    >
                      {label}
                      {isActive && (
                        <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-rabiku-blue rounded-full" />
                      )}
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            {/* Desktop Login */}
            <motion.div
              {...slideIn({ x: 80 }, 2.4)}
              className="relative hidden md:flex items-center shrink-0"
            >
              {!isHome && <BackLink />}
              <Link href="/login">
                <NavButton>
                  <span>Masuk</span>
                  <LogIn size={18} className="shrink-0" />
                </NavButton>
              </Link>
            </motion.div>

            {/* Mobile Login */}
            <motion.div
              {...slideIn({ x: 80 }, 1.2)}
              className="relative flex items-center md:hidden"
            >
              {!isHome && <BackLink />}
              <Link
                href="/login"
                className="flex items-center gap-2 rounded-full bg-rabiku-pink px-5 py-2 text-sm font-semibold text-white shadow-md active:bg-rabiku-pink-dark"
              >
                <span>Masuk</span>
                <LogIn size={18} />
              </Link>
            </motion.div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Bottom Navbar: glass */}
      <nav
        ref={bottomNavRef}
        aria-label="Menu utama"
        className={`fixed inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 mx-auto max-w-md rounded-full border px-2 py-2 shadow-[0_8px_32px_rgba(0,0,0,0.14)] backdrop-blur-xl transition-colors duration-300 md:hidden ${onFooter ? glass.onFooter : glass.normal}`}
      >
        <ul className="grid grid-cols-4">
          {navLinks.map(({ href, label, icon: Icon }) => {
            const isActive = currentLink === href;
            return (
              <li key={href}>
                <Link
                  href={toHref(href)}
                  aria-current={isActive ? "true" : undefined}
                  className={`flex flex-col items-center gap-1 rounded-full py-1 text-[11px] font-medium transition-all duration-200 active:scale-95 ${
                    onFooter
                      ? isActive
                        ? "bg-white/20 text-white"
                        : "text-white/80"
                      : isActive
                        ? "text-rabiku-blue"
                        : "text-gray-400"
                  }`}
                >
                  <Icon size={22} strokeWidth={isActive ? 2.25 : 1.75} />
                  <span>{label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </MotionConfig>
  );
}
