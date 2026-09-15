import { ValidationStrategy, ValidationResult } from "./validation.strategy";
import { CreateUserRequestDto, UpdateUserRequestDto, UpdateProfileRequestDto } from "../dto/user-request.dto";

export class CreateUserStrategy implements ValidationStrategy<CreateUserRequestDto> {
  validate(data: unknown): ValidationResult<CreateUserRequestDto> {
    if (!data || typeof data !== "object") {
      return { success: false, error: "Dados inválidos" };
    }

    const dto = data as Record<string, unknown>;

    if (!dto.name || typeof dto.name !== "string" || dto.name.trim().length === 0) {
      return { success: false, error: "Nome é obrigatório" };
    }

    if (!dto.email || typeof dto.email !== "string" || dto.email.trim().length === 0) {
      return { success: false, error: "Email é obrigatório" };
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(dto.email as string)) {
      return { success: false, error: "Email inválido" };
    }

    if (!dto.password || typeof dto.password !== "string") {
      return { success: false, error: "Senha é obrigatória" };
    }

    if ((dto.password as string).length < 6) {
      return { success: false, error: "A senha deve ter no mínimo 6 caracteres" };
    }

    if (dto.role !== undefined && dto.role !== null) {
      if (!["installer", "admin"].includes(dto.role as string)) {
        return { success: false, error: "Role inválida. Use 'installer' ou 'admin'" };
      }
    }

    return {
      success: true,
      data: {
        name: (dto.name as string).trim(),
        email: (dto.email as string).toLowerCase().trim(),
        password: dto.password as string,
        role: (dto.role as "installer" | "admin") || "installer",
        company: (dto.company as string) || "",
        phone: (dto.phone as string) || "",
        cnpj: (dto.cnpj as string) || "",
        image: (dto.image as string) || "",
      },
    };
  }
}

export class UpdateUserStrategy implements ValidationStrategy<UpdateUserRequestDto> {
  validate(data: unknown): ValidationResult<UpdateUserRequestDto> {
    if (!data || typeof data !== "object") {
      return { success: false, error: "Dados inválidos" };
    }

    const dto = data as Record<string, unknown>;

    if (!dto.id || typeof dto.id !== "string") {
      return { success: false, error: "ID é obrigatório" };
    }

    if (dto.email !== undefined && dto.email !== null) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(dto.email as string)) {
        return { success: false, error: "Email inválido" };
      }
    }

    if (dto.password !== undefined && dto.password !== null) {
      if ((dto.password as string).length < 6) {
        return { success: false, error: "A senha deve ter no mínimo 6 caracteres" };
      }
    }

    if (dto.role !== undefined && dto.role !== null) {
      if (!["installer", "admin"].includes(dto.role as string)) {
        return { success: false, error: "Role inválida. Use 'installer' ou 'admin'" };
      }
    }

    return {
      success: true,
      data: {
        id: dto.id as string,
        name: dto.name as string | undefined,
        email: dto.email ? (dto.email as string).toLowerCase().trim() : undefined,
        password: dto.password as string | undefined,
        role: dto.role as "installer" | "admin" | undefined,
        company: dto.company as string | undefined,
        phone: dto.phone as string | undefined,
        cnpj: dto.cnpj as string | undefined,
        image: dto.image as string | undefined,
      },
    };
  }
}

export class UpdateProfileStrategy implements ValidationStrategy<UpdateProfileRequestDto> {
  validate(data: unknown): ValidationResult<UpdateProfileRequestDto> {
    if (!data || typeof data !== "object") {
      return { success: false, error: "Dados inválidos" };
    }

    const dto = data as Record<string, unknown>;

    if (dto.email !== undefined && dto.email !== null) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(dto.email as string)) {
        return { success: false, error: "Email inválido" };
      }
    }

    if (dto.password !== undefined && dto.password !== null) {
      if ((dto.password as string).length < 6) {
        return { success: false, error: "A senha deve ter no mínimo 6 caracteres" };
      }
    }

    return {
      success: true,
      data: {
        name: dto.name as string | undefined,
        email: dto.email ? (dto.email as string).toLowerCase().trim() : undefined,
        password: dto.password as string | undefined,
        company: dto.company as string | undefined,
        phone: dto.phone as string | undefined,
        cnpj: dto.cnpj as string | undefined,
        image: dto.image as string | undefined,
      },
    };
  }
}
