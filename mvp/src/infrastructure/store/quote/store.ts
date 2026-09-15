import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface Quote {
  id: string;
  title: string;
  createdAt: string;
  total: number;
  status: "sent" | "draft" | "approved";
  itemsCount: number;
  items: { name: string; quantity: number; price: number }[];
}

interface QuoteStore {
  quotes: Quote[];
  addQuote: (quote: Omit<Quote, "id" | "createdAt">) => void;
  deleteQuote: (id: string) => void;
}

export const useQuoteStore = create<QuoteStore>()(
  persist(
    (set) => ({
      quotes: [
        {
          id: "q-101",
          title: "Instalação Fibra Condomínio Sol",
          createdAt: new Date(Date.now() - 86400000 * 2).toLocaleDateString("pt-BR"),
          total: 2983.17,
          status: "sent",
          itemsCount: 2,
          items: [
            { name: "Cabo Lan Furukawa SohoPlus Cat.6", quantity: 1, price: 1518.10 },
            { name: "Bobina Fibra 12FO ASU 80 WEC 3KM", quantity: 1, price: 1483.17 }
          ]
        }
      ],
      addQuote: (quoteData) => set((state) => ({
        quotes: [
          {
            ...quoteData,
            id: `q-${Date.now().toString().slice(-4)}`,
            createdAt: new Date().toLocaleDateString("pt-BR")
          },
          ...state.quotes
        ]
      })),
      deleteQuote: (id) => set((state) => ({
        quotes: state.quotes.filter((q) => q.id !== id)
      }))
    }),
    { name: "limao-quotes-history" }
  )
);
