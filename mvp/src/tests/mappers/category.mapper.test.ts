import {
  toCategoryDomain,
  toCategoryResponseDto,
  toCategoryDataArray,
} from "@/app/api/categories/infra/mappers/category.mapper";
import { CategoryData } from "@/core/datasources/types";

const mockCategoryData: CategoryData = {
  _id: "507f1f77bcf86cd799439022",
  name: "Rede",
  iconName: "network",
  createdAt: new Date("2026-01-01"),
  updatedAt: new Date("2026-06-01"),
};

describe("toCategoryDomain", () => {
  it("should map CategoryData to CategoryDomain using _id", () => {
    const result = toCategoryDomain(mockCategoryData);

    expect(result.id).toBe("507f1f77bcf86cd799439022");
    expect(result.name).toBe("Rede");
    expect(result.iconName).toBe("network");
    expect(result.createdAt).toEqual(new Date("2026-01-01"));
    expect(result.updatedAt).toEqual(new Date("2026-06-01"));
  });

  it("should fallback to id when _id is not present", () => {
    const data: CategoryData = { id: "fallback-id", name: "Fibra" };
    const result = toCategoryDomain(data);
    expect(result.id).toBe("fallback-id");
  });

  it("should default to empty string when id fields are missing", () => {
    const data: CategoryData = { name: "Fibra" };
    const result = toCategoryDomain(data);
    expect(result.id).toBe("");
  });

  it("should default iconName to empty string", () => {
    const data: CategoryData = { name: "Fibra" };
    const result = toCategoryDomain(data);
    expect(result.iconName).toBe("");
  });

  it("should use current date when createdAt/updatedAt are missing", () => {
    const data: CategoryData = { name: "Fibra" };
    const result = toCategoryDomain(data);
    expect(result.createdAt).toBeInstanceOf(Date);
    expect(result.updatedAt).toBeInstanceOf(Date);
  });
});

describe("toCategoryResponseDto", () => {
  it("should map CategoryDomain to response DTO", () => {
    const domain = toCategoryDomain(mockCategoryData);
    const result = toCategoryResponseDto(domain);

    expect(result.id).toBe(domain.id);
    expect(result.name).toBe(domain.name);
    expect(result.iconName).toBe(domain.iconName);
    expect(result.createdAt).toBe(domain.createdAt);
    expect(result.updatedAt).toBe(domain.updatedAt);
  });
});

describe("toCategoryDataArray", () => {
  it("should map an array of CategoryData to CategoryDomain[]", () => {
    const items: CategoryData[] = [
      mockCategoryData,
      { ...mockCategoryData, _id: "id-2", name: "Fibra" },
    ];

    const result = toCategoryDataArray(items);

    expect(result).toHaveLength(2);
    expect(result[0].name).toBe("Rede");
    expect(result[1].name).toBe("Fibra");
  });

  it("should return empty array for empty input", () => {
    expect(toCategoryDataArray([])).toEqual([]);
  });
});
