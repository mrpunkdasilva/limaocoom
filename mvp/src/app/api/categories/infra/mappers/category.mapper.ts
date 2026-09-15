import { CategoryDomain } from "../../domain/types/category.types";
import { CategoryData } from "@/core/datasources/types";

export function toCategoryDomain(category: CategoryData): CategoryDomain {
  return {
    id: category._id || category.id || "",
    name: category.name,
    iconName: category.iconName || "",
    createdAt: category.createdAt || new Date(),
    updatedAt: category.updatedAt || new Date(),
  };
}

export function toCategoryResponseDto(category: CategoryDomain) {
  return {
    id: category.id,
    name: category.name,
    iconName: category.iconName,
    createdAt: category.createdAt,
    updatedAt: category.updatedAt,
  };
}

export function toCategoryDataArray(categories: CategoryData[]): CategoryDomain[] {
  return categories.map(toCategoryDomain);
}
