# Graph Report - limaocoom  (2026-12-18)

## Corpus Check
- 2 files · ~58,000 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1075 nodes · 2337 edges · 68 communities (52 shown, 16 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 30 edges (avg confidence: 0.91)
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
- Root Entry Page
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
5. `react` - 32 edges
6. `ProductData` - 31 edges
7. `TrayAdapter` - 30 edges
8. `Badge()` - 25 edges
9. `next` - 25 edges
10. `CategoryData` - 23 edges

## Surprising Connections (you probably didn't know these)
- `pt-BR Locale Conventions` --conceptually_related_to--> `App Limao.com Requirements Specification`  [INFERRED]
  .opencode/skills/pt-br-locale/SKILL.md → spec/1_requisitos.md
- `Dual-Client Architecture (Web/PWA + Native Mobile)` --references--> `Limão.Coom Native Mobile App (Expo / React Native)`  [INFERRED]
  spec/2_arquitetura.md → mobile/README.md
- `PRD: Limão.Coom Native Mobile App` --conceptually_related_to--> `Limão.Coom Native Mobile App (Expo / React Native)`  [INFERRED]
  spec/prd.md → mobile/README.md
- `ADR 003: WhatsApp Deep Link Integration for Quotes` --rationale_for--> `WhatsApp Deep Linking`  [INFERRED]
  spec/3_adrs.md → mobile/README.md
- `UseProductSearchReturn` --references--> `ProductData`  [EXTRACTED]
  mvp/src/shared/hooks/use-product-search/index.ts → mvp/src/core/datasources/types.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Dual-Client Mobile-First Architecture (PWA + Hybrid Expo WebView)** — spec_1_requisitos_rnf01_mobile_first [EXTRACTED 1.00]
- **duo-app Engineering & Quality Standards** — spec_architecture_mvvm_pattern, spec_architecture_clean_arch_api, spec_architecture_zero_div_rule, spec_quality_zero_any_rule, spec_quality_testing_aaa_standard [EXTRACTED 1.00]
- **WhatsApp Quote Checkout Flow** — spec_1_requisitos_rf08_whatsapp_integration, spec_4_casos_de_uso_use_cases [EXTRACTED 1.00]
- **Limão.Coom Mobile Brand Identity Asset Suite** — mobile_assets_android_icon_background_layer, mobile_assets_android_icon_foreground_layer, mobile_assets_android_icon_monochrome_layer, mobile_assets_favicon_icon, mobile_assets_icon_app_icon, mobile_assets_limaocoom_brand_logo, mobile_assets_splash_icon_graphic [INFERRED 0.95]

## Communities (68 total, 16 thin omitted)

### Community 0 - "PWA Workbox Service Worker"
Cohesion: 0.06
Nodes (25): a, b(), constructor(), deleteCacheAndMetadata(), et, F, G, get() (+17 more)

### Community 1 - "Product API Controller & Validation"
Cohesion: 0.08
Nodes (33): POST(), createUser(), deleteUser(), getUserByEmail(), getUserById(), getUsers(), updateUser(), CreateUserData (+25 more)

### Community 2 - "Profile MVVM Feature & Form"
Cohesion: 0.10
Nodes (30): navItems, LoginForm(), LoginPage(), InstallerProfile, categories, quickSearchTags, PROJECT_KITS, ProjectKit (+22 more)

### Community 3 - "Auth & User Service Layer"
Cohesion: 0.08
Nodes (33): cn(), buildWhatsAppUrl(), openWhatsApp(), CardAction(), CardDescription(), CardHeader(), CardTitle(), Center() (+25 more)

### Community 4 - "Auth, Cart & Catalog Pages"
Cohesion: 0.05
Nodes (38): { defineConfig }, expoConfig, dependencies, expo, expo-constants, expo-linking, expo-router, expo-secure-store (+30 more)

### Community 5 - "WhatsApp & Native Bridge Utils"
Cohesion: 0.09
Nodes (24): ProfileFormProps, menuItems, useProfileForm(), useProfilePage(), Mode, useProfile(), MenuItem, ProfileEditViewProps (+16 more)

### Community 6 - "Shared Product UI Components"
Cohesion: 0.08
Nodes (33): BFF (mvp/src/app/api/*), Limão.Coom Native Mobile App (Expo / React Native), WhatsApp Deep Linking, DataSource Adapter Pattern, Limão.Coom, mobile/ (Native Mobile App), mvp/ (Web, PWA & BFF), NextAuth v5 Authentication (+25 more)

### Community 7 - "Admin Products & Users Pages"
Cohesion: 0.13
Nodes (27): ControllerResponse, createUserController(), deleteUserController(), getProfileController(), getUserByIdController(), getUsersController(), updateProfileController(), updateUserController() (+19 more)

### Community 8 - "Tray Commerce API Adapter"
Cohesion: 0.16
Nodes (24): AdminPage(), ApiProduct, ApiUser, Stats, RegisterPage(), OrcamentoPage(), Home(), KitsPage() (+16 more)

### Community 9 - "MVP Package Manifest"
Cohesion: 0.14
Nodes (21): ControllerResponse, createProductController(), deleteProductController(), getProductController(), updateProductController(), CreateProductRequestDto, ProductQueryRequestDto, UpdateProductRequestDto (+13 more)

### Community 10 - "Route Loading Skeletons"
Cohesion: 0.12
Nodes (20): CategoryBadge(), CategoryBadgeProps, EmptyProducts(), EmptyProductsProps, formatPrice(), PriceDisplay(), PriceDisplayProps, sizeMap (+12 more)

### Community 11 - "Admin Dashboard Overview"
Cohesion: 0.07
Nodes (26): backgroundColor, backgroundImage, foregroundImage, monochromeImage, adaptiveIcon, package, predictiveBackGestureEnabled, expo (+18 more)

### Community 12 - "Shadcn UI Component Aliases"
Cohesion: 0.08
Nodes (23): react, name, private, version, clsx, eslint-config-next, jest-environment-jsdom, next-themes (+15 more)

### Community 13 - "Expo App Configuration"
Cohesion: 0.25
Nodes (13): AdminLoading(), AdminProductsLoading(), AdminUsersLoading(), CartLoading(), KitsLoading(), ProductDetailLoading(), ProfileLoading(), ProfileLoadingView() (+5 more)

### Community 14 - "MVP Runtime Dependencies"
Cohesion: 0.21
Nodes (17): AdminProductsPage(), Category, emptyForm, Product, AdminUsersPage(), emptyForm, User, Dialog() (+9 more)

### Community 15 - "Category API Controller & DTOs"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 16 - "DataSource Factory & Adapters"
Cohesion: 0.10
Nodes (21): dependencies, @base-ui/react, bcryptjs, class-variance-authority, clsx, dotenv, lucide-react, mongoose (+13 more)

### Community 17 - "MVP TypeScript Configuration"
Cohesion: 0.20
Nodes (13): ControllerResponse, createCategoryController(), getAllCategoriesController(), CategoryQueryRequestDto, CreateCategoryRequestDto, UpdateCategoryRequestDto, CreateCategoryStrategy, UpdateCategoryStrategy (+5 more)

### Community 18 - "MVP Dev & Test Dependencies"
Cohesion: 0.23
Nodes (3): TrayAdapter, CategoryData, UseCategoriesReturn

### Community 19 - "Product Service Layer"
Cohesion: 0.10
Nodes (20): compilerOptions, allowJs, emitDecoratorMetadata, esModuleInterop, experimentalDecorators, incremental, isolatedModules, jsx (+12 more)

### Community 20 - "Mobile Native Bridge Handlers"
Cohesion: 0.10
Nodes (20): Android Adaptive Icon Background Layer, Pale Mint-Green Solid Background Fill, Blue Ethernet Cable Coil with RJ45 Connector, Android Adaptive Icon Foreground Layer, Limão.Coom Lime Technician Mascot, Limão.Coom Green and Charcoal Wordmark, Android Adaptive Icon Monochrome Layer, White Lime Technician Mascot Silhouette (+12 more)

### Community 21 - "Hybrid Mobile & Docker Specs"
Cohesion: 0.11
Nodes (19): devDependencies, eslint, eslint-config-next, jest, jest-environment-jsdom, postcss, tailwindcss, @testing-library/jest-dom (+11 more)

### Community 22 - "MongoDB DataSource Adapter"
Cohesion: 0.20
Nodes (15): createProduct(), deleteProduct(), getAllProducts(), getProductById(), getProductBySku(), searchProducts(), updateProduct(), CreateProductData (+7 more)

### Community 23 - "Expo WebView Shell Entry"
Cohesion: 0.14
Nodes (12): RawMongoCategory, RawMongoProduct, RawMongoCategory, RawMongoProduct, TrayApiResponse, TrayCategory, TrayConfig, TrayProduct (+4 more)

### Community 24 - "Category Service Layer"
Cohesion: 0.23
Nodes (12): createCategory(), findAllCategories(), findCategoryById(), findCategoryByName(), createProduct(), deleteProduct(), findAllProducts(), findProductById() (+4 more)

### Community 26 - "DataSource Interface Contract"
Cohesion: 0.14
Nodes (17): (auth)/ Route Group, Badge Component, Button Component, Card Component, Color Palette (mobile/src/theme/tokens.ts), Design System & Guia Visual - Limao.Coom Mobile, Expo Router Navigation (mobile/src/app/), Mandatory i18n via t() (@/i18n) (+9 more)

### Community 27 - "Mobile Package Manifest"
Cohesion: 0.20
Nodes (9): ADR-0006, API_URL, ApiError, apiRequest(), buildUrl(), ApiErrorPayload, RequestOptions, getAuthToken() (+1 more)

### Community 28 - "Root Layout & Typography"
Cohesion: 0.24
Nodes (12): createCategory(), getAllCategories(), getCategoryById(), getCategoryByName(), CategoryDomain, CategoryQueryParams, CreateCategoryData, UpdateCategoryData (+4 more)

### Community 29 - "MVP NPM Scripts"
Cohesion: 0.23
Nodes (5): toString(), ProductData, useProduct(), UseProductReturn, UseProductsReturn

### Community 30 - "Categories Hook & Mapping"
Cohesion: 0.18
Nodes (10): RootLayout(), initLocale(), Locale, messagesByLocale, resolveNestedKey(), t(), mobile_src_i18n_messages_en, mobile_src_i18n_messages_pt_br (+2 more)

### Community 31 - "Architecture & Quality Specs"
Cohesion: 0.36
Nodes (11): HomeScreen(), styles, Badge(), Button(), Card(), CardContent(), CardDescription(), CardFooter() (+3 more)

### Community 32 - "Jest Test Configuration"
Cohesion: 0.21
Nodes (11): BadgeProps, BadgeVariant, styles, variantContainerStyles, variantTextStyles, Input(), InputProps, styles (+3 more)

### Community 33 - "Next.js & PWA Config"
Cohesion: 0.22
Nodes (9): styles, styles, mobile_src_components_ui_index_badge, mobile_src_components_ui_index_button, mobile_src_components_ui_index_card, mobile_src_components_ui_index_cardcontent, mobile_src_components_ui_index_carddescription, mobile_src_components_ui_index_cardheader (+1 more)

### Community 35 - "Mobile Runtime Dependencies"
Cohesion: 0.24
Nodes (5): IndexScreen(), styles, colors, expo-router, react-native

### Community 36 - "Mobile NPM Scripts"
Cohesion: 0.22
Nodes (8): ButtonProps, ButtonSize, ButtonVariant, sizeContainerStyles, sizeTextStyles, styles, variantContainerStyles, variantTextStyles

### Community 37 - "MVP ESLint Configuration"
Cohesion: 0.28
Nodes (7): mvp_src_app_globals, geistMono, geistSans, inter, metadata, RootLayout(), Providers()

### Community 38 - "Category Response DTOs"
Cohesion: 0.36
Nodes (5): mvp_src_infrastructure_store_cart_index_cartitem, mvp_src_infrastructure_store_cart_index_usecartstore, useCartStore, TopHeader(), useCart()

### Community 39 - "Product Response DTOs"
Cohesion: 0.25
Nodes (8): scripts, build, dev, lint, start, test, test:coverage, test:watch

### Community 40 - "User Response DTOs"
Cohesion: 0.32
Nodes (8): Clean Architecture API Pattern, duo-app Architecture Spec (MVVM & Clean Architecture), MVVM Page Pattern, Zero div in Pages and Components Rule, OpenAPI 3.0.3 Swagger Documentation Standard, Quality, Testing, Accessibility & OpenAPI Spec, Jest & React Testing Library AAA Standard, Zero any TypeScript Rule

### Community 41 - "i18n Locale Configuration"
Cohesion: 0.29
Nodes (6): config, createJestConfig, nextJest, require, jest, ref_node_module

### Community 42 - "Product Search & Debounce Hooks"
Cohesion: 0.29
Nodes (5): nextConfig, withNextIntl, withPWA, next-intl, next-pwa

### Community 43 - "Mobile ESLint Configuration"
Cohesion: 0.33
Nodes (5): compilerOptions, paths, strict, extends, expo/tsconfig.base

### Community 44 - "Mobile Dev Dependencies"
Cohesion: 0.33
Nodes (5): extends, rules, @typescript-eslint/no-explicit-any, next/core-web-vitals, next/typescript

### Community 45 - "Mobile TypeScript Config"
Cohesion: 0.33
Nodes (5): CategoryErrorResponseDto, CategoryListResponseDto, CategoryMessageResponseDto, CategoryResponseDto, CategorySingleResponseDto

### Community 46 - "Protected Layout & BottomNav"
Cohesion: 0.33
Nodes (5): ProductErrorResponseDto, ProductListResponseDto, ProductMessageResponseDto, ProductResponseDto, ProductSingleResponseDto

### Community 47 - "Limao.Coom Brand Logo Asset"
Cohesion: 0.33
Nodes (5): UserErrorResponseDto, UserListResponseDto, UserMessageResponseDto, UserResponseDto, UserSingleResponseDto

### Community 48 - "Expo Default App Icon Asset"
Cohesion: 0.33
Nodes (5): CustomUser, JWT, next-auth, next-auth/jwt, Session

### Community 49 - "Jest Setup & DOM Mocks"
Cohesion: 0.53
Nodes (4): defaultLocale, Locale, localeNames, locales

### Community 50 - "PostCSS Configuration"
Cohesion: 0.53
Nodes (3): useDebounce(), useProductSearch(), UseProductSearchReturn

### Community 51 - "Admin Layout & Navigation"
Cohesion: 0.70
Nodes (3): ProtectedLayout(), BottomNav(), NavItem()

### Community 52 - "Tailwind Class Merge Utility"
Cohesion: 0.50
Nodes (4): Limão.Coom Brand Logo, Anthropomorphic Lime Technician Mascot, Blue Ethernet Cable Coil with RJ45 Connector, Limão.Coom Wordmark (Green and Dark Gray)

### Community 53 - "Next.js Pass-Through Middleware"
Cohesion: 0.67
Nodes (3): Dev Docker Compose Stack (app, mongo, mongo-express), MongoDB 7 Container (limaocoom-mongo), Production Docker App Service (limaocoom-app)

## Ambiguous Edges - Review These
- `Database (MongoDB / PostgreSQL)` → `Unified DataSource Adapter (mvp/src/core/datasources/)`  [AMBIGUOUS]
  spec/2_arquitetura.md · relation: conceptually_related_to

## Knowledge Gaps
- **329 isolated node(s):** `RawMongoCategory`, `RawMongoProduct`, `RawMongoCategory`, `RawMongoProduct`, `TrayApiResponse` (+324 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 399 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **16 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Database (MongoDB / PostgreSQL)` and `Unified DataSource Adapter (mvp/src/core/datasources/)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `react` connect `MVP Runtime Dependencies` to `Profile MVVM Feature & Form`, `Mobile Runtime Dependencies`, `Auth, Cart & Catalog Pages`, `WhatsApp & Native Bridge Utils`, `Category Response DTOs`, `Auth & User Service Layer`, `Tray Commerce API Adapter`, `Route Loading Skeletons`, `MVP Dev & Test Dependencies`, `Admin Layout & Navigation`, `PostCSS Configuration`, `MVP NPM Scripts`, `Categories Hook & Mapping`?**
  _High betweenness centrality (0.137) - this node is a cross-community bridge._
- **Why does `next` connect `Profile MVVM Feature & Form` to `Product API Controller & Validation`, `MVP ESLint Configuration`, `Category Response DTOs`, `Admin Products & Users Pages`, `Tray Commerce API Adapter`, `i18n Locale Configuration`, `MVP Package Manifest`, `Shadcn UI Component Aliases`, `MVP TypeScript Configuration`, `Jest Setup & DOM Mocks`, `Admin Layout & Navigation`, `Android Icon Background Asset`?**
  _High betweenness centrality (0.127) - this node is a cross-community bridge._
- **Why does `cn()` connect `Auth & User Service Layer` to `Profile MVVM Feature & Form`, `MVP ESLint Configuration`, `Tray Commerce API Adapter`, `Route Loading Skeletons`, `Shadcn UI Component Aliases`, `Expo App Configuration`, `MVP Runtime Dependencies`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **What connects `RawMongoCategory`, `RawMongoProduct`, `RawMongoCategory` to the rest of the system?**
  _329 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `PWA Workbox Service Worker` be split into smaller, more focused modules?**
  _Cohesion score 0.05541368743615935 - nodes in this community are weakly interconnected._
- **Should `Product API Controller & Validation` be split into smaller, more focused modules?**
  _Cohesion score 0.08333333333333333 - nodes in this community are weakly interconnected._