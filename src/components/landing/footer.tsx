/* ============================================
   src/components/landing/footer.tsx
   FOOTER SECTION - RABIKU.COM
   ============================================ */

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, Mail } from "lucide-react";
import {
  WhatsAppIcon,
  InstagramIcon,
  YouTubeIcon,
  LinkedInIcon,
} from "@/components/ui/icons";

/* ============================================
   FOOTER DATA
   ============================================ */
const description =
  "Platform pembuatan undangan pernikahan digital premium. Kami membantu Anda menyebarkan kabar bahagia dengan cara yang lebih elegan, cepat, dan modern.";

const navLinks = [
  { label: "Tema", href: "/#themes" },
  { label: "Tentang", href: "/#benefits" },
  { label: "Testimonial", href: "/#testimonials" },
  { label: "FAQ", href: "/#faq" },
];

const whatsappMessage =
  "Halo Admin Rabiku, saya ingin menanyakan lebih lanjut tentang pembuatan website pernikahan digital. Apakah bisa dibantu?";

const TikTokIcon = ({ size = 20 }: { size?: number }) => (
  <Image
    src="/logo/tiktok/tiktok-svgrepo-com.svg"
    alt=""
    width={size}
    height={size}
    className="brightness-0 invert"
    style={{ width: size, height: size }}
  />
);

const contacts = [
  {
    label: "WhatsApp",
    href: `https://wa.me/6282227180340?text=${encodeURIComponent(whatsappMessage)}`,
    icon: WhatsAppIcon,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/raiya-yusuf-priatmojo",
    icon: LinkedInIcon,
  },
  { label: "Email", href: "mailto:raiyayusuf.p@gmail.com", icon: Mail },
];

const socials = [
  {
    label: "Instagram",
    href: "https://instagram.com/raiyaysf_",
    icon: InstagramIcon,
  },
  { label: "TikTok", href: "#", icon: TikTokIcon },
  { label: "YouTube", href: "#", icon: YouTubeIcon },
];

/* ============================================
   LOGO PER HURUF
   left, top, width dalam persen (sesuai Figma)
   ============================================ */
const letters = [
  { name: "bird-love", left: 0, top: 0, width: 28.78, w: 882, h: 921 },
  { name: "r", left: 30.44, top: 39.88, width: 10.15, w: 316, h: 409 },
  { name: "a", left: 41.33, top: 37.42, width: 12.55, w: 390, h: 431 },
  { name: "b", left: 56.27, top: 25.77, width: 11.81, w: 365, h: 540 },
  { name: "i", left: 69.19, top: 23.93, width: 4.43, w: 141, h: 558 },
  { name: "k", left: 76.38, top: 25.77, width: 10.7, w: 331, h: 540 },
  { name: "u", left: 87.82, top: 39.88, width: 12.18, w: 378, h: 410 },
];

/* Tinggi naik (px): huruf yang di-hover, tetangga, lalu tetangga kedua */
const lift = [-30, -15, -5];

const BigLogo = () => {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div
      role="img"
      aria-label="Rabiku"
      onMouseLeave={() => setHovered(null)}
      className="relative aspect-542/163 w-full max-w-[min(100%,100vh)]"
    >
      {letters.map(({ name, left, top, width, w, h }, index) => (
        <div
          key={name}
          onMouseEnter={() => setHovered(index)}
          className="absolute"
          style={{ left: `${left}%`, top: `${top}%`, width: `${width}%` }}
        >
          <motion.div
            animate={{
              y: hovered === null ? 0 : (lift[Math.abs(index - hovered)] ?? 0),
            }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
          >
            <Image
              src={`/logo/rabiku-mentahan/${name}-logo-rabiku.png`}
              alt=""
              width={w}
              height={h}
              sizes={`${Math.ceil(width)}vw`}
              className="h-auto w-full brightness-0 invert"
            />
          </motion.div>
        </div>
      ))}
    </div>
  );
};

/* ============================================
   ICON LINK GROUP (DESKTOP)
   ============================================ */
const IconGroup = ({
  title,
  items,
}: {
  title: string;
  items: typeof contacts | typeof socials;
}) => (
  <div>
    <h3 className="mb-3 text-lg font-bold">{title}</h3>
    <ul className="flex gap-4">
      {items.map(({ label, href, icon: Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            title={label}
            className="block text-white/80 transition-all duration-200 hover:-translate-y-1 hover:text-white"
          >
            <Icon size={26} />
          </a>
        </li>
      ))}
    </ul>
  </div>
);

/* ============================================
   DESKTOP FOOTER
   ============================================ */
const DesktopFooter = ({ year }: { year: number }) => (
  <div className="container-custom hidden pb-2 pt-[calc(var(--curtain)+4rem)] md:block">
    <div className="grid grid-cols-2 gap-12 lg:gap-24">
      {/* Kiri: deskripsi & copyright */}
      <div className="max-w-xl">
        <p className="text-base leading-relaxed text-white/90">{description}</p>
        <hr className="my-5 border-white/60" />
        <p className="text-sm">
          &copy; {year} Rabiku.com | All rights reserved.
        </p>
        <p className="mt-1.5 flex items-center gap-1.5 text-sm">
          Made with <Heart size={14} /> by Raiya Yusuf Priatmojo
        </p>
      </div>

      {/* Kanan: tautan, kontak, sosial media */}
      <div className="justify-self-end">
        <h3 className="mb-2 text-lg font-bold">Tautan</h3>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {navLinks.map(({ label, href }) => (
            <li key={label}>
              <Link
                href={href}
                className="text-base text-white/75 transition-colors hover:text-white"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex justify-between gap-12">
          <IconGroup title="Kontak" items={contacts} />
          <IconGroup title="Sosial Media" items={socials} />
        </div>
      </div>
    </div>

    <div className="mt-20">
      <BigLogo />
    </div>
  </div>
);

/* ============================================
   MOBILE FOOTER
   ============================================ */
const MobileFooter = ({ year }: { year: number }) => {
  const linkClass =
    "text-sm text-white/70 hover:text-white transition-colors duration-200 flex items-center gap-2";
  const headingClass =
    "text-sm font-semibold text-white uppercase tracking-wider mb-4";

  return (
    <div className="container-custom md:hidden">
      <div className="py-12 flex flex-col gap-8">
        {/* Brand */}
        <div>
          <Link href="/" className="inline-block mb-4">
            <Image
              src="/logo/logo-rabiku-text-white.png"
              alt="Rabiku.com"
              width={160}
              height={45}
              className="h-9 w-auto object-contain"
            />
          </Link>
          <p className="text-sm text-white/80 leading-relaxed max-w-md">
            {description}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4 w-full">
          {/* Tautan */}
          <div>
            <h3 className={headingClass}>Tautan</h3>
            <ul className="space-y-2.5">
              {navLinks.map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} className={linkClass}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kontak & Sosial Media */}
          {[
            { title: "Kontak", items: contacts },
            { title: "Sosial Media", items: socials },
          ].map(({ title, items }) => (
            <div key={title}>
              <h3 className={headingClass}>{title}</h3>
              <ul className="space-y-2.5">
                {items.map(({ label, href, icon: Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      <Icon size={20} />
                      <span>{label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Copyright: ruang untuk navbar bawah */}
      <div className="border-t border-white/20 pt-6 pb-28 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-white">
          &copy; {year} Rabiku.com | All rights reserved.
        </p>
        <p className="text-sm text-white flex items-center gap-1.5">
          Made with
          <Heart size={14} className="fill-white" />
          by Raiya Yusuf Priatmojo
        </p>
      </div>
    </div>
  );
};

/* ============================================
   MAIN COMPONENT
   ============================================ */
export default function Footer() {
  const year = new Date().getFullYear();
  const [nearFaq, setNearFaq] = useState(false);

  /* ============================================
     FOOTER MUNCUL SAAT MENDEKATI FAQ
     ============================================ */
  useEffect(() => {
    const checkFaq = () => {
      const faq = document.getElementById("faq");
      setNearFaq(
        !faq || faq.getBoundingClientRect().top <= window.innerHeight / 2,
      );
    };

    checkFaq();
    window.addEventListener("scroll", checkFaq, { passive: true });
    window.addEventListener("resize", checkFaq);
    return () => {
      window.removeEventListener("scroll", checkFaq);
      window.removeEventListener("resize", checkFaq);
    };
  }, []);

  return (
    <footer
      className={`bg-rabiku-blue text-white md:bottom-0 md:z-0 md:-mt-(--curtain) md:[@media(min-height:600px)]:sticky ${nearFaq ? "" : "md:invisible"}`}
    >
      <DesktopFooter year={year} />
      <MobileFooter year={year} />
    </footer>
  );
}
