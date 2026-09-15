import { CategoryDomain, CreateCategoryData } from "../../domain/types/category.types";
import * as categoryRepository from "../../infra/repositories/category.repository";
import { toCategoryDomain, toCategoryDataArray } from "../../infra/mappers/category.mapper";

export async function getAllCategories(): Promise<CategoryDomain[]> {
  const categories = await categoryRepository.findAllCategories();
  return toCategoryDataArray(categories);
}

export async function getCategoryById(id: string): Promise<CategoryDomain | null> {
  const category = await categoryRepository.findCategoryById(id);
  return category ? toCategoryDomain(category) : null;
}

export async function getCategoryByName(name: string): Promise<CategoryDomain | null> {
  const category = await categoryRepository.findCategoryByName(name);
  return category ? toCategoryDomain(category) : null;
}

export async function createCategory(data: CreateCategoryData): Promise<CategoryDomain> {
  const category = await categoryRepository.createCategory(data);
  return toCategoryDomain(category);
}
