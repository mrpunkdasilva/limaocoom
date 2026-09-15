import { auth } from "@/core/auth";
import * as categoryService from "../use-cases/category.service";
import { CreateCategoryStrategy } from "../../domain/strategies/category-strategies";
import { validateWithStrategy } from "../../domain/strategies/validation.strategy";

interface ControllerResponse {
  status: number;
  body: Record<string, unknown>;
}

export async function getAllCategoriesController(): Promise<ControllerResponse> {
  try {
    const categories = await categoryService.getAllCategories();
    return { status: 200, body: { data: categories } };
  } catch (error) {
    console.error("Erro ao buscar categorias:", error);
    return { status: 500, body: { error: "Erro interno do servidor" } };
  }
}

export async function createCategoryController(body: unknown): Promise<ControllerResponse> {
  const session = await auth();
  if (!session?.user || session.user.role !== "admin") {
    return { status: 401, body: { error: "Não autorizado" } };
  }

  const validation = validateWithStrategy(new CreateCategoryStrategy(), body);
  if (!validation.success) {
    return { status: 400, body: { error: validation.error } };
  }

  try {
    const category = await categoryService.createCategory(validation.data!);
    return { status: 201, body: { message: "Categoria criada com sucesso", data: category } };
  } catch (error: unknown) {
    if (error && typeof error === "object" && "message" in error && typeof (error as { message: string }).message === "string" && (error as { message: string }).message.includes("duplicate key") || (error && typeof error === "object" && "code" in error && (error as { code: number }).code === 11000)) {
      return { status: 409, body: { error: "Já existe uma categoria com este nome" } };
    }
    console.error("Erro ao criar categoria:", error);
    return { status: 500, body: { error: "Erro interno do servidor" } };
  }
}
