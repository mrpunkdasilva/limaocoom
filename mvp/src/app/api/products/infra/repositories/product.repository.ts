import { getDataSource } from "@/core/datasources";
import { ProductData } from "@/core/datasources/types";
import { CreateProductData, UpdateProductData } from "../../domain/types/product.types";

export async function findAllProducts(): Promise<ProductData[]> {
  const dataSource = getDataSource();
  return dataSource.getProducts();
}

export async function findProductById(id: string): Promise<ProductData | null> {
  const dataSource = getDataSource();
  return dataSource.getProductById(id);
}

export async function findProductBySku(sku: string): Promise<ProductData | null> {
  const dataSource = getDataSource();
  return dataSource.getProductBySku(sku);
}

export async function searchProducts(query: string, category?: string): Promise<ProductData[]> {
  const dataSource = getDataSource();
  return dataSource.searchProducts(query, category);
}

export async function createProduct(product: CreateProductData): Promise<ProductData> {
  const dataSource = getDataSource();
  
  if (!dataSource.createProduct) {
    throw new Error("Create product not supported for this data source");
  }
  
  return dataSource.createProduct({
    name: product.name,
    sku: product.sku,
    price: product.price,
    description: product.description || "",
    imageUrl: product.imageUrl || "",
    isHighlight: product.isHighlight || false,
    categoryId: product.categoryId,
    categoryName: product.categoryName,
    specs: product.specs || {},
  });
}

export async function updateProduct(id: string, product: UpdateProductData): Promise<ProductData | null> {
  const dataSource = getDataSource();
  
  if (!dataSource.updateProduct) {
    throw new Error("Update product not supported for this data source");
  }
  
  return dataSource.updateProduct(id, product);
}

export async function deleteProduct(id: string): Promise<boolean> {
  const dataSource = getDataSource();
  
  if (!dataSource.deleteProduct) {
    throw new Error("Delete product not supported for this data source");
  }
  
  return dataSource.deleteProduct(id);
}
