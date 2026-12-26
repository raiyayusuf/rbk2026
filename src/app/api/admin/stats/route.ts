/* ============================================
   src/app/api/admin/stats/route.ts
   RINGKASAN DASHBOARD SUPER ADMIN
   ============================================ */

import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const DAY = 86_400_000;
const WIB = 7 * 3_600_000;
const SOON_DAYS = 14;

/* ============================================
   HELPER FUNCTIONS
   ============================================ */
const getStatus = (
  site: { isActive: boolean; expiredDate: Date | null } | null,
) => {
  if (!site) return "Belum diset";
  const left = site.expiredDate
    ? site.expiredDate.getTime() - Date.now()
    : null;
  if (left !== null && left < 0) return "Expired";
  if (!site.isActive) return "Nonaktif";
  if (left !== null && left <= SOON_DAYS * DAY) return "Segera expired";
  return "Aktif";
};

const startOfMonthWIB = () => {
  const now = new Date(Date.now() + WIB);
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1) - WIB);
};

/* ============================================
   GET HANDLER
   ============================================ */
export async function GET() {
  const session = await getServerSession(authOptions);
  if (session?.user?.role !== "SUPER_ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [users, income] = await Promise.all([
    prisma.user.findMany({
      where: { role: "USER" },
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        name: true,
        weddingSite: {
          select: {
            slug: true,
            themeSlug: true,
            isActive: true,
            expiredDate: true,
          },
        },
      },
    }),
    prisma.payment.aggregate({
      _sum: { amount: true },
      where: { status: "PAID", paidAt: { gte: startOfMonthWIB() } },
    }),
  ]);

  const customers = users.map(({ weddingSite, ...user }) => ({
    ...user,
    slug: weddingSite?.slug ?? null,
    theme: weddingSite?.themeSlug ?? null,
    expiredDate: weddingSite?.expiredDate ?? null,
    status: getStatus(weddingSite),
  }));

  const count = (...statuses: string[]) =>
    customers.filter((c) => statuses.includes(c.status)).length;

  return NextResponse.json({
    total: customers.length,
    active: count("Aktif", "Segera expired"),
    soon: count("Segera expired"),
    income: income._sum.amount ?? 0,
    actions: customers.filter((c) =>
      ["Belum diset", "Segera expired", "Expired"].includes(c.status),
    ),
    latest: customers.slice(0, 5),
  });
}
