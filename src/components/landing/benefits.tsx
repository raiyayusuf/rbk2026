/* ============================================
   src/components/landing/benefits.tsx
   BENEFITS SECTION - RABIKU.COM
   ============================================ */

"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion } from "framer-motion";
import {
  Palette,
  Images,
  MessageSquareHeart,
  Music,
  CalendarClock,
  UsersRound,
  WalletMinimal,
  MapPinHouse,
  Smartphone,
  PencilSparkles,
} from "lucide-react";
import FeatureList from "@/components/ui/feature-list";

/* ============================================
   BENEFITS DATA
   Ganti image per fitur di sini
   ============================================ */
const dummyImage = "/dummy-image/place-holder/placeholder-image.png";

const benefits = [
  {
    icon: Palette,
    title: "Tema Eksklusif",
    description:
      "Pilih dari 5 tema warna elegan yang bisa disesuaikan dengan gaya pernikahanmu.",
    image: dummyImage,
  },
  {
    icon: Images,
    title: "Gallery Foto",
    description:
      "Share momen indahmu dengan pasangan melalui slideshow yang keren dan elegan.",
    image: dummyImage,
  },
  {
    icon: MessageSquareHeart,
    title: "Story Cinta",
    description:
      "Ceritakan perjalanan cinta kalian dengan timeline interaktif yang romantis dan berkesan.",
    image: dummyImage,
  },
  {
    icon: Music,
    title: "Musik Pengiring",
    description:
      "Tambahkan lagu favoritmu untuk menemani tamu saat membuka undangan digital.",
    image: dummyImage,
  },
  {
    icon: CalendarClock,
    title: "Hitungan Mundur",
    description:
      "Jangan sampai terlewatkan momen indahmu, hitung mundur tanggal acara pernikahanmu.",
    image: dummyImage,
  },
  {
    icon: UsersRound,
    title: "Bagikan dengan Nama Tamu",
    description:
      "Buat link undangan dengan nama tamu agar lebih eksklusif dan personal.",
    image: dummyImage,
  },
  {
    icon: WalletMinimal,
    title: "Amplop Digital",
    description:
      "Tamu undangan bisa mengirim amplop secara digital dengan mudah dan praktis.",
    image: dummyImage,
  },
  {
    icon: MapPinHouse,
    title: "Navigasi Lokasi",
    description:
      "All in one navigasi lengkap, agar para tamu tidak tersesat saat ke tempatmu.",
    image: dummyImage,
  },
  {
    icon: Smartphone,
    title: "Responsive Mobile",
    description:
      "Tampilan website yang indah di semua perangkat, dari HP hingga desktop.",
    image: dummyImage,
  },
  {
    icon: PencilSparkles,
    title: "Mudah Diedit",
    description:
      "Kustomisasi konten dengan mudah kapan saja, tanpa perlu keahlian coding.",
    image: dummyImage,
  },
];

/* Jeda pindah fitur (ms) */
const INTERVAL = 5000;

/* ============================================
   ANIMATION VARIANTS
   ============================================ */
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const liquidFill = {
  hidden: { y: "-100%" },
  visible: {
    y: "0%",
    transition: { duration: 2.2, ease: "easeInOut" as const },
  },
};

const liquidWave = {
  hidden: { x: "0%" },
  visible: {
    x: "-50%",
    transition: { duration: 2.2, ease: "linear" as const },
  },
};

/* ============================================
   BENEFITS SECTION
   ============================================ */
export default function Benefits() {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const tourRef = useRef<HTMLDivElement>(null);
  const inView = useInView(tourRef, { amount: 0.4 });

  /* ============================================
     PINDAH FITUR OTOMATIS
     ============================================ */
  useEffect(() => {
    if (!inView) return;
    const timer = setTimeout(
      () => setActive((i) => (i + 1) % benefits.length),
      INTERVAL,
    );
    return () => clearTimeout(timer);
  }, [active, inView]);

  return (
    <section
      className="relative overflow-clip py-16 md:py-24 bg-white"
      id="benefits"
    >
      {/* Liquid Fill Background */}
      <motion.div
        aria-hidden="true"
        initial={reduceMotion ? "visible" : "hidden"}
        whileInView="visible"
        viewport={{ once: true, amount: "some" }}
        className="pointer-events-none absolute inset-0 opacity-10"
      >
        <motion.div
          variants={liquidFill}
          className="relative h-full w-full bg-rabiku-pink"
        >
          {/* Gelombang cairan */}
          <motion.svg
            variants={liquidWave}
            viewBox="0 0 1440 60"
            preserveAspectRatio="none"
            className="absolute left-0 top-full -mt-px h-10 w-[200%] fill-rabiku-pink md:h-16"
          >
            <path d="M0 0H1440V30C1320 60 1200 60 1080 30S840 0 720 30S480 60 360 30S120 0 0 30Z" />
          </motion.svg>
        </motion.div>
      </motion.div>

      <div className="container-custom relative">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-4xl font-bold text-gray-900 leading-tight">
            Saatnya Rayakan Cinta dengan{" "}
            <span className="text-rabiku-pink">Rabi</span>
            <span className="text-rabiku-blue">ku</span>
          </h2>
          <p className="mt-3 text-base text-gray-500">
            Setiap detail undangan dirancang untuk momen bahagiamu
          </p>
        </motion.div>

        {/* Daftar dan Gambar */}
        <div
          ref={tourRef}
          className="flex flex-col gap-6 lg:grid lg:grid-cols-[2fr_3fr] lg:items-center lg:gap-12"
        >
          {/* Daftar Fitur */}
          <FeatureList items={benefits} active={active} onSelect={setActive} />

          {/* Gambar Fitur */}
          <div className="sticky top-20 z-10 order-first aspect-video overflow-hidden rounded-2xl bg-white shadow-lg lg:relative lg:top-0 lg:order-last">
            {benefits.map(({ title, image }, i) => (
              <motion.div
                key={title}
                aria-hidden={i !== active}
                initial={false}
                animate={{ opacity: i === active ? 1 : 0 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className="absolute inset-0"
              >
                <Image
                  src={image}
                  alt={title}
                  fill
                  loading="eager"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
                />
                {/* Label dummy sementara */}
                <span className="absolute bottom-3 left-3 rounded-full bg-white px-3 py-1 text-xs font-semibold text-gray-800 shadow">
                  {title}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
