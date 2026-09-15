import { getDataSource } from "@/core/datasources";
import { CategoryData } from "@/core/datasources/types";
import { CreateCategoryData } from "../../domain/types/category.types";

export async function findAllCategories(): Promise<CategoryData[]> {
  const dataSource = getDataSource();
  return dataSource.getCategories();
}

export async function findCategoryById(id: string): Promise<CategoryData | null> {
  const dataSource = getDataSource();
  return dataSource.getCategoryById(id);
}

export async function findCategoryByName(name: string): Promise<CategoryData | null> {
  const dataSource = getDataSource();
  return dataSource.getCategoryByName(name);
}

export async function createCategory(category: CreateCategoryData): Promise<CategoryData> {
  const dataSource = getDataSource();
  
  if (!dataSource.createCategory) {
    throw new Error("Create category not supported for this data source");
  }
  
  return dataSource.createCategory({
    name: category.name,
    iconName: category.iconName || "",
  });
}
