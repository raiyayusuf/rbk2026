/* ============================================
   prisma/seed.ts
   SEED SUPER ADMIN & CUSTOMER - RABIKU.COM
   ============================================ */

import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaClient } from "../src/generated/prisma/client";
import { createAdapter, isLocalDb } from "../src/lib/db-adapter";

const prisma = new PrismaClient({ adapter: createAdapter() });

/* ============================================
   MIGRATION SEEDING
   ============================================ */
async function main() {
  console.log("🌱 Seeding...");

  /* Password wajib untuk database online */
  const password =
    process.env.SEED_ADMIN_PASSWORD ?? (isLocalDb ? "admin123" : "");
  if (!isLocalDb && password.length < 10) {
    throw new Error("Set SEED_ADMIN_PASSWORD minimal 10 karakter");
  }

  /* Super Admin */
  const admin = await prisma.user.upsert({
    where: { username: "admin" },
    update: {},
    create: {
      username: "admin",
      password: await bcrypt.hash(password, 10),
      name: "Super Admin",
      role: "SUPER_ADMIN",
    },
  });
  console.log("✅ Super Admin:", admin.username);

  /* Customer dummy hanya lokal */
  if (isLocalDb) {
    const customer = await prisma.user.upsert({
      where: { username: "yusuf" },
      update: { role: "USER" },
      create: {
        username: "yusuf",
        password: await bcrypt.hash("1234", 10),
        name: "Yusuf",
        role: "USER",
      },
    });
    console.log("✅ Customer:", customer.username);
  }

  console.log("🌱 Done!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
