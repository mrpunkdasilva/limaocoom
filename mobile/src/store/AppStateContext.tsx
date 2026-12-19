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
  name: string;
  quantity: number;
  price: number;
}

export interface Quote {
  id: string;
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
    title: "Instalação Fibra Condomínio Sol",
    createdAt: new Date(Date.now() - 86400000 * 2).toLocaleDateString("pt-BR"),
    total: 3001.27,
    status: "sent",
    itemsCount: 2,
    items: [
      { name: "Cabo Lan Furukawa SohoPlus Cat.6 305m", quantity: 1, price: 1518.1 },
      { name: "Bobina Fibra 12FO ASU 80 WEC 3KM", quantity: 1, price: 1483.17 },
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
  addQuote: (quote: Omit<Quote, "id" | "createdAt">) => void;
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

  const addQuote = useCallback((quoteData: Omit<Quote, "id" | "createdAt">) => {
    setQuotes((prev) => [
      {
        ...quoteData,
        id: `q-${Date.now().toString().slice(-4)}`,
        createdAt: new Date().toLocaleDateString("pt-BR"),
      },
      ...prev,
    ]);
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
