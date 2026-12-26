/* ============================================
   src/app/super-admin/customers/page.tsx
   CUSTOMER MANAGEMENT PAGE - RABIKU.COM
   ============================================ */

"use client";

import { useCallback, useEffect, useState } from "react";
import { Users, Plus, X, Loader2 } from "lucide-react";

/* ============================================
   TYPES & CONSTANTS
   ============================================ */
interface Customer {
  id: string;
  username: string;
  name: string;
  role: string;
  createdAt: string;
}

const emptyForm = { name: "", username: "", password: "" };

const fields = [
  { key: "name", label: "Nama", placeholder: "Yusuf Priatmojo" },
  { key: "username", label: "Username", placeholder: "yusuf" },
  { key: "password", label: "Password", placeholder: "Minimal 4 karakter" },
] as const;

const card =
  "bg-white rounded-2xl border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.08)]";

/* ============================================
   MAIN COMPONENT
   ============================================ */
export default function SuperAdminCustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [listError, setListError] = useState(false);

  /* Fetch customer list */
  const fetchCustomers = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/users");
      if (!res.ok) throw new Error();
      setCustomers(await res.json());
      setListError(false);
    } catch {
      setListError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCustomers();
  }, [fetchCustomers]);

  const closeModal = () => {
    if (submitting) return;
    setOpen(false);
    setForm(emptyForm);
    setError("");
  };

  /* Create customer */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) return setError(data.error || "Gagal membuat customer");

      await fetchCustomers();
      setOpen(false);
      setForm(emptyForm);
    } catch {
      setError("Terjadi kesalahan. Silakan coba lagi.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Customer</h1>
          <p className="text-sm text-gray-500">
            Daftar akun customer yang bisa login ke dashboard
          </p>
        </div>
        <button
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 rounded-xl bg-rabiku-blue px-4 py-2.5 text-sm font-semibold text-white hover:bg-rabiku-blue-dark"
        >
          <Plus size={18} /> Tambah Customer
        </button>
      </div>

      {/* Customer Table */}
      <div className={`${card} overflow-x-auto`}>
        {loading ? (
          <Loader2
            className="mx-auto my-16 animate-spin text-rabiku-blue"
            size={32}
          />
        ) : listError ? (
          <p className="py-16 text-center text-sm text-red-600">
            Gagal memuat data. Coba refresh.
          </p>
        ) : customers.length === 0 ? (
          <div className="py-16 text-center">
            <Users className="mx-auto text-gray-300" size={48} />
            <p className="mt-4 text-sm text-gray-500">Belum ada customer</p>
          </div>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                {["Nama", "Username", "Role", "Dibuat"].map((head) => (
                  <th key={head} className="px-6 py-3 font-semibold">
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {customers.map((c) => (
                <tr key={c.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">
                    {c.name}
                  </td>
                  <td className="px-6 py-4 text-gray-600">{c.username}</td>
                  <td className="px-6 py-4">
                    <span className="rounded-full bg-rabiku-blue/10 px-2.5 py-1 text-xs font-medium text-rabiku-blue">
                      {c.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-500">
                    {new Date(c.createdAt).toLocaleDateString("id-ID", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Modal Create Customer */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={closeModal}
          />
          <form
            onSubmit={handleSubmit}
            className="relative w-full max-w-md space-y-4 rounded-2xl bg-white p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-900">
                Tambah Customer Baru
              </h3>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Tutup"
                className="text-gray-400 hover:text-gray-600"
              >
                <X size={20} />
              </button>
            </div>

            {error && (
              <p className="rounded-xl bg-red-50 p-3 text-sm text-red-600">
                {error}
              </p>
            )}

            {fields.map(({ key, label, placeholder }) => (
              <label
                key={key}
                className="block text-sm font-medium text-gray-700"
              >
                {label}
                <input
                  type="text"
                  value={form[key]}
                  onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                  placeholder={placeholder}
                  minLength={key === "password" ? 4 : undefined}
                  required
                  disabled={submitting}
                  className="mt-1.5 w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-rabiku-blue focus:ring-2 focus:ring-rabiku-blue/20"
                />
              </label>
            ))}

            <button
              type="submit"
              disabled={submitting}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-rabiku-blue py-2.5 font-semibold text-white hover:bg-rabiku-blue-dark disabled:opacity-50"
            >
              {submitting && <Loader2 className="animate-spin" size={18} />}
              {submitting ? "Menyimpan..." : "Buat Akun"}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
