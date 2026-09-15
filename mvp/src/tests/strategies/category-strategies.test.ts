import {
  CreateCategoryStrategy,
  UpdateCategoryStrategy,
} from "@/app/api/categories/domain/strategies/category-strategies";

describe("CreateCategoryStrategy", () => {
  const strategy = new CreateCategoryStrategy();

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
    const result = strategy.validate({ iconName: "star" });
    expect(result.success).toBe(false);
    expect(result.error).toBe("Nome da categoria é obrigatório");
  });

  it("should return error when name is empty string", () => {
    const result = strategy.validate({ name: "  " });
    expect(result.success).toBe(false);
    expect(result.error).toBe("Nome da categoria é obrigatório");
  });

  it("should return success with valid data", () => {
    const result = strategy.validate({ name: "Rede", iconName: "network" });

    expect(result.success).toBe(true);
    expect(result.data).toEqual({ name: "Rede", iconName: "network" });
  });

  it("should default iconName to empty string", () => {
    const result = strategy.validate({ name: "Fibra" });

    expect(result.success).toBe(true);
    expect(result.data?.iconName).toBe("");
  });
});

describe("UpdateCategoryStrategy", () => {
  const strategy = new UpdateCategoryStrategy();

  it("should return error when data is null", () => {
    const result = strategy.validate(null);
    expect(result.success).toBe(false);
    expect(result.error).toBe("Dados inválidos");
  });

  it("should return error when id is missing", () => {
    const result = strategy.validate({ name: "Categoria" });
    expect(result.success).toBe(false);
    expect(result.error).toBe("ID é obrigatório");
  });

  it("should return success with valid update data", () => {
    const result = strategy.validate({
      id: "cat-1",
      name: "Fibra Óptica",
      iconName: "optic",
    });

    expect(result.success).toBe(true);
    expect(result.data?.id).toBe("cat-1");
    expect(result.data?.name).toBe("Fibra Óptica");
    expect(result.data?.iconName).toBe("optic");
  });

  it("should allow partial updates", () => {
    const result = strategy.validate({ id: "cat-1", name: "Nova Categoria" });

    expect(result.success).toBe(true);
    expect(result.data?.name).toBe("Nova Categoria");
    expect(result.data?.iconName).toBeUndefined();
  });
});
