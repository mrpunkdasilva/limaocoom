import { auth } from "@/core/auth";
import * as productService from "../use-cases/product.service";
import { CreateProductStrategy, UpdateProductStrategy } from "../../domain/strategies/product-strategies";
import { validateWithStrategy } from "../../domain/strategies/validation.strategy";
import { ProductQueryRequestDto } from "../../domain/dto/product-request.dto";

interface ControllerResponse {
  status: number;
  body: Record<string, unknown>;
}

export async function getAllProductsController(): Promise<ControllerResponse> {
  try {
    const products = await productService.getAllProducts();
    return { status: 200, body: { data: products } };
  } catch (error) {
    console.error("Erro ao buscar produtos:", error);
    return { status: 500, body: { error: "Erro interno do servidor" } };
  }
}

export async function getProductController(query: ProductQueryRequestDto): Promise<ControllerResponse> {
  try {
    if (query.id) {
      const product = await productService.getProductById(query.id);
      if (!product) {
        return { status: 404, body: { error: "Produto não encontrado" } };
      }
      return { status: 200, body: { data: product } };
    }

    if (query.sku) {
      const product = await productService.getProductBySku(query.sku);
      if (!product) {
        return { status: 404, body: { error: "Produto não encontrado" } };
      }
      return { status: 200, body: { data: product } };
    }

    if (query.q || query.category) {
      const products = await productService.searchProducts(query.q || "", query.category);
      return { status: 200, body: { data: products } };
    }

    const products = await productService.getAllProducts();
    return { status: 200, body: { data: products } };
  } catch (error) {
    console.error("Erro ao buscar produtos:", error);
    return { status: 500, body: { error: "Erro interno do servidor" } };
  }
}

export async function createProductController(body: unknown): Promise<ControllerResponse> {
  const session = await auth();
  if (!session?.user || session.user.role !== "admin") {
    return { status: 401, body: { error: "Não autorizado" } };
  }

  const validation = validateWithStrategy(new CreateProductStrategy(), body);
  if (!validation.success) {
    return { status: 400, body: { error: validation.error } };
  }

  try {
    const product = await productService.createProduct(validation.data!);
    return { status: 201, body: { message: "Produto criado com sucesso", data: product } };
  } catch (error: unknown) {
    if (error && typeof error === "object" && "message" in error && typeof (error as { message: string }).message === "string" && (error as { message: string }).message.includes("duplicate key") || (error && typeof error === "object" && "code" in error && (error as { code: number }).code === 11000)) {
      return { status: 409, body: { error: "Já existe um produto com este SKU" } };
    }
    console.error("Erro ao criar produto:", error);
    return { status: 500, body: { error: "Erro interno do servidor" } };
  }
}

export async function updateProductController(id: string, body: unknown): Promise<ControllerResponse> {
  const session = await auth();
  if (!session?.user || session.user.role !== "admin") {
    return { status: 401, body: { error: "Não autorizado" } };
  }

  if (!id) {
    return { status: 400, body: { error: "ID do produto é obrigatório" } };
  }

  const validation = validateWithStrategy(new UpdateProductStrategy(), { id, ...body as object });
  if (!validation.success) {
    return { status: 400, body: { error: validation.error } };
  }

  try {
    const product = await productService.updateProduct(id, validation.data!);
    if (!product) {
      return { status: 404, body: { error: "Produto não encontrado" } };
    }
    return { status: 200, body: { message: "Produto atualizado com sucesso", data: product } };
  } catch (error) {
    console.error("Erro ao atualizar produto:", error);
    return { status: 500, body: { error: "Erro interno do servidor" } };
  }
}

export async function deleteProductController(id: string): Promise<ControllerResponse> {
  const session = await auth();
  if (!session?.user || session.user.role !== "admin") {
    return { status: 401, body: { error: "Não autorizado" } };
  }

  if (!id) {
    return { status: 400, body: { error: "ID do produto é obrigatório" } };
  }

  try {
    const deleted = await productService.deleteProduct(id);
    if (!deleted) {
      return { status: 404, body: { error: "Produto não encontrado" } };
    }
    return { status: 200, body: { message: "Produto removido com sucesso" } };
  } catch (error) {
    console.error("Erro ao remover produto:", error);
    return { status: 500, body: { error: "Erro interno do servidor" } };
  }
}
