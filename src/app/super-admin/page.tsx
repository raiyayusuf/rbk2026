/* ============================================
   src/app/super-admin/page.tsx
   SUPER ADMIN DASHBOARD - RABIKU.COM
   ============================================ */

"use client";

import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState, useCallback } from "react";
import {
  LogOut,
  Shield,
  Users,
  Palette,
  Music,
  Plus,
  X,
  Loader2,
  User as UserIcon,
  Lock,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

/* ============================================
   TYPES
   ============================================ */
interface Customer {
  id: string;
  username: string;
  name: string;
  role: string;
  createdAt: string;
}

/* ============================================
   SUPER ADMIN DASHBOARD COMPONENT
   ============================================ */
export default function SuperAdminPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loadingList, setLoadingList] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formUsername, setFormUsername] = useState("");
  const [formPassword, setFormPassword] = useState("");
  const [formName, setFormName] = useState("");
  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);

  /* Redirect Guard */
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
    if (status === "authenticated" && session?.user?.role !== "SUPER_ADMIN") {
      router.push("/dashboard");
    }
  }, [status, session, router]);

  /* Fetch Customer List */
  const fetchCustomers = useCallback(async () => {
    setLoadingList(true);
    try {
      const res = await fetch("/api/admin/users");
      if (res.ok) {
        const data = await res.json();
        setCustomers(data);
      }
    } catch (error) {
      console.error("Fetch customers error:", error);
    } finally {
      setLoadingList(false);
    }
  }, []);

  useEffect(() => {
    if (status === "authenticated" && session?.user?.role === "SUPER_ADMIN") {
      fetchCustomers();
    }
  }, [status, session, fetchCustomers]);

  /* Reset Form */
  const resetForm = () => {
    setFormUsername("");
    setFormPassword("");
    setFormName("");
    setFormError("");
    setFormSuccess("");
  };

  /* Open Modal */
  const openModal = () => {
    resetForm();
    setIsModalOpen(true);
  };

  /* Close Modal */
  const closeModal = () => {
    if (submitting) return;
    setIsModalOpen(false);
    resetForm();
  };

  /* Submit Create Customer */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    setFormSuccess("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: formUsername,
          password: formPassword,
          name: formName,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setFormError(data.error || "Gagal membuat customer");
        setSubmitting(false);
        return;
      }

      setFormSuccess(`Customer "${data.name}" berhasil dibuat!`);
      setFormUsername("");
      setFormPassword("");
      setFormName("");
      await fetchCustomers();

      setTimeout(() => {
        setIsModalOpen(false);
        setFormSuccess("");
      }, 1200);
    } catch (error) {
      console.error("Submit error:", error);
      setFormError("Terjadi kesalahan. Silakan coba lagi.");
    } finally {
      setSubmitting(false);
    }
  };

  /* Loading State */
  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-rabiku-blue/20 border-t-rabiku-blue rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/logo/logo-rabiku-text-color.png"
              alt="Rabiku.com"
              width={140}
              height={40}
              className="h-8 w-auto"
              priority
              loading="eager"
            />
            <span className="text-xs bg-rabiku-pink/10 text-rabiku-pink px-2 py-0.5 rounded-full font-medium">
              Super Admin
            </span>
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">
              {session?.user?.name || "Super Admin"}
            </span>
            <button
              onClick={() => signOut({ callbackUrl: "/login" })}
              className="flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-xl transition-colors"
            >
              <LogOut size={18} />
              <span>Keluar</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-center gap-3 mb-6">
          <Shield className="text-rabiku-pink" size={28} />
          <h1 className="text-2xl font-bold text-gray-900">
            Super Admin Dashboard
          </h1>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-xl p-4 border border-gray-100 flex items-center gap-4">
            <div className="p-3 bg-rabiku-blue/10 rounded-xl">
              <Users className="text-rabiku-blue" size={24} />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">
                {customers.length}
              </p>
              <p className="text-sm text-gray-500">Total Customer</p>
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-100 flex items-center gap-4">
            <div className="p-3 bg-rabiku-pink/10 rounded-xl">
              <Palette className="text-rabiku-pink" size={24} />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">5</p>
              <p className="text-sm text-gray-500">Total Tema</p>
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-100 flex items-center gap-4">
            <div className="p-3 bg-green-100 rounded-xl">
              <Music className="text-green-600" size={24} />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">3</p>
              <p className="text-sm text-gray-500">Total Lagu</p>
            </div>
          </div>
        </div>

        {/* Customer List */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-100">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Manajemen Customer
              </h2>
              <p className="text-sm text-gray-500 mt-0.5">
                Daftar akun customer yang bisa login ke dashboard
              </p>
            </div>
            <button
              onClick={openModal}
              className="flex items-center gap-2 px-4 py-2.5 bg-rabiku-blue text-white text-sm font-semibold rounded-xl hover:bg-rabiku-blue-dark transition-colors"
            >
              <Plus size={18} />
              <span>Tambah Customer</span>
            </button>
          </div>

          {/* Table */}
          {loadingList ? (
            <div className="flex items-center justify-center py-16">
              <Loader2 className="animate-spin text-rabiku-blue" size={32} />
            </div>
          ) : customers.length === 0 ? (
            <div className="text-center py-16 px-6">
              <Users className="mx-auto text-gray-300" size={48} />
              <p className="text-gray-500 mt-4 font-medium">
                Belum ada customer
              </p>
              <p className="text-sm text-gray-400 mt-1">
                Klik "Tambah Customer" untuk membuat akun baru
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    <th className="text-left px-6 py-3 font-semibold text-gray-600">
                      Nama
                    </th>
                    <th className="text-left px-6 py-3 font-semibold text-gray-600">
                      Username
                    </th>
                    <th className="text-left px-6 py-3 font-semibold text-gray-600">
                      Role
                    </th>
                    <th className="text-left px-6 py-3 font-semibold text-gray-600">
                      Dibuat
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {customers.map((customer) => (
                    <tr
                      key={customer.id}
                      className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50 transition-colors"
                    >
                      <td className="px-6 py-4 font-medium text-gray-900">
                        {customer.name}
                      </td>
                      <td className="px-6 py-4 text-gray-600">
                        {customer.username}
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-block px-2.5 py-1 text-xs font-medium bg-rabiku-blue/10 text-rabiku-blue rounded-full">
                          {customer.role}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-500">
                        {new Date(customer.createdAt).toLocaleDateString(
                          "id-ID",
                          {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          },
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Modal Create Customer */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={closeModal}
          />

          {/* Modal Content */}
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md p-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900">
                Tambah Customer Baru
              </h3>
              <button
                onClick={closeModal}
                disabled={submitting}
                className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Error Alert */}
              {formError && (
                <div className="flex items-center gap-2 p-3 bg-red-50 text-red-600 rounded-xl text-sm">
                  <AlertCircle size={18} className="shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              {/* Success Alert */}
              {formSuccess && (
                <div className="flex items-center gap-2 p-3 bg-green-50 text-green-600 rounded-xl text-sm">
                  <CheckCircle2 size={18} className="shrink-0" />
                  <span>{formSuccess}</span>
                </div>
              )}

              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Nama
                </label>
                <div className="relative">
                  <UserIcon
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    size={18}
                  />
                  <input
                    type="text"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="Yusuf Priatmojo"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 focus:border-rabiku-blue focus:ring-2 focus:ring-rabiku-blue/20 transition-all outline-none text-sm"
                    required
                    disabled={submitting}
                  />
                </div>
              </div>

              {/* Username */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Username
                </label>
                <div className="relative">
                  <UserIcon
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    size={18}
                  />
                  <input
                    type="text"
                    value={formUsername}
                    onChange={(e) => setFormUsername(e.target.value)}
                    placeholder="yusuf"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 focus:border-rabiku-blue focus:ring-2 focus:ring-rabiku-blue/20 transition-all outline-none text-sm"
                    required
                    disabled={submitting}
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    size={18}
                  />
                  <input
                    type="text"
                    value={formPassword}
                    onChange={(e) => setFormPassword(e.target.value)}
                    placeholder="Minimal 4 karakter"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 focus:border-rabiku-blue focus:ring-2 focus:ring-rabiku-blue/20 transition-all outline-none text-sm"
                    required
                    minLength={4}
                    disabled={submitting}
                  />
                </div>
                <p className="text-xs text-gray-400 mt-1">
                  Password ditampilkan plain biar gampang dikasih ke customer
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={closeModal}
                  disabled={submitting}
                  className="flex-1 py-2.5 border-2 border-gray-200 text-gray-600 font-semibold rounded-xl hover:bg-gray-50 transition-colors disabled:opacity-50"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 py-2.5 bg-rabiku-blue text-white font-semibold rounded-xl hover:bg-rabiku-blue-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="animate-spin" size={18} />
                      <span>Menyimpan...</span>
                    </>
                  ) : (
                    <>
                      <Plus size={18} />
                      <span>Buat Akun</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
