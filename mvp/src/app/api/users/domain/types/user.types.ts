export interface UserDomain {
  id: string;
  name: string;
  email: string;
  role: "installer" | "admin";
  company: string;
  phone: string;
  cnpj: string;
  image: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateUserData {
  name: string;
  email: string;
  password: string;
  role?: "installer" | "admin";
  company?: string;
  phone?: string;
  cnpj?: string;
  image?: string;
}

export interface UpdateUserData {
  name?: string;
  email?: string;
  password?: string;
  role?: "installer" | "admin";
  company?: string;
  phone?: string;
  cnpj?: string;
  image?: string;
}

export interface UserQueryParams {
  page?: number;
  limit?: number;
  role?: "installer" | "admin";
  search?: string;
}

export interface UserPaginationResult {
  users: UserDomain[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}
