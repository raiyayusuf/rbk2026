/* ============================================
   src/app/page.tsx
   LANDING PAGE RABIKU.COM
   ============================================ */

import Navbar from "@/components/landing/navbar";
import Hero from "@/components/landing/hero";
import Themes from "@/components/landing/themes";
import Benefits from "@/components/landing/benefits";
import Testimonials from "@/components/landing/testimonials";
import FAQ from "@/components/landing/faq";
import Footer from "@/components/landing/footer";
import WhatsAppButton from "@/components/ui/whatsapp-button";
import SmoothScroll from "@/components/providers/smooth-scroll";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white [--curtain:clamp(64px,10vw,160px)]">
      {/* Smooth Scroll */}
      <SmoothScroll />

      <Navbar />

      {/* Lapisan putih (gorden) */}
      <div className="relative z-10 bg-white md:overflow-clip md:pb-32 md:rounded-b-(--curtain) md:shadow-[0_20px_40px_rgba(0,0,0,0.18)]">
        <Hero />

        {/* Section Themes */}
        <section id="themes" className="scroll-mt-2 md:scroll-mt-4">
          <Themes />
        </section>

        {/* Section Benefits (Tentang) */}
        <section id="benefits" className="scroll-mt-2 md:scroll-mt-4">
          <Benefits />
        </section>

        {/* Section Testimonials */}
        <section id="testimonials" className="scroll-mt-2 md:scroll-mt-4">
          <Testimonials />
        </section>

        {/* Section FAQ */}
        <section id="faq" className="scroll-mt-8 md:scroll-mt-8">
          <FAQ />
        </section>
      </div>

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
