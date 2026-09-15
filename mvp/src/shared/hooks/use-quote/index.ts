import { useCallback, useMemo } from "react";
import { useQuoteStore, type Quote } from "@/infrastructure/store/quote";

export function useQuote() {
  const quotes = useQuoteStore((s) => s.quotes);
  const addQuote = useQuoteStore((s) => s.addQuote);
  const deleteQuote = useQuoteStore((s) => s.deleteQuote);

  const handleAddQuote = useCallback(
    (quote: Omit<Quote, "id" | "createdAt">) => addQuote(quote),
    [addQuote]
  );

  const handleDeleteQuote = useCallback(
    (id: string) => deleteQuote(id),
    [deleteQuote]
  );

  const getQuoteById = useCallback(
    (id: string) => quotes.find((q) => q.id === id) ?? null,
    [quotes]
  );

  return useMemo(
    () => ({
      quotes,
      addQuote: handleAddQuote,
      deleteQuote: handleDeleteQuote,
      getQuoteById,
    }),
    [quotes, handleAddQuote, handleDeleteQuote, getQuoteById]
  );
}
