import { useCallback, useEffect, useState } from "react";
import type { ProductData } from "@/core/datasources";

interface UseProductsParams {
  query?: string;
  category?: string;
}

interface UseProductsReturn {
  products: ProductData[];
  isLoading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useProducts(params?: UseProductsParams): UseProductsReturn {
  const [products, setProducts] = useState<ProductData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const buildUrl = useCallback(() => {
    const url = new URL("/api/products", window.location.origin);
    if (params?.query) url.searchParams.set("q", params.query);
    if (params?.category) url.searchParams.set("category", params.category);
    return url.toString();
  }, [params?.query, params?.category]);

  const fetchProducts = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch(buildUrl());
      if (!res.ok) throw new Error("Erro ao buscar produtos");
      const json = await res.json();
      setProducts(json.data ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro desconhecido");
    } finally {
      setIsLoading(false);
    }
  }, [buildUrl]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return { products, isLoading, error, refetch: fetchProducts };
}
