import { renderHook, act } from "@testing-library/react";
import { useCart } from "@/shared/hooks/use-cart";
import { useCartStore } from "@/infrastructure/store/cart";

beforeEach(() => {
  useCartStore.setState({ items: [] });
});

describe("useCart", () => {
  const mockItem = {
    id: "p-1",
    name: "Cabo Lan Furukawa",
    price: 150.5,
    imageUrl: "https://example.com/image.jpg",
  };

  it("should return empty items initially", () => {
    const { result } = renderHook(() => useCart());
    expect(result.current.items).toEqual([]);
    expect(result.current.getTotal).toBe(0);
    expect(result.current.getTotalItems).toBe(0);
  });

  it("should add item to cart", () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addItem(mockItem);
    });

    expect(result.current.items).toHaveLength(1);
    expect(result.current.items[0]).toEqual({ ...mockItem, quantity: 1 });
    expect(result.current.getTotalItems).toBe(1);
  });

  it("should increment quantity when adding same item", () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addItem(mockItem);
    });
    act(() => {
      result.current.addItem(mockItem);
    });

    expect(result.current.items).toHaveLength(1);
    expect(result.current.items[0].quantity).toBe(2);
    expect(result.current.getTotalItems).toBe(2);
  });

  it("should remove item from cart", () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addItem(mockItem);
    });
    act(() => {
      result.current.removeItem("p-1");
    });

    expect(result.current.items).toHaveLength(0);
  });

  it("should update quantity of item", () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addItem(mockItem);
    });
    act(() => {
      result.current.updateQuantity("p-1", 5);
    });

    expect(result.current.items[0].quantity).toBe(5);
    expect(result.current.getTotalItems).toBe(5);
  });

  it("should calculate total price correctly", () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addItem(mockItem);
    });
    act(() => {
      result.current.updateQuantity("p-1", 3);
    });

    expect(result.current.getTotal).toBeCloseTo(451.5);
  });

  it("should clear cart", () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addItem(mockItem);
    });
    act(() => {
      result.current.clearCart();
    });

    expect(result.current.items).toHaveLength(0);
    expect(result.current.getTotal).toBe(0);
  });

  it("should enforce minimum quantity of 1", () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addItem(mockItem);
    });
    act(() => {
      result.current.updateQuantity("p-1", 0);
    });

    expect(result.current.items[0].quantity).toBe(1);
  });
});
