/* ============================================
   src/types/next-auth.d.ts
   NEXT-AUTH TYPE EXTENSIONS - RABIKU.COM
   ============================================ */

import { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface User {
    role?: string;
    name?: string;
    username?: string;
  }

  interface Session {
    user: {
      id: string;
      role: string;
      name: string;
      username: string;
    } & DefaultSession["user"];
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    role: string;
    name: string;
    username: string;
  }
}
