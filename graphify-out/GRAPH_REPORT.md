# Graph Report - limaocoom  (2026-12-18)

## Corpus Check
- 189 files · ~62,322 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 10 file(s) not represented in the graph (top: (none) 5, .woff 2, .example 1)

## Summary
- 953 nodes · 2111 edges · 68 communities (46 shown, 22 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 16 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- PWA Workbox Service Worker
- Product API Controller & Validation
- Profile MVVM Feature & Form
- Auth & User Service Layer
- Auth, Cart & Catalog Pages
- WhatsApp & Native Bridge Utils
- Shared Product UI Components
- Admin Products & Users Pages
- Tray Commerce API Adapter
- MVP Package Manifest
- Route Loading Skeletons
- Admin Dashboard Overview
- Shadcn UI Component Aliases
- Expo App Configuration
- MVP Runtime Dependencies
- Category API Controller & DTOs
- DataSource Factory & Adapters
- MVP TypeScript Configuration
- MVP Dev & Test Dependencies
- Product Service Layer
- Mobile Native Bridge Handlers
- Hybrid Mobile & Docker Specs
- MongoDB DataSource Adapter
- Expo WebView Shell Entry
- Category Service Layer
- Category & Product Repositories
- DataSource Interface Contract
- Mobile Package Manifest
- Root Layout & Typography
- MVP NPM Scripts
- Categories Hook & Mapping
- Architecture & Quality Specs
- Jest Test Configuration
- Next.js & PWA Config
- Layout Primitives (Flex)
- Mobile Runtime Dependencies
- Mobile NPM Scripts
- MVP ESLint Configuration
- Category Response DTOs
- Product Response DTOs
- User Response DTOs
- i18n Locale Configuration
- Product Search & Debounce Hooks
- Mobile ESLint Configuration
- Mobile Dev Dependencies
- Mobile TypeScript Config
- Protected Layout & BottomNav
- Limao.Coom Brand Logo Asset
- Expo Default App Icon Asset
- Jest Setup & DOM Mocks
- PostCSS Configuration
- Admin Layout & Navigation
- Tailwind Class Merge Utility
- Next.js Pass-Through Middleware
- Tailwind CSS Configuration
- Mermaid Diagram Instructions
- Android Icon Background Asset
- Requirements & pt-BR Locale
- Android Icon Foreground Asset
- Android Monochrome Icon Asset
- Expo Favicon Asset
- Expo Splash Screen Icon Asset
- MVP Next.js Application Doc
- API Route Handlers
- ADR 001 Next.js App Router
- ADR 002 Tailwind & shadcn/ui

## God Nodes (most connected - your core abstractions)
1. `cn()` - 78 edges
2. `Button()` - 40 edges
3. `Card()` - 32 edges
4. `CardContent()` - 32 edges
5. `ProductData` - 31 edges
6. `TrayAdapter` - 30 edges
7. `next` - 25 edges
8. `Badge()` - 25 edges
9. `connectToDatabase()` - 23 edges
10. `CategoryData` - 23 edges

## Surprising Connections (you probably didn't know these)
- `pt-BR Locale Conventions` --conceptually_related_to--> `App Limao.com Requirements Specification`  [INFERRED]
  .opencode/skills/pt-br-locale/SKILL.md → spec/1_requisitos.md
- `Zustand Store Persist Convention` --rationale_for--> `ADR 004: Mobile-First and PWA Strategy`  [INFERRED]
  .opencode/skills/zustand-store/SKILL.md → spec/3_adrs.md
- `Next.js BFF / API Routes` --shares_data_with--> `MongoDB 7 Container (limaocoom-mongo)`  [INFERRED]
  spec/2_arquitetura.md → mvp/docker-compose.yml
- `UseProductSearchReturn` --references--> `ProductData`  [EXTRACTED]
  mvp/src/shared/hooks/use-product-search/index.ts → mvp/src/core/datasources/types.ts
- `CardAction()` --calls--> `cn()`  [EXTRACTED]
  mvp/src/shared/components/ui/card.tsx → mvp/src/core/utils/utils.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Dual-Client Mobile-First Architecture (PWA + Hybrid Expo WebView)** — spec_1_requisitos_rnf01_mobile_first, spec_3_adrs_adr004_mobile_first_pwa, spec_3_adrs_adr005_hybrid_expo_webview, mobile_readme_hybrid_app, spec_2_arquitetura_bff_api [EXTRACTED 1.00]
- **WhatsApp Quote Checkout Flow** — spec_1_requisitos_rf08_whatsapp_integration, spec_3_adrs_adr003_whatsapp_deeplink, spec_4_casos_de_uso_use_cases, mobile_readme_limao_bridge [EXTRACTED 1.00]
- **duo-app Engineering & Quality Standards** — spec_architecture_mvvm_pattern, spec_architecture_clean_arch_api, spec_architecture_zero_div_rule, spec_quality_zero_any_rule, spec_quality_testing_aaa_standard [EXTRACTED 1.00]

## Communities (68 total, 22 thin omitted)

### Community 0 - "PWA Workbox Service Worker"
Cohesion: 0.06
Nodes (25): a, b(), constructor(), deleteCacheAndMetadata(), et, F, G, get() (+17 more)

### Community 1 - "Product API Controller & Validation"
Cohesion: 0.07
Nodes (48): ControllerResponse, createProductController(), deleteProductController(), getProductController(), updateProductController(), CreateProductRequestDto, ProductQueryRequestDto, UpdateProductRequestDto (+40 more)

### Community 2 - "Profile MVVM Feature & Form"
Cohesion: 0.07
Nodes (33): ProfileForm(), ProfileFormProps, menuItems, useProfileForm(), useProfilePage(), Mode, useProfile(), ProfilePage() (+25 more)

### Community 3 - "Auth & User Service Layer"
Cohesion: 0.08
Nodes (33): POST(), createUser(), deleteUser(), getUserByEmail(), getUserById(), getUsers(), updateUser(), CreateUserData (+25 more)

### Community 4 - "Auth, Cart & Catalog Pages"
Cohesion: 0.16
Nodes (33): LoginForm(), LoginPage(), RegisterPage(), InstallerProfile, OrcamentoPage(), categories, Home(), quickSearchTags (+25 more)

### Community 5 - "WhatsApp & Native Bridge Utils"
Cohesion: 0.08
Nodes (33): cn(), buildWhatsAppUrl(), isNativeBridgeAvailable(), LimaoBridge, openWhatsApp(), ADR-0005, Window, Center() (+25 more)

### Community 6 - "Shared Product UI Components"
Cohesion: 0.11
Nodes (19): CategoryBadge(), CategoryBadgeProps, EmptyProducts(), EmptyProductsProps, formatPrice(), PriceDisplay(), PriceDisplayProps, sizeMap (+11 more)

### Community 7 - "Admin Products & Users Pages"
Cohesion: 0.17
Nodes (20): AdminProductsPage(), Category, emptyForm, Product, AdminUsersPage(), emptyForm, User, ProfileEditView() (+12 more)

### Community 9 - "MVP Package Manifest"
Cohesion: 0.08
Nodes (24): eslint, react, @types/react, typescript, name, private, version, eslint-config-next (+16 more)

### Community 10 - "Route Loading Skeletons"
Cohesion: 0.25
Nodes (13): AdminLoading(), AdminProductsLoading(), AdminUsersLoading(), CartLoading(), KitsLoading(), ProductDetailLoading(), ProfileLoading(), ProfileLoadingView() (+5 more)

### Community 11 - "Admin Dashboard Overview"
Cohesion: 0.18
Nodes (16): AdminPage(), ApiProduct, ApiUser, Stats, ProfileCard(), formatCurrency(), ProfileView(), ProductCard() (+8 more)

### Community 12 - "Shadcn UI Component Aliases"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 13 - "Expo App Configuration"
Cohesion: 0.10
Nodes (20): backgroundColor, backgroundImage, foregroundImage, monochromeImage, adaptiveIcon, package, predictiveBackGestureEnabled, expo (+12 more)

### Community 14 - "MVP Runtime Dependencies"
Cohesion: 0.10
Nodes (21): dependencies, @base-ui/react, bcryptjs, class-variance-authority, clsx, dotenv, lucide-react, mongoose (+13 more)

### Community 15 - "Category API Controller & DTOs"
Cohesion: 0.20
Nodes (13): ControllerResponse, createCategoryController(), getAllCategoriesController(), CategoryQueryRequestDto, CreateCategoryRequestDto, UpdateCategoryRequestDto, CreateCategoryStrategy, UpdateCategoryStrategy (+5 more)

### Community 16 - "DataSource Factory & Adapters"
Cohesion: 0.13
Nodes (12): RawMongoCategory, RawMongoProduct, RawMongoCategory, RawMongoProduct, TrayApiResponse, TrayCategory, TrayConfig, TrayProduct (+4 more)

### Community 17 - "MVP TypeScript Configuration"
Cohesion: 0.10
Nodes (20): compilerOptions, allowJs, emitDecoratorMetadata, esModuleInterop, experimentalDecorators, incremental, isolatedModules, jsx (+12 more)

### Community 18 - "MVP Dev & Test Dependencies"
Cohesion: 0.11
Nodes (19): devDependencies, eslint, eslint-config-next, jest, jest-environment-jsdom, postcss, tailwindcss, @testing-library/jest-dom (+11 more)

### Community 19 - "Product Service Layer"
Cohesion: 0.20
Nodes (15): createProduct(), deleteProduct(), getAllProducts(), getProductById(), getProductBySku(), searchProducts(), updateProduct(), CreateProductData (+7 more)

### Community 20 - "Mobile Native Bridge Handlers"
Cohesion: 0.16
Nodes (15): authToken(), getDevice(), handleMessage(), openWhatsapp(), Responder, whatsappUrl(), AuthTokenPayload, BridgeActionType (+7 more)

### Community 21 - "Hybrid Mobile & Docker Specs"
Cohesion: 0.13
Nodes (17): Expo & React Native Mobile Guidelines, Hybrid Mobile App (Expo + WebView), window.limaoBridge Native Bridge, Dev Docker Compose Stack (app, mongo, mongo-express), MongoDB 7 Container (limaocoom-mongo), Production Docker App Service (limaocoom-app), Mobile-First UI Convention (Limao.com), Zustand Store Persist Convention (+9 more)

### Community 22 - "MongoDB DataSource Adapter"
Cohesion: 0.26
Nodes (5): MongoAdapter, toString(), ProductData, UseProductReturn, UseProductsReturn

### Community 23 - "Expo WebView Shell Entry"
Cohesion: 0.17
Nodes (12): App(), styles, mobile_src_bridge_index_handlemessage, AppWebView(), ShellWebView, styles, TypedWebView, ADR-0005 (+4 more)

### Community 24 - "Category Service Layer"
Cohesion: 0.24
Nodes (12): createCategory(), getAllCategories(), getCategoryById(), getCategoryByName(), CategoryDomain, CategoryQueryParams, CreateCategoryData, UpdateCategoryData (+4 more)

### Community 25 - "Category & Product Repositories"
Cohesion: 0.26
Nodes (12): createCategory(), findAllCategories(), findCategoryById(), findCategoryByName(), createProduct(), deleteProduct(), findAllProducts(), findProductById() (+4 more)

### Community 27 - "Mobile Package Manifest"
Cohesion: 0.20
Nodes (9): eslint, react, @types/react, typescript, main, name, private, version (+1 more)

### Community 28 - "Root Layout & Typography"
Cohesion: 0.28
Nodes (7): mvp_src_app_globals, geistMono, geistSans, inter, metadata, RootLayout(), Providers()

### Community 29 - "MVP NPM Scripts"
Cohesion: 0.25
Nodes (8): scripts, build, dev, lint, start, test, test:coverage, test:watch

### Community 31 - "Architecture & Quality Specs"
Cohesion: 0.32
Nodes (8): Clean Architecture API Pattern, duo-app Architecture Spec (MVVM & Clean Architecture), MVVM Page Pattern, Zero div in Pages and Components Rule, OpenAPI 3.0.3 Swagger Documentation Standard, Quality, Testing, Accessibility & OpenAPI Spec, Jest & React Testing Library AAA Standard, Zero any TypeScript Rule

### Community 32 - "Jest Test Configuration"
Cohesion: 0.29
Nodes (6): config, createJestConfig, nextJest, require, jest, ref_node_module

### Community 33 - "Next.js & PWA Config"
Cohesion: 0.29
Nodes (5): nextConfig, withNextIntl, withPWA, next-intl, next-pwa

### Community 34 - "Layout Primitives (Flex)"
Cohesion: 0.29
Nodes (6): alignMap, directionMap, FlexProps, gapMap, justifyMap, wrapMap

### Community 35 - "Mobile Runtime Dependencies"
Cohesion: 0.33
Nodes (6): dependencies, expo, expo-status-bar, react, react-native, react-native-webview

### Community 36 - "Mobile NPM Scripts"
Cohesion: 0.33
Nodes (6): scripts, android, ios, lint, start, web

### Community 37 - "MVP ESLint Configuration"
Cohesion: 0.33
Nodes (5): extends, rules, @typescript-eslint/no-explicit-any, next/core-web-vitals, next/typescript

### Community 38 - "Category Response DTOs"
Cohesion: 0.33
Nodes (5): CategoryErrorResponseDto, CategoryListResponseDto, CategoryMessageResponseDto, CategoryResponseDto, CategorySingleResponseDto

### Community 39 - "Product Response DTOs"
Cohesion: 0.33
Nodes (5): ProductErrorResponseDto, ProductListResponseDto, ProductMessageResponseDto, ProductResponseDto, ProductSingleResponseDto

### Community 40 - "User Response DTOs"
Cohesion: 0.33
Nodes (5): UserErrorResponseDto, UserListResponseDto, UserMessageResponseDto, UserResponseDto, UserSingleResponseDto

### Community 41 - "i18n Locale Configuration"
Cohesion: 0.53
Nodes (4): defaultLocale, Locale, localeNames, locales

### Community 42 - "Product Search & Debounce Hooks"
Cohesion: 0.53
Nodes (3): useDebounce(), useProductSearch(), UseProductSearchReturn

### Community 43 - "Mobile ESLint Configuration"
Cohesion: 0.40
Nodes (4): { defineConfig }, expoConfig, ref_eslint, eslint-config-expo

### Community 44 - "Mobile Dev Dependencies"
Cohesion: 0.40
Nodes (5): devDependencies, eslint, eslint-config-expo, @types/react, typescript

### Community 45 - "Mobile TypeScript Config"
Cohesion: 0.40
Nodes (4): compilerOptions, strict, extends, expo/tsconfig.base

### Community 46 - "Protected Layout & BottomNav"
Cohesion: 0.70
Nodes (3): ProtectedLayout(), BottomNav(), NavItem()

### Community 47 - "Limao.Coom Brand Logo Asset"
Cohesion: 0.50
Nodes (4): Limão.Coom Brand Logo, Anthropomorphic Lime Technician Mascot, Blue Ethernet Cable Coil with RJ45 Connector, Limão.Coom Wordmark (Green and Dark Gray)

### Community 48 - "Expo Default App Icon Asset"
Cohesion: 0.67
Nodes (3): Blue Expo Chevron Logo Mark, Geometric Construction Grid (Concentric Circles and Dashed Axes), Default Expo App Icon (mobile/assets/icon.png)

## Knowledge Gaps
- **294 isolated node(s):** `styles`, `name`, `slug`, `version`, `orientation` (+289 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 352 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **22 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `Auth, Cart & Catalog Pages` to `Jest Test Configuration`, `Product API Controller & Validation`, `Auth & User Service Layer`, `Admin Products & Users Pages`, `MVP Package Manifest`, `i18n Locale Configuration`, `Admin Dashboard Overview`, `Protected Layout & BottomNav`, `Category API Controller & DTOs`, `Admin Layout & Navigation`, `Next.js Pass-Through Middleware`, `Root Entry Page`, `Root Layout & Typography`?**
  _High betweenness centrality (0.169) - this node is a cross-community bridge._
- **Why does `cn()` connect `WhatsApp & Native Bridge Utils` to `Layout Primitives (Flex)`, `Auth, Cart & Catalog Pages`, `Shared Product UI Components`, `Admin Products & Users Pages`, `Route Loading Skeletons`, `Admin Dashboard Overview`, `Tailwind Class Merge Utility`, `Root Layout & Typography`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._
- **Why does `ProductData` connect `MongoDB DataSource Adapter` to `Profile MVVM Feature & Form`, `Auth, Cart & Catalog Pages`, `Tray Commerce API Adapter`, `Product Search & Debounce Hooks`, `DataSource Factory & Adapters`, `Product Service Layer`, `Category & Product Repositories`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._
- **What connects `styles`, `name`, `slug` to the rest of the system?**
  _294 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `PWA Workbox Service Worker` be split into smaller, more focused modules?**
  _Cohesion score 0.05541368743615935 - nodes in this community are weakly interconnected._
- **Should `Product API Controller & Validation` be split into smaller, more focused modules?**
  _Cohesion score 0.06760316066725197 - nodes in this community are weakly interconnected._
- **Should `Profile MVVM Feature & Form` be split into smaller, more focused modules?**
  _Cohesion score 0.06612244897959184 - nodes in this community are weakly interconnected._