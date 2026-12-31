/* ============================================
   src/app/testimonial/page.tsx
   HALAMAN TESTIMONIAL - RABIKU.COM
   ============================================ */

import type { Metadata } from "next";
import Navbar from "@/components/landing/navbar";
import Footer from "@/components/landing/footer";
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
    <main className="min-h-screen bg-white [--curtain:clamp(64px,10vw,160px)]">
      {/* Smooth Scroll */}
      <SmoothScroll />

      <Navbar />

      {/* Lapisan putih (gorden) */}
      <div className="relative z-10 bg-white md:overflow-clip md:pb-32 md:rounded-b-(--curtain) md:shadow-[0_20px_40px_rgba(0,0,0,0.18)]">
        <TestimonialHero />
        <TestimonialGrid />
      </div>

      <Footer />
    </main>
  );
}
