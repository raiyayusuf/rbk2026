/* ============================================
   src/app/testimonial/page.tsx
   HALAMAN TESTIMONIAL - RABIKU.COM
   ============================================ */

import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import TestimonialHero from "@/components/testimonial/testimonial-hero";
import TestimonialGrid from "@/components/testimonial/testimonial-grid";
import SmoothScroll from "@/components/providers/smooth-scroll";

export const metadata: Metadata = {
  title: "Testimonial - Rabiku.com",
  description:
    "Cerita pasangan yang menyiapkan undangan digital bareng Rabiku.",
};

export default function TestimonialPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Smooth Scroll */}
      <SmoothScroll />

      {/* Header Ringkas */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/40 bg-white/60 shadow-sm backdrop-blur-xl">
        <div className="container-custom flex h-16 items-center justify-between md:h-20">
          <Link href="/">
            <Image
              src="/logo/logo-rabiku-text-color.png"
              alt="Rabiku.com"
              width={160}
              height={45}
              className="h-9 w-auto object-contain"
              loading="eager"
            />
          </Link>
          <Link
            href="/#testimonials"
            className="inline-flex items-center gap-2 text-sm font-semibold text-rabiku-blue"
          >
            <ArrowLeft size={18} /> Kembali
          </Link>
        </div>
      </header>

      <TestimonialHero />
      <TestimonialGrid />
    </main>
  );
}
