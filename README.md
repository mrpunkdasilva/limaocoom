# Limão.Coom

Mobile-first B2B platform built for **Limão.Coom** partner installers (networking, fiber optics, structured cabling, and audiovisual infrastructure). Installers can browse the product catalog, build quotes with kits and recommendations, and send formatted orders directly to the store's commercial WhatsApp.

## Repository Structure

```
limaocoom/
├── mvp/           # Web/PWA app and BFF (Next.js App Router + API Routes)
├── mobile/        # Native mobile app (Expo + React Native)
├── spec/          # Requirements, architecture, ADRs, use cases, and PRD
└── graphify-out/  # Repository knowledge graph (report and interactive visualization)
```

### 1. `mvp/` — Web, PWA & BFF
Serves the Web/PWA frontend and the `/api/*` routes consumed by both the browser and the mobile app:

- **Frontend:** Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, shadcn/ui, Zustand, and `next-intl` (`pt-BR` and `en`).
- **Authentication:** NextAuth v5 with credentials and JWT.
- **Data Layer:** `DataSource` adapter pattern in `mvp/src/core/datasources/`, switchable via `DATA_SOURCE` between `mongo` (MongoDB + Mongoose, default) and `tray` (Tray Commerce API).
- **Tests:** Jest + React Testing Library in `mvp/src/tests/`.

### 2. `mobile/` — Native Mobile App
**Expo + React Native (TypeScript)** app that consumes the BFF REST endpoints in `mvp/src/app/api/*` directly (ADR 006 in `spec/3_adrs.md`). See [mobile/README.md](mobile/README.md) for setup details.

### 3. `spec/` — Specifications & Docs
- [spec/prd.md](spec/prd.md) — Native mobile migration PRD
- [spec/1_requisitos.md](spec/1_requisitos.md) — Functional, non-functional, and business rules
- [spec/2_arquitetura.md](spec/2_arquitetura.md) — Architecture and C4 diagrams
- [spec/3_adrs.md](spec/3_adrs.md) — Architectural Decision Records (ADRs 001–006)
- [spec/4_casos_de_uso.md](spec/4_casos_de_uso.md) — Use cases and user stories
- [spec/quality.md](spec/quality.md) — Code quality, typing, and testing standards

---

## Running Locally

### Web / BFF (`mvp/`)

```bash
cd mvp
npm install
cp .env.example .env.local   # configure environment variables (MongoDB, Auth, etc.)
npm run dev
```

Or run with Docker (including MongoDB):

```bash
cd mvp
docker compose up -d
```

Useful commands in `mvp/`:

```bash
npm test         # run Jest test suite
npm run lint     # run ESLint / Next lint
npm run build    # create production build
```

### Mobile App (`mobile/`)

```bash
cd mobile
npm install
echo 'EXPO_PUBLIC_API_URL=http://localhost:3001' > .env
npx expo start
```

Useful commands in `mobile/`:

```bash
npx tsc --noEmit   # TypeScript typecheck
npx expo lint      # run Expo lint
```
