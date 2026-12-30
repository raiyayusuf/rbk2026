/* ============================================
   src/components/landing/themes.tsx
   THEMES SECTION LANDING PAGE - RABIKU.COM
   ============================================ */

"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { themes, temaFilters, warnaOptions } from "@/constants/themes";
import ThemeCard from "@/components/ui/theme-card";
import Dropdown from "@/components/ui/dropdown";
import FilterMobile from "@/components/ui/filter-mobile";

/* ============================================
   ANIMATION VARIANTS
   ============================================ */
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

/* Kecepatan dorong navbar, makin kecil makin pelan */
const pushSpeed = 0.4;

/* ============================================
   THEMES SECTION
   ============================================ */
export default function Themes() {
  const [activeTema, setActiveTema] = useState("all");
  const [activeWarna, setActiveWarna] = useState("all");
  const desktopBarRef = useRef<HTMLDivElement>(null);
  const mobileBarRef = useRef<HTMLDivElement>(null);

  /* ============================================
     FILTER MENDORONG NAVBAR UTAMA
     ============================================ */
  useEffect(() => {
    const root = document.documentElement;
    let lastY = window.scrollY;
    let push = 0;

    const onScroll = () => {
      const delta = window.scrollY - lastY;
      lastY = window.scrollY;

      // Pilih filter yang tampil
      const bar = [desktopBarRef.current, mobileBarRef.current].find(
        (el) => el && el.offsetHeight > 0,
      );
      const nav = document.querySelector("nav");
      if (!bar || !nav) return;

      const stickyTop = parseFloat(getComputedStyle(bar).top);
      const isStuck = Math.abs(bar.getBoundingClientRect().top - stickyTop) < 2;

      push = isStuck
        ? Math.min(Math.max(push + delta * pushSpeed, 0), nav.offsetHeight)
        : 0;

      root.style.setProperty("--nav-push-time", isStuck ? "0s" : "0.6s");
      root.style.setProperty("--nav-push", `${push}px`);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      root.style.removeProperty("--nav-push");
      root.style.removeProperty("--nav-push-time");
    };
  }, []);

  const filteredThemes = themes.filter((theme) => {
    const matchTema = activeTema === "all" || theme.tema === activeTema;
    const matchWarna = activeWarna === "all" || theme.warna === activeWarna;
    return matchTema && matchWarna;
  });

  const getTemaCount = (temaValue: string) => {
    if (temaValue === "all") return themes.length;
    return themes.filter((t) => t.tema === temaValue).length;
  };

  /* ============================================
     HANDLER BUKA HALAMAN UNDANGAN
     ============================================ */
  const handleView = (theme: (typeof themes)[0]) => {
    if (!theme.slug) {
      alert(`Tema "${theme.title}" belum tersedia. Coming soon! 🚀`);
      return;
    }
    window.open(`/${theme.slug}`, "_blank");
  };

  return (
    <section className="section-padding bg-white" id="themes">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center max-w-2xl mx-auto mb-6 md:mb-10"
        >
          <h2 className="text-2xl md:text-4xl lg:text-4xl font-bold text-gray-900 leading-tight">
            Temukan Desain yang Menceritakan{" "}
            <span className="text-rabiku-blue">Kisah</span>{" "}
            <span className="text-rabiku-pink">Cintamu</span>
          </h2>
          <p className="mt-4 text-md text-gray-500 max-w-2xl mx-auto">
            Setiap pasangan punya cerita unik. Pilih tema yang paling mewakili
            perjalanan cinta kalian.
          </p>
        </motion.div>

        {/* Filter Desktop */}
        <div
          ref={desktopBarRef}
          className="hidden md:block sticky top-[calc(5.5rem-var(--nav-push,0px))] transition-[top] duration-(--nav-push-time) z-30 -mx-4 px-4"
        >
          <div className="relative flex flex-wrap items-center justify-center gap-3 p-4">
            {/* Lapisan glass */}
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 rounded-2xl border border-white/60 bg-white/55 shadow-[0_8px_32px_rgba(0,0,0,0.12)] ring-1 ring-gray-900/5 backdrop-blur-xl"
            />

            {temaFilters.map((filter) => {
              const isActive = activeTema === filter.value;
              return (
                <motion.button
                  key={filter.value}
                  onClick={() => setActiveTema(filter.value)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`
                    px-5 py-2.5 text-sm font-medium rounded-xl transition-all duration-300
                    ${
                      isActive
                        ? "bg-white/80 text-rabiku-blue shadow-md ring-2 ring-rabiku-blue/20"
                        : "text-gray-600 hover:text-gray-800 hover:bg-white/60"
                    }
                  `}
                >
                  {filter.label}
                  <span
                    className={`
                      ml-1.5 px-2 py-0.5 text-xs rounded-full transition-all duration-300
                      ${
                        isActive
                          ? "bg-rabiku-blue/10 text-rabiku-blue"
                          : "bg-gray-900/5 text-gray-500"
                      }
                    `}
                  >
                    {getTemaCount(filter.value)}
                  </span>
                </motion.button>
              );
            })}

            <Dropdown
              label="Semua Warna"
              options={warnaOptions}
              value={activeWarna}
              onChange={setActiveWarna}
              glass
            />
          </div>
        </div>

        <div className="hidden md:block h-4" />

        {/* Filter Mobile */}
        <div
          ref={mobileBarRef}
          className="md:hidden sticky top-[calc(4rem-var(--nav-push,0px))] transition-[top] duration-(--nav-push-time) z-30 pt-2 pb-3 -mx-4 px-4"
        >
          <FilterMobile
            temaOptions={temaFilters}
            warnaOptions={warnaOptions}
            activeTema={activeTema}
            activeWarna={activeWarna}
            onTemaChange={setActiveTema}
            onWarnaChange={setActiveWarna}
            onApply={() => {}}
            onCancel={() => {}}
            getTemaCount={getTemaCount}
          />
        </div>

        {/* Grid */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${activeTema}-${activeWarna}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
          >
            {filteredThemes.map((theme, index) => (
              <motion.div
                key={theme.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(index, 7) * 0.04, duration: 0.3 }}
              >
                <ThemeCard
                  title={theme.title}
                  price={theme.price}
                  image={theme.image}
                  tema={theme.tema}
                  warna={theme.warna}
                  onView={() => handleView(theme)}
                  onOrder={() => console.log(`Order ${theme.title}`)}
                  onShare={() => console.log(`Share ${theme.title}`)}
                />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Empty State */}
        {filteredThemes.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">Tidak ada tema untuk filter ini.</p>
          </div>
        )}
      </div>
    </section>
  );
}
