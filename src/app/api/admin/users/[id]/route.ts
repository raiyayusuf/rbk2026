/* ============================================
   src/app/api/admin/users/[id]/route.ts
   API DELETE CUSTOMER - RABIKU.COM
   ============================================ */

import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

/* ============================================
   DELETE /api/admin/users/[id]
   ============================================ */
export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const session = await getServerSession(authOptions);
  if (session?.user?.role !== "SUPER_ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await params;
    const user = await prisma.user.findUnique({
      where: { id },
      select: { role: true, _count: { select: { payments: true } } },
    });

    /* Hanya akun customer */
    if (!user || user.role !== "USER") {
      return NextResponse.json(
        { error: "Customer tidak ditemukan" },
        { status: 404 },
      );
    }

    /* Jaga riwayat pembayaran */
    if (user._count.payments > 0) {
      return NextResponse.json(
        {
          error: "Customer sudah punya riwayat pembayaran, tidak bisa dihapus",
        },
        { status: 409 },
      );
    }

    /* Hapus website lalu akun */
    await prisma.$transaction([
      prisma.weddingSite.deleteMany({ where: { userId: id } }),
      prisma.user.delete({ where: { id } }),
    ]);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Delete user error:", error);
    return NextResponse.json(
      { error: "Gagal menghapus customer" },
      { status: 500 },
    );
  }
}
