/* ============================================
   src/lib/prisma.ts
   PRISMA CLIENT - RABIKU.COM
   ============================================ */

import { PrismaClient } from "@/generated/prisma/client";
import { createAdapter } from "./db-adapter";

/* ============================================
   SINGLETON CLIENT
   ============================================ */
const globalForPrisma = global as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ?? new PrismaClient({ adapter: createAdapter() });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
