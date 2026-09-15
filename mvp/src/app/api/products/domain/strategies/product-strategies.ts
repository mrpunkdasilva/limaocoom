import { ValidationStrategy, ValidationResult } from "./validation.strategy";
import { CreateProductRequestDto, UpdateProductRequestDto } from "../dto/product-request.dto";

export class CreateProductStrategy implements ValidationStrategy<CreateProductRequestDto> {
  validate(data: unknown): ValidationResult<CreateProductRequestDto> {
    if (!data || typeof data !== "object") {
      return { success: false, error: "Dados inválidos" };
    }

    const dto = data as Record<string, unknown>;

    if (!dto.name || typeof dto.name !== "string" || dto.name.trim().length === 0) {
      return { success: false, error: "Nome é obrigatório" };
    }

    if (!dto.sku || typeof dto.sku !== "string" || dto.sku.trim().length === 0) {
      return { success: false, error: "SKU é obrigatório" };
    }

    if (dto.price === undefined || dto.price === null || typeof dto.price !== "number" || dto.price < 0) {
      return { success: false, error: "Preço é obrigatório e deve ser um número positivo" };
    }

    return {
      success: true,
      data: {
        name: dto.name as string,
        sku: dto.sku as string,
        price: dto.price as number,
        description: (dto.description as string) || "",
        imageUrl: (dto.imageUrl as string) || "",
        isHighlight: (dto.isHighlight as boolean) || false,
        categoryId: dto.categoryId as string | undefined,
        categoryName: dto.categoryName as string | undefined,
        specs: (dto.specs as Record<string, string>) || {},
      },
    };
  }
}

export class UpdateProductStrategy implements ValidationStrategy<UpdateProductRequestDto> {
  validate(data: unknown): ValidationResult<UpdateProductRequestDto> {
    if (!data || typeof data !== "object") {
      return { success: false, error: "Dados inválidos" };
    }

    const dto = data as Record<string, unknown>;

    if (!dto.id || typeof dto.id !== "string") {
      return { success: false, error: "ID é obrigatório" };
    }

    if (dto.price !== undefined && (typeof dto.price !== "number" || dto.price < 0)) {
      return { success: false, error: "Preço deve ser um número positivo" };
    }

    return {
      success: true,
      data: {
        id: dto.id as string,
        name: dto.name as string | undefined,
        sku: dto.sku as string | undefined,
        price: dto.price as number | undefined,
        description: dto.description as string | undefined,
        imageUrl: dto.imageUrl as string | undefined,
        isHighlight: dto.isHighlight as boolean | undefined,
        categoryId: dto.categoryId as string | undefined,
        categoryName: dto.categoryName as string | undefined,
        specs: dto.specs as Record<string, string> | undefined,
      },
    };
  }
}
