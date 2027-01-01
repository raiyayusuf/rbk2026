/* ============================================
   src/components/landing/themes.tsx
   THEMES SECTION LANDING PAGE - RABIKU.COM
   ============================================ */

"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import { useLenis } from "lenis/react";
import { themes, temaFilters, warnaOptions } from "@/constants/themes";
import ThemeCard from "@/components/ui/theme-card";
import Dropdown from "@/components/ui/dropdown";
import FilterMobile from "@/components/ui/filter-mobile";
import TabPill from "@/components/ui/tab-pill";
import MountainWord from "@/components/ui/mountain-word";

/* ============================================
   ANIMATION VARIANTS
   ============================================ */
const smooth: [number, number, number, number] = [0.22, 1, 0.36, 1];

/* Judul: slide per kata (sama seperti Hero) */
const titleWords = "Temukan Desain yang Menceritakan Kisah".split(" ");

const wordIn = {
  hidden: { opacity: 0, x: -40 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.4 + i * 0.25, duration: 0.9, ease: smooth },
  }),
};

const paragraphUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { delay: 2.4, duration: 1, ease: smooth },
  },
};

/* Bar filter: bg naik, menu turun satu-satu (detik) */
const itemStart = 1.2;
const itemStep = 0.3;
const pillDelay = itemStart + temaFilters.length * itemStep + 0.2;

const barUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 1.2, ease: smooth } },
};

const itemDown = {
  hidden: { opacity: 0, y: -40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: itemStart + i * itemStep,
      duration: 1.4,
      ease: smooth,
    },
  }),
};

/* ============================================
   SCROLL OPTIONS
   ============================================ */
/* Lama naik ke atas (detik), makin besar makin pelan */
const scrollTime = 1.8;
/* Pelan di awal, pelan di akhir */
const easeInOut = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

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
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  /* ============================================
     GANTI FILTER, KEMBALI KE ATAS TEMA
     ============================================ */
  const changeFilter = (
    current: string,
    next: string,
    setFilter: (value: string) => void,
  ) => {
    if (current === next) return;
    setFilter(next);

    const section = sectionRef.current;
    const grid = gridRef.current;
    if (!section || !grid || section.getBoundingClientRect().top >= 0) return;

    // Tahan tinggi selama scroll
    grid.style.minHeight = `${grid.offsetHeight}px`;
    setTimeout(() => (grid.style.minHeight = ""), scrollTime * 1000 + 200);

    if (lenis) {
      // lerp 0 supaya duration & easing dipakai
      lenis.scrollTo(section, {
        duration: scrollTime,
        easing: easeInOut,
        lerp: 0,
        lock: true,
      });
    } else section.scrollIntoView({ behavior: "smooth" });
  };

  const changeTema = (value: string) =>
    changeFilter(activeTema, value, setActiveTema);
  const changeWarna = (value: string) =>
    changeFilter(activeWarna, value, setActiveWarna);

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
    <MotionConfig reducedMotion="user">
      <section
        ref={sectionRef}
        className="section-padding bg-white"
        id="themes"
      >
        <div className="container-custom">
          {/* Header */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-6 md:mb-10"
          >
            <h2
              aria-label="Temukan Desain yang Menceritakan Kisah Cintamu"
              className="text-2xl md:text-4xl lg:text-4xl font-bold text-gray-900 leading-tight"
            >
              <span aria-hidden="true">
                {/* Slide per kata */}
                {titleWords.map((word, i) => (
                  <span key={word}>
                    <motion.span
                      custom={i}
                      variants={wordIn}
                      className={`inline-block ${word === "Kisah" ? "text-rabiku-blue" : ""}`}
                    >
                      {word}
                    </motion.span>{" "}
                  </span>
                ))}
                {/* Efek gunung */}
                <MountainWord
                  text="Cintamu"
                  className="text-rabiku-pink"
                  introDelay={1.4}
                />
              </span>
            </h2>

            {/* Paragraf slide up */}
            <motion.p
              variants={paragraphUp}
              className="mt-4 text-md text-gray-500 max-w-2xl mx-auto"
            >
              Setiap pasangan punya cerita unik. Pilih tema yang paling mewakili
              perjalanan cinta kalian.
            </motion.p>
          </motion.div>

          {/* Filter Desktop */}
          <div
            ref={desktopBarRef}
            className="hidden md:block sticky top-[calc(5.5rem-var(--nav-push,0px))] transition-[top] duration-(--nav-push-time) z-30 -mx-4 px-4"
          >
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="relative mx-auto flex w-fit max-w-full flex-wrap items-center justify-center gap-2 p-2"
            >
              {/* Lapisan glass */}
              <motion.div
                aria-hidden="true"
                variants={barUp}
                className="absolute inset-0 -z-10 rounded-4xl border border-white/60 bg-white/55 shadow-[0_8px_32px_rgba(0,0,0,0.12)] ring-1 ring-gray-900/5 backdrop-blur-xl"
              />

              {/* Pill biru meluncur */}
              <TabPill
                activeKey={activeTema}
                introDelay={pillDelay}
                items={temaFilters.map((filter) => ({
                  ...filter,
                  count: getTemaCount(filter.value),
                }))}
              />

              {temaFilters.map((filter, i) => {
                const isActive = activeTema === filter.value;
                return (
                  <motion.button
                    key={filter.value}
                    custom={i}
                    variants={itemDown}
                    onClick={() => changeTema(filter.value)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    data-tab={filter.value}
                    aria-pressed={isActive}
                    className="px-5 py-2.5 text-sm font-medium rounded-full text-gray-600 transition-colors duration-300 hover:text-gray-800 hover:bg-white/60"
                  >
                    {filter.label}
                    <span className="ml-1.5 px-2 py-0.5 text-xs rounded-full bg-gray-900/5 text-gray-500">
                      {getTemaCount(filter.value)}
                    </span>
                  </motion.button>
                );
              })}

              {/* Dropdown warna */}
              <motion.div custom={temaFilters.length} variants={itemDown}>
                <Dropdown
                  label="Semua Warna"
                  options={warnaOptions}
                  value={activeWarna}
                  onChange={changeWarna}
                  glass
                />
              </motion.div>
            </motion.div>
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
              onTemaChange={changeTema}
              onWarnaChange={changeWarna}
              onApply={() => {}}
              onCancel={() => {}}
              getTemaCount={getTemaCount}
            />
          </div>

          {/* Grid */}
          <div ref={gridRef}>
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
                    transition={{
                      delay: Math.min(index, 7) * 0.04,
                      duration: 0.3,
                    }}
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
          </div>

          {/* Empty State */}
          {filteredThemes.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">Tidak ada tema untuk filter ini.</p>
            </div>
          )}
        </div>
      </section>
    </MotionConfig>
  );
}
