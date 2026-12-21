/* ============================================
   src/lib/prisma.ts
   PRISMA CLIENT - RABIKU.COM
   ============================================ */

import { PrismaClient } from "@/generated/prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

const globalForPrisma = global as unknown as {
  prisma: PrismaClient | undefined;
};

const createPrismaClient = () => {
  //    Baca koneksi dari DATABASE_URL (format: mysql://user:pass@host:port/db)
  //    Fallback localhost cuma buat dev lokal.
  const url = process.env.DATABASE_URL ?? "mysql://root@localhost:3306/rabiku_db";
  const { hostname, port, username, password, pathname } = new URL(url);

  const adapter = new PrismaMariaDb({
    host: hostname,
    port: Number(port || 3306),
    user: decodeURIComponent(username),
    password: decodeURIComponent(password),
    database: pathname.replace(/^\//, ""),
    connectionLimit: 5,
  });

  return new PrismaClient({ adapter });
};

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;