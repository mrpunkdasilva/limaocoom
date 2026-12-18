# PRD — App Mobile Nativo Limão.Coom

## 1. Visão Geral do Produto
O **Limão.Coom Mobile** é o aplicativo nativo (Android e iOS) voltado para **instaladores parceiros** da loja Limão.Coom (redes, fibra óptica, cabeamento estruturado e audiovisual). O aplicativo permite consultar o catálogo de produtos, montar orçamentos com recomendações técnicas (cross-sell/up-sell) e enviar o pedido formatado diretamente para o WhatsApp comercial da loja.

Com a decisão registrada no **ADR 006** (`spec/3_adrs.md`), o cliente mobile deixa de usar WebView + ponte JSON (ADR 005) e passa a ser um app **100% nativo em React Native + Expo**, consumindo diretamente o BFF existente em `mvp/src/app/api/*`.

---

## 2. Objetivo e Métricas de Sucesso
- **Objetivo:** Entregar a versão nativa completa do app mobile até **fevereiro de 2027** (3 Sprints de desenvolvimento de 2 semanas até `29/01/2027`, com início de fevereiro reservado para QA, builds EAS e publicação nas lojas).
- **Metas:**
  - **Paridade funcional** com os fluxos do instalador no `mvp/` (Login/Cadastro, Home, Busca, Detalhes do Produto, Kits, Carrinho/Orçamento, WhatsApp e Perfil).
  - **Agilidade em campo:** adicionar um item ao orçamento em no máximo **3 toques** (RNF04).
  - **Resiliência offline básica:** persistência local do carrinho/orçamento e cache de catálogo via `AsyncStorage`.
  - **Segurança:** armazenamento de token JWT no dispositivo via `expo-secure-store`.

---

## 3. Escopo

### Dentro do Escopo (App Mobile `mobile/` + BFF `mvp/`)
1. **Fundação & Arquitetura (`#1`, `#2`)**
   - Remoção de `react-native-webview` e `bridge/`.
   - Configuração do **Expo Router**, design system nativo (tokens da marca Limão.Coom), i18n (`pt-BR` e `en`) e cliente HTTP tipado apontando para `EXPO_PUBLIC_API_URL`.
2. **Autenticação e Sessão (`#3`, `#4` — RF01, RNF05)**
   - Suporte a `Authorization: Bearer <token>` nas rotas protegidas do BFF (`mvp/src/app/api/*`) e endpoint de login/token para cliente nativo.
   - Telas nativas de Login e Cadastro com persistência segura de sessão.
3. **Catálogo, Busca e Produto (`#5`, `#6`, `#7` — RF02, RF03, RF04)**
   - Navegação por abas inferiores (`Home`, `Search`, `Kits`, `Cart`, `Profile`).
   - Home com categorias e produtos em destaque.
   - Busca com debounce e filtros por categoria/marca.
   - Detalhes do produto com preço, especificações técnicas, disponibilidade e seletor de quantidade.
4. **Kits, Orçamento e WhatsApp (`#8`, `#9` — RF05, RF06, RF07, RF08, RN01, RN02)**
   - Kits recomendados e sugestões de cross-sell/up-sell.
   - Carrinho de orçamento persistido com Zustand + `AsyncStorage`.
   - Envio do orçamento formatado (com identificação do instalador: nome, e-mail/ID) diretamente via deep link nativo (`Linking.openURL`).
5. **Perfil do Instalador (`#10` — RF09)**
   - Visualização/edição de dados do instalador, histórico de orçamentos e logout.

### Fora do Escopo (nesta entrega)
- **Painel Administrativo (`mvp/src/app/admin/`):** gestão de produtos e usuários permanece apenas no cliente web (`mvp/`).
- **Gateway de pagamento no app:** fechamento e negociação (ex.: desconto via Pix) continuam pelo WhatsApp comercial (ADR 003).

---

## 4. Arquitetura Técnica
- **Cliente Mobile (`mobile/`):** Expo + React Native + TypeScript, Expo Router, Zustand + `AsyncStorage`, `expo-secure-store`, `Linking`.
- **BFF / Backend (`mvp/`):** Next.js App Router (`mvp/src/app/api/*`), MongoDB (Mongoose) / Tray Commerce API (`DATA_SOURCE`), autenticação JWT.
- **Contratos de API consumidos:**
  - `POST /api/auth/register` e fluxo de login JWT mobile
  - `GET /api/categories`
  - `GET /api/products` e `GET /api/products/[id]`
  - `GET/PUT/PATCH /api/users/profile`

---

## 5. Roadmap e Sprints (Scrum — GitHub Project `#23`)

| Sprint | Período | Épicos | Issues | Story Points |
|---|---|---|---|---|
| **Sprint 1** | `2026-12-21` → `2027-01-01` | Architecture & Setup, Authentication | `#1`, `#2`, `#3`, `#4` | 18 pts |
| **Sprint 2** | `2027-01-04` → `2027-01-15` | Catalog & Search | `#5`, `#6`, `#7` | 13 pts |
| **Sprint 3** | `2027-01-18` → `2027-01-29` | Quote & WhatsApp, Profile | `#8`, `#9`, `#10` | 15 pts |
| **Release** | Início de Fev/2027 | QA, EAS Build e Lojas | — | — |

---

## 6. Riscos e Mitigações
- **Autenticação NextAuth (cookies) vs. Mobile (Bearer JWT):** Mitigado na **US-03 (`#3`)** com suporte explícito a Bearer JWT nas rotas de API do `mvp/`.
- **Divergência entre dados do Tray e MongoDB local:** Mitigado mantendo o `DataSource` adapter único no BFF (`mvp/src/core/datasources/`).
- **Prazo até fevereiro:** Sprints fechadas com escopo enxuto (46 pts no total), deixando margem para testes em dispositivo real e submissão nas lojas.
