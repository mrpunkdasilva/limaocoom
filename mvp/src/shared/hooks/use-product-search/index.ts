import { useCallback, useEffect, useState } from "react";
import { useDebounce } from "@/shared/hooks/use-debounce";
import type { ProductData } from "@/core/datasources";

interface UseProductSearchReturn {
  query: string;
  setQuery: (query: string) => void;
  results: ProductData[];
  isLoading: boolean;
}

export function useProductSearch(): UseProductSearchReturn {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<ProductData[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const debouncedQuery = useDebounce(query, 400);

  const fetchResults = useCallback(async (search: string) => {
    if (!search.trim()) {
      setResults([]);
      return;
    }
    setIsLoading(true);
    try {
      const url = new URL("/api/products", window.location.origin);
      url.searchParams.set("q", search);
      const res = await fetch(url.toString());
      if (res.ok) {
        const data = await res.json();
        setResults(data);
      }
    } catch {
      setResults([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchResults(debouncedQuery);
  }, [debouncedQuery, fetchResults]);

  return { query, setQuery, results, isLoading };
}
