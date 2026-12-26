/* ============================================
   src/components/modals/delete-customer-modal.tsx
   MODAL HAPUS CUSTOMER - RABIKU.COM
   ============================================ */

"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import Modal from "./modal";

/* ============================================
   PROPS INTERFACE
   ============================================ */
interface DeleteCustomerModalProps {
  customer: { id: string; name: string; username: string };
  onClose: () => void;
  onDeleted: () => void;
}

/* ============================================
   MAIN COMPONENT
   ============================================ */
export default function DeleteCustomerModal({
  customer,
  onClose,
  onDeleted,
}: DeleteCustomerModalProps) {
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState(false);

  /* Cegah tutup saat menghapus */
  const handleClose = () => {
    if (!deleting) onClose();
  };

  const handleDelete = async () => {
    setError("");
    setDeleting(true);

    try {
      const res = await fetch(`/api/admin/users/${customer.id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) return setError(data.error || "Gagal menghapus customer");

      toast.success("Customer berhasil dihapus", {
        description: `Akun ${customer.name} sudah dihapus.`,
      });
      onDeleted();
      onClose();
    } catch {
      setError("Terjadi kesalahan. Silakan coba lagi.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <Modal title="Hapus Customer" onClose={handleClose}>
      <div className="space-y-4">
        <p className="text-sm text-gray-600">
          Yakin mau hapus <b className="text-gray-900">{customer.name}</b> (
          {customer.username})? Akun dan data websitenya akan hilang permanen.
        </p>

        {error && (
          <p className="rounded-xl bg-red-50 p-3 text-sm text-red-600">
            {error}
          </p>
        )}

        <div className="flex gap-3">
          <button
            type="button"
            onClick={handleClose}
            disabled={deleting}
            className="flex-1 rounded-xl border-2 border-gray-200 py-2.5 font-semibold text-gray-600 hover:bg-gray-50 disabled:opacity-50"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={handleDelete}
            disabled={deleting}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-600 py-2.5 font-semibold text-white hover:bg-red-700 disabled:opacity-50"
          >
            {deleting && <Loader2 className="animate-spin" size={18} />}
            {deleting ? "Menghapus..." : "Hapus"}
          </button>
        </div>
      </div>
    </Modal>
  );
}
