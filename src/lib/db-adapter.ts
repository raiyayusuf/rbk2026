/* ============================================
   src/lib/db-adapter.ts
   ADAPTER DATABASE (XAMPP & TIDB) - RABIKU.COM
   ============================================ */

import { PrismaMariaDb } from "@prisma/adapter-mariadb";

/* ============================================
   DATABASE URL
   ============================================ */
const url = new URL(
  process.env.DATABASE_URL ?? "mysql://root@localhost:3306/rabiku_db",
);

export const isLocalDb = ["localhost", "127.0.0.1"].includes(url.hostname);

/* ============================================
   ADAPTER FACTORY
   ============================================ */
export const createAdapter = () =>
  new PrismaMariaDb({
    host: url.hostname,
    port: Number(url.port || 3306),
    user: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password),
    database: url.pathname.replace(/^\//, ""),
    ssl: !isLocalDb,
    connectTimeout: 10_000,
    connectionLimit: 5,
  });
