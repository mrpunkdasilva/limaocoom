---
name: zustand-store
description: Use when creating, editing, or reviewing Zustand stores in mvp/src/store, or when persisting state to localStorage in this app. Enforces the project's store conventions. Trigger keywords: zustand, store, persist, localStorage, useCartStore, useQuoteStore, state global, carrinho, orçamento.
---

# Zustand Store Conventions (Limão.com)

As stores do projeto ficam em `mvp/src/store/*.ts` e seguem um padrão fixo:
**Zustand + `persist` middleware** para sobreviver a reload / offline (PWA).

## Estrutura padrão

```ts
import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface MyItem { /* ... */ }

interface MyStore {
  items: MyItem[];
  addItem: (...) => void;
  removeItem: (id: string) => void;
}

export const useMyStore = create<MyStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (data) => set((state) => ({ items: [...state.items, data] })),
      removeItem: (id) => set((state) => ({ items: state.items.filter(i => i.id !== id) })),
    }),
    { name: "limao-<feature>-storage" }   // nome sempre com prefixo `limao-`
  )
);
```

## Regras

1. **Nome da chave de persistência:** sempre `limao-*`. Exemplos existentes:
   - `limao-cart-storage` (`useCartStore.ts`)
   - `limao-quotes-history` (`useQuoteStore.ts`)
   - `limao-installer-profile` (lido na página de perfil, `profile/page.tsx`)

2. **Selectors:** no componente, selecione só o que precisa:
   `const addItem = useCartStore((state) => state.addItem);`

3. **Mutações imutáveis:** use `set((state) => ({ ... }))` com spread — nunca
   mutar arrays/objetos em lugar.

4. **Funções de cálculo:** expor no store usando `get()`:
   `getTotal: () => get().items.reduce(...)`.

5. **Interfaces exportadas:** exporte os tipos (`CartItem`, `Quote`) junto da
   store para reuso nos componentes.

6. **Não coloque componentes dentro de stores.** Stores são estado; UI vai em
   `mvp/src/app` / `mvp/src/components`.

## Referências

- `mvp/src/store/useCartStore.ts`
- `mvp/src/store/useQuoteStore.ts`
- Uso do selector parcial: `mvp/src/app/cart/page.tsx`, `mvp/src/app/page.tsx`