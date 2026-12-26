/* ============================================
   src/components/modals/add-customer-modal.tsx
   MODAL TAMBAH CUSTOMER - RABIKU.COM
   ============================================ */

"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import Modal from "./modal";

/* ============================================
   PROPS & CONSTANTS
   ============================================ */
interface AddCustomerModalProps {
  onClose: () => void;
  onCreated: () => void;
}

const fields = [
  { key: "name", label: "Nama", placeholder: "Yusuf Priatmojo" },
  { key: "username", label: "Username", placeholder: "yusuf" },
  { key: "password", label: "Password", placeholder: "Minimal 4 karakter" },
] as const;

/* ============================================
   MAIN COMPONENT
   ============================================ */
export default function AddCustomerModal({
  onClose,
  onCreated,
}: AddCustomerModalProps) {
  const [form, setForm] = useState({ name: "", username: "", password: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  /* Cegah tutup saat menyimpan */
  const handleClose = () => {
    if (!submitting) onClose();
  };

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

      toast.success("Customer berhasil dibuat", {
        description: `${data.name} sudah bisa login.`,
      });
      onCreated();
      onClose();
    } catch {
      setError("Terjadi kesalahan. Silakan coba lagi.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal title="Tambah Customer Baru" onClose={handleClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <p className="rounded-xl bg-red-50 p-3 text-sm text-red-600">
            {error}
          </p>
        )}

        {fields.map(({ key, label, placeholder }) => (
          <label key={key} className="block text-sm font-medium text-gray-700">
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
    </Modal>
  );
}
