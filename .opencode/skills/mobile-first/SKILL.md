---
name: mobile-first
description: Use when coding, reviewing, or fixing any UI/layout in this project (cards, grids, modals, headers, navigation, spacing, typography). Enforces the Mobile-First & PWA strategy from spec (RNF01, RNF04, ADR004). Trigger keywords: mobile-first, mobile primeiro, responsivo, responsividade, card pequeno, layout mobile, tela pequena, touch-friendly, PWA.
---

# Mobile-First UI Convention (Limão.com)

Este projeto é **mobile-first por decisão arquitetural** (RNF01, ADR004 em
`spec/`). O público-alvo é o instalador acessando pelo celular, em obras:
**sempre desenhe para a menor tela primeiro** e só então adicione
_enhancements_ para tablet/desktop.

> **ADR005 (app híbrido):** existe também o cliente `mobile/` (Expo +
> `react-native-webview`) que **carrega esta mesma UI** do `mvp/` via WebView.
> As regras abaixo continuam valendo para toda a UI web — ela é o que o app
> das lojas renderiza. Não crie UI duplicada em `mobile/`; o shell só
> adiciona bridge nativa (deep links, auth, push).

## Regras obrigatórias

1. **Breakpoints = enhancement, não base.**
   - Escreva classes **sem prefixo** para o mobile (base) e use `sm:`/`md:`/`lg:`
     apenas para melhorar telas maiores.
   - NUNCA use `md:flex` ou `lg:grid` como layout principal; eles vêm depois.
   - Usado neste app: `sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4`, onde o
     mobile é 1 coluna por padrão.

2. **Alvos de toque >= 44px** (RNF04 touch-friendly).
   - Botões de ação principais: `h-11 w-11` ou maior.
   - Ícones de categoria/navegação: `h-14 w-14`.
   - Margem/`gap` mínima para evitar toques acidentais.

3. **No máximo 3 cliques até ação** (RNF04): adicionar item ao orçamento deve
   ser direto (botão "+" visível no card), nunca escondido.

4. **Conteúdo primeiro, estilo depois.**
   - Cards de produto: mobile = imagem acima + conteúdo abaixo (stack), texto
     legível (`text-sm`+), preço destacado em `text-base`+.
   - Não use altura fixa (`h-28`); use `min-h-*` para acomodar conteúdo.

5. **Navegação mobile via BottomNav.** O `BottomNav` (`mvp/src/components/layout/BottomNav.tsx`)
   é o menu principal em telas < `md`. Não adicione links de navegação que só
   existem no `TopHeader` (desktop) sem equivalente mobile acessível.

6. **Cardagens de grid:**
   - Mobile: `grid-cols-1` (ou scroll horizontal quando intencional).
   - `sm+`: 2 colunas → `lg`: 3 → `xl`: 4, com `gap-3 sm:gap-4`.

7. **Tipografia responsiva:** use `text-xs sm:text-sm`, `text-sm sm:text-base`
   etc. A base mobile deve ser sempre legível sem zoom.

8. **PWA / performance** (RNF03): evite imagens pesadas, prefira placeholders
   de cor + inicial, e não dependa de internet para ler a listagem base.

## Checklist ao revisar/criar UI

- [ ] Mobile definido primeiro (classes sem prefixo presentes)?
- [ ] Alvos de toque >= 44px?
- [ ] Fluxo de orçamento em <= 3 cliques?
- [ ] Sem altura fixa em cards que exibem texto variável?
- [ ] Navegação acessível no BottomNav (mobile)?
- [ ] Tipografia legível no tamanho base (sem `text-[9px]`/`text-[10px]` para conteúdo essencial)?
- [ ] `overflow` horizontal controlado (sem scroll acidental)?

## Referências do projeto

- `spec/1_requisitos.md` → RNF01 (Mobile First: PWA + app híbrido), RNF04 (Usabilidade)
- `spec/3_adrs.md` → ADR004 (Strategy Mobile-First e PWA), ADR005 (App híbrido Expo + WebView)
- `spec/2_arquitetura.md` → §3 Padrão Arquitetural Mobile-First
- Layout mobile padrão: `mvp/src/app/layout.tsx` (TopHeader + BottomNav)
- Estilo de cards existente: `mvp/src/app/page.tsx`
- App híbrido: `mobile/` (shell Expo que carrega esta UI via WebView)