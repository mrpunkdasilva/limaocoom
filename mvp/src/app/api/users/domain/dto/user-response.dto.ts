export interface UserResponseDto {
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

export interface UserListResponseDto {
  users: UserResponseDto[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

export interface UserSingleResponseDto {
  data: UserResponseDto;
}

export interface UserMessageResponseDto {
  message: string;
  data?: UserResponseDto;
}

export interface UserErrorResponseDto {
  error: string;
}
