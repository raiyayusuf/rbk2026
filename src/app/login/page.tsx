/* ============================================
   src/app/login/page.tsx
   LOGIN PAGE - RABIKU.COM
   ============================================ */

"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { signIn, useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { User, Lock, LogIn, AlertCircle, Eye, EyeOff } from "lucide-react";

/* ============================================
   ANIMATION VARIANTS
   ============================================ */
const smoothEase = [0.22, 1, 0.36, 1] as const;

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.2 },
  },
};

const formContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.28, delayChildren: 0.9 },
  },
};

const slideLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 1, ease: smoothEase },
  },
};

const slideRight = {
  hidden: { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 1, ease: smoothEase },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: smoothEase },
  },
};

const formItem = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: smoothEase },
  },
};

const logoPop = {
  hidden: { opacity: 0, y: 30, scale: 0.92 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 1.1, ease: smoothEase, delay: 1.2 },
  },
};

const blobFloat = (delay = 0) => ({
  animate: {
    y: [0, -15, 0],
    x: [0, 8, 0],
    scale: [1, 1.04, 1],
    transition: {
      duration: 12,
      repeat: Infinity,
      ease: "easeInOut" as const,
      delay,
    },
  },
});

/* ============================================
   LOGIN PAGE COMPONENT
   ============================================ */
export default function LoginPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  /* Redirect If Already Authenticated */
  useEffect(() => {
    if (status === "authenticated" && session?.user) {
      const target =
        session.user.role === "SUPER_ADMIN" ? "/super-admin" : "/dashboard";
      router.replace(target);
    }
  }, [status, session, router]);

  /* Loading Spinner While Session Resolves */
  if (status === "loading" || status === "authenticated") {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-rabiku-blue/20 border-t-rabiku-blue rounded-full animate-spin" />
      </div>
    );
  }

  /* Submit Handler */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const result = await signIn("credentials", {
        username,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError("Username atau password salah");
        setLoading(false);
        return;
      }

      /* Refresh Session After Login */
      router.refresh();
    } catch {
      setError("Terjadi kesalahan. Silakan coba lagi.");
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center py-12 px-4 overflow-hidden bg-white">
      {/* Background Blob - Pink Kiri Atas (Animated) */}
      <motion.div
        {...blobFloat(0)}
        className="absolute -top-64 -left-64 w-200 h-200 bg-rabiku-pink/45 rounded-full blur-3xl pointer-events-none"
      />

      {/* Background Blob - Biru Kanan Bawah (Animated) */}
      <motion.div
        {...blobFloat(1.5)}
        className="absolute -bottom-64 -right-64 w-200 h-200 bg-rabiku-blue/45 rounded-full blur-3xl pointer-events-none"
      />

      {/* Glass Card */}
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1, ease: smoothEase }}
        className="relative z-10 w-full max-w-5xl rounded-3xl backdrop-blur-xl bg-white/40 border border-white/60 shadow-2xl shadow-rabiku-blue/10 overflow-hidden"
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-2"
        >
          {/* KIRI: Tagline (Animated) */}
          <motion.div
            variants={slideLeft}
            className="p-8 md:p-12 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-white/50"
          >
            <motion.h1
              variants={fadeUp}
              className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight"
            >
              Masuk ke Dashboard
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="text-gray-500 text-base mt-3 max-w-md"
            >
              Masukkan username dan password untuk mengakses dashboard
            </motion.p>
          </motion.div>

          {/* KANAN: Form Login (Animated Stagger) */}
          <motion.div variants={slideRight} className="p-8 md:p-12">
            <motion.form
              variants={formContainer}
              initial="hidden"
              animate="visible"
              onSubmit={handleSubmit}
              className="space-y-5"
            >
              {/* Error Alert */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: smoothEase }}
                  className="flex items-center gap-2 p-3 bg-red-50 text-red-600 rounded-xl text-sm"
                >
                  <AlertCircle size={18} className="shrink-0" />
                  <span>{error}</span>
                </motion.div>
              )}

              {/* Username (Item 1) */}
              <motion.div variants={formItem}>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Username
                </label>
                <div className="relative group">
                  <User
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-rabiku-blue transition-colors"
                    size={18}
                  />
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="yusuf-fitri"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-gray-300 bg-white/70 focus:border-rabiku-blue transition-all outline-none"
                    required
                  />
                </div>
              </motion.div>

              {/* Password (Item 2) */}
              <motion.div variants={formItem}>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Password
                </label>
                <div className="relative group">
                  <Lock
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-rabiku-blue transition-colors"
                    size={18}
                  />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-10 py-3 rounded-xl border-2 border-gray-300 bg-white/70 focus:border-rabiku-blue transition-all outline-none"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-rabiku-blue transition-colors focus:outline-none"
                    aria-label={
                      showPassword ? "Sembunyikan password" : "Lihat password"
                    }
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </motion.div>

              {/* Submit Button (Item 3) */}
              <motion.div variants={formItem}>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 bg-rabiku-blue text-white font-semibold rounded-xl hover:bg-rabiku-blue-dark transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-1.5 px-1 focus:outline-none"
                >
                  {loading ? (
                    <span className="inline-block w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <LogIn size={18} />
                      <span>Masuk</span>
                    </>
                  )}
                </motion.button>
              </motion.div>
            </motion.form>
          </motion.div>

          {/* TENGAH BAWAH: Logo (Animated) */}
          <motion.div
            variants={logoPop}
            className="lg:col-span-2 flex items-center justify-center pt-2 pb-8 px-8"
          >
            <Link
              href="/"
              className="inline-flex items-center justify-center transition-transform duration-300 hover:scale-105 active:scale-95 focus:outline-none"
              aria-label="Kembali ke beranda"
            >
              <Image
                src="/logo/logo-rabiku-text-color.png"
                alt="Rabiku.com"
                width={200}
                height={55}
                className="h-14 w-auto"
                priority
                loading="eager"
              />
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Footer */}
      <p className="absolute bottom-4 left-0 right-0 text-center text-xs text-gray-400 z-10">
        &copy; 2026 Rabiku.com | All rights reserved.
      </p>
    </div>
  );
}
