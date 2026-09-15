import { renderHook, act } from "@testing-library/react";
import { useQuote } from "@/shared/hooks/use-quote";
import { useQuoteStore } from "@/infrastructure/store/quote";

beforeEach(() => {
  useQuoteStore.setState({
    quotes: [
      {
        id: "q-101",
        title: "Instalação Fibra",
        createdAt: "01/01/2026",
        total: 2983.17,
        status: "sent",
        itemsCount: 2,
        items: [
          { name: "Cabo Lan", quantity: 1, price: 1518.1 },
          { name: "Bobina Fibra", quantity: 1, price: 1483.17 },
        ],
      },
    ],
  });
});

describe("useQuote", () => {
  const mockQuote = {
    title: "Novo Orçamento",
    total: 500,
    status: "draft" as const,
    itemsCount: 1,
    items: [{ name: "Produto", quantity: 1, price: 500 }],
  };

  it("should return initial quotes", () => {
    const { result } = renderHook(() => useQuote());
    expect(result.current.quotes).toHaveLength(1);
    expect(result.current.quotes[0].id).toBe("q-101");
  });

  it("should add a new quote", () => {
    const { result } = renderHook(() => useQuote());

    act(() => {
      result.current.addQuote(mockQuote);
    });

    expect(result.current.quotes).toHaveLength(2);
    expect(result.current.quotes[0].title).toBe("Novo Orçamento");
    expect(result.current.quotes[0].id).toMatch(/^q-\d{4}$/);
    expect(result.current.quotes[0].createdAt).toBeTruthy();
  });

  it("should delete a quote by id", () => {
    const { result } = renderHook(() => useQuote());

    act(() => {
      result.current.deleteQuote("q-101");
    });

    expect(result.current.quotes).toHaveLength(0);
  });

  it("should get quote by id", () => {
    const { result } = renderHook(() => useQuote());

    const found = result.current.getQuoteById("q-101");
    expect(found).not.toBeNull();
    expect(found?.title).toBe("Instalação Fibra");
  });

  it("should return null for non-existent quote id", () => {
    const { result } = renderHook(() => useQuote());

    const found = result.current.getQuoteById("q-999");
    expect(found).toBeNull();
  });
});
