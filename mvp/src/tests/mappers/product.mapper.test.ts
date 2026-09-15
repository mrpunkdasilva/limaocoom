import {
  toProductDomain,
  toProductResponseDto,
  toProductDataArray,
} from "@/app/api/products/infra/mappers/product.mapper";
import { ProductData } from "@/core/datasources/types";

const mockProductData: ProductData = {
  _id: "507f1f77bcf86cd799439011",
  name: "Cabo Lan Furukawa",
  sku: "CABO-LAN-001",
  price: 150.5,
  description: "Cabo de rede Cat.6",
  imageUrl: "https://example.com/cabo.jpg",
  isHighlight: true,
  categoryId: "cat-1",
  categoryName: "Rede",
  specs: { Comprimento: "3m" },
  createdAt: new Date("2026-01-01"),
  updatedAt: new Date("2026-06-01"),
};

describe("toProductDomain", () => {
  it("should map ProductData to ProductDomain using _id", () => {
    const result = toProductDomain(mockProductData);

    expect(result.id).toBe("507f1f77bcf86cd799439011");
    expect(result.name).toBe("Cabo Lan Furukawa");
    expect(result.sku).toBe("CABO-LAN-001");
    expect(result.price).toBe(150.5);
    expect(result.description).toBe("Cabo de rede Cat.6");
    expect(result.imageUrl).toBe("https://example.com/cabo.jpg");
    expect(result.isHighlight).toBe(true);
    expect(result.categoryId).toBe("cat-1");
    expect(result.categoryName).toBe("Rede");
    expect(result.specs).toEqual({ Comprimento: "3m" });
  });

  it("should fallback to id when _id is not present", () => {
    const data: ProductData = {
      id: "fallback-id",
      name: "Produto",
      sku: "SKU-001",
      price: 100,
    };

    const result = toProductDomain(data);
    expect(result.id).toBe("fallback-id");
  });

  it("should default to empty string when id fields are missing", () => {
    const data: ProductData = {
      name: "Produto",
      sku: "SKU-001",
      price: 100,
    };

    const result = toProductDomain(data);
    expect(result.id).toBe("");
  });

  it("should apply defaults for optional fields", () => {
    const data: ProductData = {
      name: "Produto",
      sku: "SKU-001",
      price: 100,
    };

    const result = toProductDomain(data);
    expect(result.description).toBe("");
    expect(result.imageUrl).toBe("");
    expect(result.isHighlight).toBe(false);
    expect(result.categoryId).toBe("");
    expect(result.specs).toEqual({});
    expect(result.createdAt).toBeInstanceOf(Date);
    expect(result.updatedAt).toBeInstanceOf(Date);
  });
});

describe("toProductResponseDto", () => {
  it("should map ProductDomain to response DTO", () => {
    const domain = toProductDomain(mockProductData);
    const result = toProductResponseDto(domain);

    expect(result.id).toBe(domain.id);
    expect(result.name).toBe(domain.name);
    expect(result.sku).toBe(domain.sku);
    expect(result.price).toBe(domain.price);
    expect(result.description).toBe(domain.description);
    expect(result.imageUrl).toBe(domain.imageUrl);
    expect(result.isHighlight).toBe(domain.isHighlight);
    expect(result.categoryId).toBe(domain.categoryId);
    expect(result.categoryName).toBe(domain.categoryName);
    expect(result.specs).toEqual(domain.specs);
  });
});

describe("toProductDataArray", () => {
  it("should map an array of ProductData to ProductDomain[]", () => {
    const items: ProductData[] = [
      mockProductData,
      { ...mockProductData, _id: "id-2", name: "Produto 2" },
    ];

    const result = toProductDataArray(items);

    expect(result).toHaveLength(2);
    expect(result[0].name).toBe("Cabo Lan Furukawa");
    expect(result[1].name).toBe("Produto 2");
  });

  it("should return empty array for empty input", () => {
    expect(toProductDataArray([])).toEqual([]);
  });
});
