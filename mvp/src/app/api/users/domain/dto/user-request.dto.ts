export interface CreateUserRequestDto {
  name: string;
  email: string;
  password: string;
  role?: "installer" | "admin";
  company?: string;
  phone?: string;
  cnpj?: string;
  image?: string;
}

export interface UpdateUserRequestDto {
  id: string;
  name?: string;
  email?: string;
  password?: string;
  role?: "installer" | "admin";
  company?: string;
  phone?: string;
  cnpj?: string;
  image?: string;
}

export interface UpdateProfileRequestDto {
  name?: string;
  email?: string;
  password?: string;
  company?: string;
  phone?: string;
  cnpj?: string;
  image?: string;
}

export interface UserQueryRequestDto {
  page?: number;
  limit?: number;
  role?: "installer" | "admin";
  search?: string;
}
