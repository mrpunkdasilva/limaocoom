import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type { ImageSourcePropType } from "react-native";
import { MOCK_PRODUCTS, type MockProduct } from "@/data/mockProducts";

export interface CartItem {
  id: string;
  name: string;
  sku: string;
  price: number;
  categoryName: string;
  image: ImageSourcePropType;
  quantity: number;
}

export interface QuoteItem {
  id?: string;
  sku?: string;
  name: string;
  quantity: number;
  price: number;
}

export interface Quote {
  id: string;
  code: string;
  title: string;
  createdAt: string;
  total: number;
  status: "sent" | "draft" | "approved";
  itemsCount: number;
  items: QuoteItem[];
}

export interface InstallerProfile {
  name: string;
  company: string;
  phone: string;
  email: string;
  cnpj: string;
  role: "installer" | "admin";
}

const DEFAULT_PROFILE: InstallerProfile = {
  name: "Carlos Silva",
  company: "Silva Infra & Redes LTDA",
  phone: "(11) 98765-4321",
  email: "carlos@silvainfra.com.br",
  cnpj: "12.345.678/0001-90",
  role: "installer",
};

const INITIAL_QUOTES: Quote[] = [
  {
    id: "q-101",
    code: "#ORC-2026-041",
    title: "Obra Escritório Paulista",
    createdAt: "14/12/2026",
    total: 3410.31,
    status: "sent",
    itemsCount: 3,
    items: [
      { id: "p1", sku: "23400148", name: "Cabo Lan Furukawa SohoPlus Cat.6 305m", quantity: 2, price: 1518.1 },
      { id: "p4", sku: "NET-SW8POE", name: "Switch Gerenciável 8 Portas Gigabit PoE+ 130W", quantity: 1, price: 890.0 },
    ],
  },
  {
    id: "q-102",
    code: "#ORC-2026-039",
    title: "Rack Loja Shopping Morumbi",
    createdAt: "09/12/2026",
    total: 1281.36,
    status: "draft",
    itemsCount: 3,
    items: [
      { id: "p8", sku: "CAB-RJ45-100", name: "Conector RJ45 Cat.6 (100un)", quantity: 2, price: 118.0 },
      { id: "p9", sku: "CAB-PP24-C6", name: "Patch Panel 24 Portas Cat.6", quantity: 1, price: 329.9 },
    ],
  },
  {
    id: "q-103",
    code: "#ORC-2026-034",
    title: "Backbone Galpão Barueri",
    createdAt: "02/12/2026",
    total: 1452.55,
    status: "sent",
    itemsCount: 2,
    items: [
      { id: "p2", sku: "FIB-12FO-3K", name: "Bobina Fibra 12FO ASU 80 WEC 3KM", quantity: 1, price: 1483.17 },
      { id: "p5", sku: "FIB-CTO-16", name: "Caixa de Terminação Óptica CTO 16 Portas SC/APC", quantity: 1, price: 215.5 },
    ],
  },
];

interface AppStateContextValue {
  products: MockProduct[];
  cartItems: CartItem[];
  cartCount: number;
  cartTotal: number;
  addToCart: (product: Pick<MockProduct, "id" | "name" | "sku" | "price" | "categoryName" | "image">, quantity?: number) => void;
  removeFromCart: (id: string) => void;
  updateCartQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  quotes: Quote[];
  addQuote: (quote: Omit<Quote, "id" | "code" | "createdAt">) => string;
  deleteQuote: (id: string) => void;
  profile: InstallerProfile;
  updateProfile: (next: InstallerProfile) => void;
}

const AppStateContext = createContext<AppStateContextValue | null>(null);

/**
 * Provides mocked catalog, cart, quotes, and installer profile state for the mobile app.
 */
export function AppStateProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [quotes, setQuotes] = useState<Quote[]>(INITIAL_QUOTES);
  const [profile, setProfile] = useState<InstallerProfile>(DEFAULT_PROFILE);

  const addToCart = useCallback(
    (
      product: Pick<MockProduct, "id" | "name" | "sku" | "price" | "categoryName" | "image">,
      quantity: number = 1
    ) => {
      if (quantity <= 0) return;
      setCartItems((prev) => {
        const existing = prev.find((item) => item.id === product.id);
        if (existing) {
          return prev.map((item) =>
            item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
          );
        }
        return [
          ...prev,
          {
            id: product.id,
            name: product.name,
            sku: product.sku,
            price: product.price,
            categoryName: product.categoryName,
            image: product.image,
            quantity,
          },
        ];
      });
    },
    []
  );

  const removeFromCart = useCallback((id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const updateCartQuantity = useCallback((id: string, quantity: number) => {
    if (quantity <= 0) {
      setCartItems((prev) => prev.filter((item) => item.id !== id));
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const addQuote = useCallback((quoteData: Omit<Quote, "id" | "code" | "createdAt">) => {
    const suffix = Date.now().toString().slice(-3);
    const code = `#ORC-2026-${suffix}`;
    setQuotes((prev) => [
      {
        ...quoteData,
        id: `q-${Date.now().toString().slice(-4)}`,
        code,
        createdAt: new Date().toLocaleDateString("pt-BR"),
      },
      ...prev,
    ]);
    return code;
  }, []);

  const deleteQuote = useCallback((id: string) => {
    setQuotes((prev) => prev.filter((q) => q.id !== id));
  }, []);

  const updateProfile = useCallback((next: InstallerProfile) => {
    setProfile(next);
  }, []);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const cartTotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems]
  );

  const value = useMemo<AppStateContextValue>(
    () => ({
      products: MOCK_PRODUCTS,
      cartItems,
      cartCount,
      cartTotal,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      quotes,
      addQuote,
      deleteQuote,
      profile,
      updateProfile,
    }),
    [
      cartItems,
      cartCount,
      cartTotal,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      quotes,
      addQuote,
      deleteQuote,
      profile,
      updateProfile,
    ]
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

/**
 * Accesses the shared mocked mobile state.
 */
export function useAppState(): AppStateContextValue {
  const ctx = useContext(AppStateContext);
  if (!ctx) {
    throw new Error("useAppState must be used within AppStateProvider");
  }
  return ctx;
}
