/* ============================================
   src/app/super-admin/customers/page.tsx
   CUSTOMER MANAGEMENT PAGE - RABIKU.COM
   ============================================ */

"use client";

import { useCallback, useEffect, useState } from "react";
import { Users, Plus, Loader2, Trash2 } from "lucide-react";
import { AnimatePresence } from "framer-motion";
import AddCustomerModal from "@/components/modals/add-customer-modal";
import DeleteCustomerModal from "@/components/modals/delete-customer-modal";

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

const card =
  "bg-white rounded-2xl border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.08)]";

/* ============================================
   MAIN COMPONENT
   ============================================ */
export default function SuperAdminCustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<Customer | null>(null);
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
                {["Nama", "Username", "Role", "Dibuat", "Aksi"].map((head) => (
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
                  <td className="px-6 py-4">
                    <button
                      onClick={() => setSelected(c)}
                      aria-label={`Hapus ${c.name}`}
                      title="Hapus"
                      className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <AnimatePresence>
        {open && (
          <AddCustomerModal
            key="add"
            onClose={() => setOpen(false)}
            onCreated={fetchCustomers}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selected && (
          <DeleteCustomerModal
            key="delete"
            customer={selected}
            onClose={() => setSelected(null)}
            onDeleted={fetchCustomers}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
