/* ============================================
   prisma/seed.ts
   SEED SUPER ADMIN & CUSTOMER - RABIKU.COM
   ============================================ */

import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import bcrypt from "bcryptjs";
import "dotenv/config";

/* ============================================
   DATABASE CONNECTION
   ============================================ */
const url =
  process.env.DATABASE_URL ?? "mysql://root:@localhost:3306/rabiku_db";
const { hostname, port, username, password, pathname } = new URL(url);

const adapter = new PrismaMariaDb({
  host: hostname,
  port: Number(port || 3306),
  user: decodeURIComponent(username),
  password: decodeURIComponent(password),
  database: pathname.replace(/^\//, ""),
  connectionLimit: 5,
});

const prisma = new PrismaClient({ adapter });

/* ============================================
   MIGRATION SEEDING
   ============================================ */
async function main() {
  console.log("🌱 Seeding...");

  /* Super Admin */
  const adminPassword = await bcrypt.hash("admin123", 10);
  const admin = await prisma.user.upsert({
    where: { email: "admin@rabiku.com" },
    update: {},
    create: {
      email: "admin@rabiku.com",
      password: adminPassword,
      name: "Super Admin",
      role: "SUPER_ADMIN",
    },
  });
  console.log("✅ Super Admin:", admin.email);

  /* Dummy Customer */
  const customerPassword = await bcrypt.hash("1234", 10);
  const customer = await prisma.user.upsert({
    where: { email: "yusuf@rabiku.com" },
    update: { role: "USER" },
    create: {
      email: "yusuf@rabiku.com",
      password: customerPassword,
      name: "Yusuf",
      role: "USER",
    },
  });
  console.log("✅ Customer:", customer.email);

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
