---
name: pt-br-locale
description: Use when formatting prices, numbers, or dates in the UI of this app. Enforces pt-BR locale conventions. Trigger keywords: moeda, R$, BRL, formatCurrency, valor, preço, data, formatar, currency.
---

# pt-BR Locale Conventions (Limão.com)

O público é 100% brasileiro (instaladores). Toda formatação de moeda, número
e data no projeto deve usar o padrão **pt-BR**.

## Moeda

Sempre use `Intl.NumberFormat` com `pt-BR` e `BRL`. Este é o padrão no projeto:

```ts
const formatCurrency = (val: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);
```

- NUNCA concatene manualmente ("R$ " + valor) — o Intl cuida de separador de
  milhar e vírgula decimal.
- NÃO use `toLocaleString()` sem locale explícito; o padrão do ambiente pode
  variar.
- Reutilize o helper local existente em cada página (ele já segue este padrão)
  em vez de criar variações.

## Datas

```ts
new Date().toLocaleDateString("pt-BR")        // dd/mm/yyyy
new Date().toLocaleString("pt-BR", { hour: "2-digit", minute: "2-digit" })
```

- Ao salvar histórico de orçamento (`useQuoteStore`), use `toLocaleDateString("pt-BR")` — padrão já estabelecido em `useQuoteStore.ts:27`.

## Números

- Porcentagens/labels: use `pt-BR` quando exibir números com separador:
  `new Intl.NumberFormat("pt-BR").format(x)`.

## Referências no projeto

- `mvp/src/app/cart/page.tsx` → `formatCurrency`
- `mvp/src/app/page.tsx` → `formatCurrency`
- `mvp/src/app/product/[id]/page.tsx` → `formatCurrency`
- `mvp/src/app/profile/page.tsx` → `formatCurrency`
- `mvp/src/store/useQuoteStore.ts` → datas `pt-BR`