export type { ProductData, CategoryData } from "@/core/datasources/types";
export type { CartItem } from "@/infrastructure/store/cart/store";
export type { Quote } from "@/infrastructure/store/quote/store";

export interface UserData {
  _id: string;
  name: string;
  email: string;
  role: "installer" | "admin";
  company?: string;
  phone?: string;
  cnpj?: string;
  image?: string;
}

export interface ExtendedSession {
  user: {
    id: string;
    role: string;
    company?: string;
    phone?: string;
    cnpj?: string;
    name?: string;
    email?: string;
    image?: string;
  };
}
