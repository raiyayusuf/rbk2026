/* ============================================
   src/app/api/admin/users/route.ts
   API ADMIN USERS - RABIKU.COM
   ============================================ */

import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import bcrypt from "bcryptjs";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

/* ============================================
   GUARD: SUPER ADMIN ONLY
   ============================================ */
async function requireSuperAdmin() {
  const session = await getServerSession(authOptions);
  if (!session?.user || session.user.role !== "SUPER_ADMIN") {
    return null;
  }
  return session;
}

/* ============================================
   GET /api/admin/users
   LIST ALL CUSTOMER (USER)
   ============================================ */
export async function GET() {
  const session = await requireSuperAdmin();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const users = await prisma.user.findMany({
    where: { role: "USER" },
    select: {
      id: true,
      username: true,
      name: true,
      role: true,
      createdAt: true,
    },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(users);
}

/* ============================================
   POST /api/admin/users
   CREATE NEW CUSTOMER (USER)
   ============================================ */
export async function POST(req: Request) {
  const session = await requireSuperAdmin();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { username, password, name } = await req.json();

    /* Validate Input */
    if (!username || !password || !name) {
      return NextResponse.json(
        { error: "Username, password, dan nama wajib diisi" },
        { status: 400 },
      );
    }

    if (password.length < 4) {
      return NextResponse.json(
        { error: "Password minimal 4 karakter" },
        { status: 400 },
      );
    }

    /* Check Username Unique */
    const existing = await prisma.user.findUnique({
      where: { username },
    });
    if (existing) {
      return NextResponse.json(
        { error: "Username sudah terdaftar" },
        { status: 409 },
      );
    }

    /* Hash Password */
    const hashedPassword = await bcrypt.hash(password, 10);

    /* Create User */
    const user = await prisma.user.create({
      data: {
        username,
        password: hashedPassword,
        name,
        role: "USER",
      },
      select: {
        id: true,
        username: true,
        name: true,
        role: true,
        createdAt: true,
      },
    });

    return NextResponse.json(user, { status: 201 });
  } catch (error) {
    console.error("Create user error:", error);
    return NextResponse.json({ error: "Gagal membuat user" }, { status: 500 });
  }
}
