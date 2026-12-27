/* ============================================
   src/app/super-admin/page.tsx
   SUPER ADMIN DASHBOARD - RABIKU.COM
   ============================================ */

"use client";

import { ReactNode, useCallback, useEffect, useState } from "react";
import { Users, Globe, Clock, Wallet, Plus } from "lucide-react";
import Loading from "@/components/ui/loading";
import Greeting from "@/components/ui/greeting";
import { AnimatePresence } from "framer-motion";
import AddCustomerModal from "@/components/modals/add-customer-modal";

/* ============================================
   TYPES
   ============================================ */
interface Customer {
  id: string;
  name: string;
  slug: string | null;
  theme: string | null;
  expiredDate: string | null;
  status: string;
}

interface Stats {
  total: number;
  active: number;
  soon: number;
  income: number;
  actions: Customer[];
  latest: Customer[];
}

/* ============================================
   HELPER FUNCTIONS
   ============================================ */
const card =
  "bg-white rounded-2xl border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.08)]";

const badge: Record<string, string> = {
  Aktif: "bg-green-100 text-green-700",
  "Segera expired": "bg-yellow-100 text-yellow-700",
  Expired: "bg-red-100 text-red-700",
};

const formatDate = (date: string | null) =>
  date
    ? new Date(date).toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "-";

const CustomerList = ({
  title,
  data,
  empty,
  action,
}: {
  title: string;
  data: Customer[];
  empty: string;
  action?: ReactNode;
}) => (
  <section className={`${card} p-6`}>
    <div className="mb-2 flex min-h-10 items-center justify-between gap-3">
      <h2 className="text-lg font-bold text-gray-900">{title}</h2>
      {action}
    </div>
    {data.length === 0 ? (
      <p className="py-8 text-center text-sm text-gray-400">{empty}</p>
    ) : (
      <ul className="divide-y divide-gray-100">
        {data.map((c) => (
          <li
            key={c.id}
            className="flex items-center justify-between gap-3 py-3"
          >
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-gray-900">
                {c.name}
              </p>
              <p className="truncate text-xs text-gray-500">
                {c.slug
                  ? `/${c.slug} · ${c.theme} · ${formatDate(c.expiredDate)}`
                  : "Website belum dibuat"}
              </p>
            </div>
            <span
              className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${badge[c.status] ?? "bg-gray-100 text-gray-600"}`}
            >
              {c.status}
            </span>
          </li>
        ))}
      </ul>
    )}
  </section>
);

/* ============================================
   MAIN COMPONENT
   ============================================ */
export default function SuperAdminPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [failed, setFailed] = useState(false);

  const [open, setOpen] = useState(false);

  const fetchStats = useCallback(() => {
    fetch("/api/admin/stats")
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then(setStats)
      .catch(() => setFailed(true));
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  if (failed)
    return (
      <p className="text-sm text-red-600">
        Gagal memuat dashboard. Coba refresh.
      </p>
    );
  if (!stats) return <Loading />;

  const cards = [
    { label: "Total Customer", value: stats.total, icon: Users },
    { label: "Website Aktif", value: stats.active, icon: Globe },
    { label: "Segera Expired", value: stats.soon, icon: Clock },
    {
      label: "Pendapatan Bulan Ini",
      value: `Rp${stats.income.toLocaleString("id-ID")}`,
      icon: Wallet,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Sapaan & tanggal */}
      <Greeting />

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {cards.map(({ label, value, icon: Icon }) => (
          <div
            key={label}
            className={`${card} group flex items-center gap-4 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-rabiku-blue/40 hover:shadow-[0_10px_30px_rgba(22,89,160,0.18)] motion-reduce:hover:translate-y-0`}
          >
            <div className="rounded-xl bg-rabiku-blue/10 p-3 text-rabiku-blue transition-colors duration-300 group-hover:bg-rabiku-blue group-hover:text-white">
              <Icon size={24} />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{value}</p>
              <p className="text-sm text-gray-500">{label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Customer Lists */}
      <div className="grid gap-6 lg:grid-cols-2">
        <CustomerList
          title="Perlu Tindakan"
          data={stats.actions}
          empty="Aman, belum ada yang perlu diurus"
        />
        <CustomerList
          title="Customer Terbaru"
          data={stats.latest}
          empty="Belum ada customer"
          action={
            <button
              onClick={() => setOpen(true)}
              className="flex shrink-0 items-center gap-2 rounded-xl bg-rabiku-blue px-4 py-2 text-sm font-semibold text-white hover:bg-rabiku-blue-dark"
            >
              <Plus size={18} /> Tambah Customer
            </button>
          }
        />
      </div>

      <AnimatePresence>
        {open && (
          <AddCustomerModal
            key="add"
            onClose={() => setOpen(false)}
            onCreated={fetchStats}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
