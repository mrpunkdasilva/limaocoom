import { useEffect, useState } from "react";
import type { ProductData } from "@/core/datasources";

interface UseProductReturn {
  product: ProductData | null;
  isLoading: boolean;
  error: string | null;
}

export function useProduct(id: string | null): UseProductReturn {
  const [product, setProduct] = useState<ProductData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setProduct(null);
      setIsLoading(false);
      return;
    }

    let cancelled = false;

    async function fetchProduct() {
      setIsLoading(true);
      setError(null);
      try {
        const res = await fetch(`/api/products?id=${id}`);
        if (!res.ok) throw new Error("Produto não encontrado");
        const json = await res.json();
        if (!cancelled) {
          setProduct(json.data ?? null);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Erro desconhecido");
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    fetchProduct();
    return () => { cancelled = true; };
  }, [id]);

  return { product, isLoading, error };
}
