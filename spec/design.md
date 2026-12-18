# Design System & Guia Visual — Limão.Coom Mobile

Documento de referência visual e de componentes para o aplicativo nativo **Limão.Coom** (`mobile/`), mantendo consistência com a identidade da aplicação web (`mvp/`).

---

## 1. Identidade Visual e Marca

- **Marca:** Limão.Coom
- **Logo oficial:** `mobile/assets/limaocoom.png` (espelhada de `mvp/public/limaocoom.png`).
- **Público e contexto de uso:** instaladores parceiros em campo (obras, clientes, deslocamento). A interface prioriza leitura rápida sob luz forte, contraste alto e alvos de toque confortáveis.
- **Princípio de fluxo (RNF04):** adicionar qualquer produto ao orçamento deve levar no máximo **3 toques**.

---

## 2. Paleta de Cores

Definida em `mobile/src/theme/tokens.ts` (alinhada a `mvp/src/app/globals.css`):

| Token | Hex | Uso recomendado |
|---|---|---|
| `primary` | `#00bf63` | Ações principais, botões de confirmação, foco e marca |
| `primaryForeground` | `#ffffff` | Texto/ícone sobre `primary` |
| `whatsapp` | `#25D366` | Exclusivo para CTAs de envio/contato via WhatsApp |
| `whatsappForeground` | `#ffffff` | Texto/ícone sobre `whatsapp` |
| `background` | `#ffffff` | Fundo padrão das telas |
| `foreground` | `#1a1a1a` | Texto principal |
| `card` / `cardForeground` | `#ffffff` / `#1a1a1a` | Superfície de cards e texto interno |
| `secondary` / `secondaryForeground` | `#f2f2f2` / `#262626` | Botões e badges secundários |
| `muted` / `mutedForeground` | `#f2f2f2` / `#595959` | Textos de apoio, subtítulos e placeholders |
| `accent` / `accentForeground` | `#ebf9f1` / `#00bf63` | Destaques suaves e badges `success` |
| `destructive` / `destructiveForeground` | `#ef4444` / `#fafafa` | Erros de validação e ações destrutivas |
| `border` / `input` | `#e5e5e5` | Bordas de cards, divisores e campos de formulário |

---

## 3. Tipografia, Espaçamento e Bordas

### Escala Tipográfica (`typography`)
| Token | `fontSize` | `lineHeight` | Uso típico |
|---|---|---|---|
| `xs` | `12` | `16` | Badges, erros de campo, metadados |
| `sm` | `14` | `20` | Descrições, labels, botões médios |
| `base` | `16` | `24` | Inputs, texto corrido, botões grandes |
| `lg` | `18` | `28` | Títulos de card e seções |
| `xl` | `20` | `28` | Títulos de tela |
| `2xl` | `24` | `32` | Cabeçalhos de destaque |

### Espaçamento (`spacing`) e Raios (`radius`)
- **Espaçamento:** `xs: 4`, `sm: 8`, `md: 12`, `lg: 16`, `xl: 24`, `2xl: 32`.
- **Raios de borda:** `sm: 4`, `md: 6`, `lg: 8` (padrão de inputs e botões), `xl: 12` (cards), `2xl: 16`, `full: 9999` (badges/chips).

---

## 4. Componentes Base (`mobile/src/components/ui/`)

Todos os componentes são importados de `@/components/ui`:

1. **`Button`**
   - **Variantes:** `primary`, `secondary`, `outline`, `ghost`, `destructive`, `whatsapp`.
   - **Tamanhos:** `sm`, `md`, `lg`.
   - **Estados:** `loading` (exibe `ActivityIndicator` e bloqueia cliques) e `disabled` (opacidade `0.5`).
2. **`Card`**
   - Composição modular: `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`.
3. **`Input`**
   - Suporta `label` acima do campo e mensagem de `error` inline abaixo (borda `#ef4444` quando há erro).
4. **`Badge`**
   - **Variantes:** `default`, `secondary`, `outline`, `destructive`, `success`.

---

## 5. Arquitetura de Navegação e Telas

O roteamento usa **Expo Router** em `mobile/src/app/`:

- **Grupo `(auth)/`:** telas de `login` e `register` sem barra inferior, com card centralizado e feedback de validação inline.
- **Grupo `(protected)/`:** área logada com **Bottom Tabs** (`Home`, `Search`, `Kits`, `Cart` com contador de itens, `Profile`).
- **Boas práticas obrigatórias:**
  - Envolver telas com `SafeAreaView` (`react-native-safe-area-context`).
  - Sempre prever estados de **loading**, **vazio** e **erro** com opção de tentar novamente.
  - Nunca usar textos fixos fora do i18n: utilizar `t("chave")` de `@/i18n` (`pt-BR` e `en`).
