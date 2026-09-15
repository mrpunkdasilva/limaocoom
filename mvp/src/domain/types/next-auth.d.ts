import { DefaultSession } from "next-auth";

interface CustomUser {
  id: string;
  role: string;
  company?: string;
  phone?: string;
  cnpj?: string;
}

declare module "next-auth" {
  interface Session {
    user: CustomUser & DefaultSession["user"];
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    role: string;
  }
}
