import { ProductDomain, CreateProductData, UpdateProductData } from "../../domain/types/product.types";
import * as productRepository from "../../infra/repositories/product.repository";
import { toProductDomain, toProductDataArray } from "../../infra/mappers/product.mapper";

export async function getAllProducts(): Promise<ProductDomain[]> {
  const products = await productRepository.findAllProducts();
  return toProductDataArray(products);
}

export async function getProductById(id: string): Promise<ProductDomain | null> {
  const product = await productRepository.findProductById(id);
  return product ? toProductDomain(product) : null;
}

export async function getProductBySku(sku: string): Promise<ProductDomain | null> {
  const product = await productRepository.findProductBySku(sku);
  return product ? toProductDomain(product) : null;
}

export async function searchProducts(query: string, category?: string): Promise<ProductDomain[]> {
  const products = await productRepository.searchProducts(query, category);
  return toProductDataArray(products);
}

export async function createProduct(data: CreateProductData): Promise<ProductDomain> {
  const product = await productRepository.createProduct(data);
  return toProductDomain(product);
}

export async function updateProduct(id: string, data: UpdateProductData): Promise<ProductDomain | null> {
  const product = await productRepository.updateProduct(id, data);
  return product ? toProductDomain(product) : null;
}

export async function deleteProduct(id: string): Promise<boolean> {
  return productRepository.deleteProduct(id);
}
