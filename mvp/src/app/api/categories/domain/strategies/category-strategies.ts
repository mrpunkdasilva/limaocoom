import { ValidationStrategy, ValidationResult } from "./validation.strategy";
import { CreateCategoryRequestDto, UpdateCategoryRequestDto } from "../dto/category-request.dto";

export class CreateCategoryStrategy implements ValidationStrategy<CreateCategoryRequestDto> {
  validate(data: unknown): ValidationResult<CreateCategoryRequestDto> {
    if (!data || typeof data !== "object") {
      return { success: false, error: "Dados inválidos" };
    }

    const dto = data as Record<string, unknown>;

    if (!dto.name || typeof dto.name !== "string" || dto.name.trim().length === 0) {
      return { success: false, error: "Nome da categoria é obrigatório" };
    }

    return {
      success: true,
      data: {
        name: dto.name as string,
        iconName: (dto.iconName as string) || "",
      },
    };
  }
}

export class UpdateCategoryStrategy implements ValidationStrategy<UpdateCategoryRequestDto> {
  validate(data: unknown): ValidationResult<UpdateCategoryRequestDto> {
    if (!data || typeof data !== "object") {
      return { success: false, error: "Dados inválidos" };
    }

    const dto = data as Record<string, unknown>;

    if (!dto.id || typeof dto.id !== "string") {
      return { success: false, error: "ID é obrigatório" };
    }

    return {
      success: true,
      data: {
        id: dto.id as string,
        name: dto.name as string | undefined,
        iconName: dto.iconName as string | undefined,
      },
    };
  }
}
