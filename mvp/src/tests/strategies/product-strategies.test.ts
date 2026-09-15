import {
  CreateProductStrategy,
  UpdateProductStrategy,
} from "@/app/api/products/domain/strategies/product-strategies";

describe("CreateProductStrategy", () => {
  const strategy = new CreateProductStrategy();

  it("should return error when data is null", () => {
    const result = strategy.validate(null);
    expect(result.success).toBe(false);
    expect(result.error).toBe("Dados inválidos");
  });

  it("should return error when data is not an object", () => {
    const result = strategy.validate("string");
    expect(result.success).toBe(false);
    expect(result.error).toBe("Dados inválidos");
  });

  it("should return error when name is missing", () => {
    const result = strategy.validate({ sku: "SKU001", price: 100 });
    expect(result.success).toBe(false);
    expect(result.error).toBe("Nome é obrigatório");
  });

  it("should return error when name is empty string", () => {
    const result = strategy.validate({ name: "  ", sku: "SKU001", price: 100 });
    expect(result.success).toBe(false);
    expect(result.error).toBe("Nome é obrigatório");
  });

  it("should return error when sku is missing", () => {
    const result = strategy.validate({ name: "Produto", price: 100 });
    expect(result.success).toBe(false);
    expect(result.error).toBe("SKU é obrigatório");
  });

  it("should return error when price is missing", () => {
    const result = strategy.validate({ name: "Produto", sku: "SKU001" });
    expect(result.success).toBe(false);
    expect(result.error).toBe("Preço é obrigatório e deve ser um número positivo");
  });

  it("should return error when price is negative", () => {
    const result = strategy.validate({
      name: "Produto",
      sku: "SKU001",
      price: -10,
    });
    expect(result.success).toBe(false);
  });

  it("should return success with valid data", () => {
    const data = {
      name: "Cabo Lan",
      sku: "SKU001",
      price: 150.5,
      description: "Cabo de rede",
      imageUrl: "https://example.com/img.jpg",
      isHighlight: true,
      categoryId: "cat-1",
      categoryName: "Rede",
      specs: { Comprimento: "3m" },
    };

    const result = strategy.validate(data);

    expect(result.success).toBe(true);
    expect(result.data).toEqual({
      name: "Cabo Lan",
      sku: "SKU001",
      price: 150.5,
      description: "Cabo de rede",
      imageUrl: "https://example.com/img.jpg",
      isHighlight: true,
      categoryId: "cat-1",
      categoryName: "Rede",
      specs: { Comprimento: "3m" },
    });
  });

  it("should apply defaults for optional fields", () => {
    const result = strategy.validate({
      name: "Produto",
      sku: "SKU002",
      price: 50,
    });

    expect(result.success).toBe(true);
    expect(result.data?.description).toBe("");
    expect(result.data?.imageUrl).toBe("");
    expect(result.data?.isHighlight).toBe(false);
    expect(result.data?.specs).toEqual({});
  });
});

describe("UpdateProductStrategy", () => {
  const strategy = new UpdateProductStrategy();

  it("should return error when data is null", () => {
    const result = strategy.validate(null);
    expect(result.success).toBe(false);
    expect(result.error).toBe("Dados inválidos");
  });

  it("should return error when id is missing", () => {
    const result = strategy.validate({ name: "Produto" });
    expect(result.success).toBe(false);
    expect(result.error).toBe("ID é obrigatório");
  });

  it("should return error when price is negative", () => {
    const result = strategy.validate({ id: "p-1", price: -5 });
    expect(result.success).toBe(false);
    expect(result.error).toBe("Preço deve ser um número positivo");
  });

  it("should return success with valid update data", () => {
    const result = strategy.validate({
      id: "p-1",
      name: "Produto Atualizado",
      price: 200,
    });

    expect(result.success).toBe(true);
    expect(result.data?.id).toBe("p-1");
    expect(result.data?.name).toBe("Produto Atualizado");
    expect(result.data?.price).toBe(200);
  });

  it("should allow partial updates", () => {
    const result = strategy.validate({ id: "p-1", name: "Novo Nome" });

    expect(result.success).toBe(true);
    expect(result.data?.name).toBe("Novo Nome");
    expect(result.data?.price).toBeUndefined();
  });
});
