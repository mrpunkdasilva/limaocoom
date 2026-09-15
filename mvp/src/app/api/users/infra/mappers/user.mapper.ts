import { UserDomain } from "../../domain/types/user.types";
import { IUser } from "@/domain/models/user";

export function toUserDomain(user: IUser): UserDomain {
  return {
    id: user._id?.toString() || "",
    name: user.name,
    email: user.email,
    role: user.role,
    company: user.company || "",
    phone: user.phone || "",
    cnpj: user.cnpj || "",
    image: user.image || "",
    createdAt: user.createdAt || new Date(),
    updatedAt: user.updatedAt || new Date(),
  };
}

export function toUserResponseDto(user: UserDomain) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    company: user.company,
    phone: user.phone,
    cnpj: user.cnpj,
    image: user.image,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
}

export function toUserDataArray(users: IUser[]): UserDomain[] {
  return users.map(toUserDomain);
}
