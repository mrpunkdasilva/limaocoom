import { useCallback, useMemo } from "react";
import { useCartStore, type CartItem } from "@/infrastructure/store/cart";

export function useCart() {
  const items = useCartStore((s) => s.items);
  const addItem = useCartStore((s) => s.addItem);
  const removeItem = useCartStore((s) => s.removeItem);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const clearCart = useCartStore((s) => s.clearCart);
  const getTotal = useCartStore((s) => s.getTotal);
  const getTotalItems = useCartStore((s) => s.getTotalItems);

  const handleAddItem = useCallback(
    (item: Omit<CartItem, "quantity">) => addItem(item),
    [addItem]
  );

  const handleRemoveItem = useCallback(
    (id: string) => removeItem(id),
    [removeItem]
  );

  const handleUpdateQuantity = useCallback(
    (id: string, quantity: number) => updateQuantity(id, quantity),
    [updateQuantity]
  );

  const handleClearCart = useCallback(() => clearCart(), [clearCart]);

  const total = useMemo(() => getTotal(), [items, getTotal]);
  const totalItems = useMemo(() => getTotalItems(), [items, getTotalItems]);

  return {
    items,
    addItem: handleAddItem,
    removeItem: handleRemoveItem,
    updateQuantity: handleUpdateQuantity,
    clearCart: handleClearCart,
    getTotal: total,
    getTotalItems: totalItems,
  };
}
