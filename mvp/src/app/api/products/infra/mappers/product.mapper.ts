import { ProductDomain } from "../../domain/types/product.types";
import { ProductData } from "@/core/datasources/types";

export function toProductDomain(product: ProductData): ProductDomain {
  return {
    id: product._id || product.id || "",
    name: product.name,
    sku: product.sku,
    price: product.price,
    description: product.description || "",
    imageUrl: product.imageUrl || "",
    isHighlight: product.isHighlight || false,
    categoryId: product.categoryId || "",
    categoryName: product.categoryName,
    specs: product.specs || {},
    createdAt: product.createdAt || new Date(),
    updatedAt: product.updatedAt || new Date(),
  };
}

export function toProductResponseDto(product: ProductDomain) {
  return {
    id: product.id,
    name: product.name,
    sku: product.sku,
    price: product.price,
    description: product.description,
    imageUrl: product.imageUrl,
    isHighlight: product.isHighlight,
    categoryId: product.categoryId,
    categoryName: product.categoryName,
    specs: product.specs,
    createdAt: product.createdAt,
    updatedAt: product.updatedAt,
  };
}

export function toProductDataArray(products: ProductData[]): ProductDomain[] {
  return products.map(toProductDomain);
}
