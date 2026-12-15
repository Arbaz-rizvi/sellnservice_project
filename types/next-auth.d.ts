// eslint-disable-next-line @typescript-eslint/no-unused-vars
import NextAuth, { DefaultSession } from "next-auth";

// Extend the NextAuth types
declare module "next-auth" {
  interface User {
    id: number;
    name: string;
    email: string;
    is_staff: boolean;
    is_superuser: boolean;
    phone_number: string;
    accessToken: string;
    refreshToken: string;
  }

  interface Session {
    user: {
      id: number;
      name: string;
      email: string;
      phone_number: string;
      is_staff: boolean;
      is_superuser: boolean;
    } & DefaultSession["user"];
    accessToken: string;
    refreshToken: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: number;
    name: string;
    email: string;
    phone_number: string;
    is_staff: boolean;
    is_superuser: boolean;
    accessToken: string;
    refreshToken: string;
  }
}
