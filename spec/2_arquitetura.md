# Arquitetura e Diagramas C4

Este documento define a arquitetura técnica baseada na stack **Next.js, Tailwind CSS e shadcn/ui** para o cliente Web/PWA e BFF (`mvp/`), e **React Native + Expo** nativo para o cliente mobile (`mobile/`, ADR 006), ambos consumindo o mesmo BFF.

## 1. Visão Geral da Arquitetura
A aplicação servirá como uma vitrine ágil e um gerador de orçamentos para parceiros (Instaladores B2B). Será construída como uma SSR/SSG Application utilizando o App Router do Next.js. O backend consumirá a API da loja atual (Tray / YesMarketing) ou um banco próprio espelhado para servir apenas o essencial com altíssima velocidade.

## 2. Tecnologias
- **Framework web:** Next.js 14+ (App Router, React server components)
- **Estilização:** Tailwind CSS + shadcn/ui (Radix UI)
- **Ícones:** Lucide React
- **PWA:** `next-pwa` para cache offline de assets e ícone na tela inicial
- **App mobile nativo (ADR 006):** Expo + React Native (TypeScript) em `mobile/` — UI nativa consumindo diretamente `mvp/src/app/api/*` via REST/JSON
- **Hospedagem:** Vercel

## 3. Clientes (Dual-Client)

Dois clientes independentes consumindo o mesmo BFF (`mvp/src/app/api/*`):

```
                        ┌──────────────────────────┐
                        │  Instalador (celular)     │
                        └────────────┬─────────────┘
                 ┌───────────────────┴───────────────────┐
                 ▼                                       ▼
    ┌─────────────────────────┐           ┌─────────────────────────────┐
    │  Web / PWA (mvp/)       │           │  App nativo (mobile/)       │
    │  Next.js + Tailwind     │           │  Expo + React Native        │
    │  ADR 004                │           │  ADR 006                    │
    └────────────┬────────────┘           └──────────────┬──────────────┘
                 │  REST / JSON (cookies ou Bearer JWT)  │
                 └───────────────────┬───────────────────┘
                                     ▼
                        ┌──────────────────────────┐
                        │  BFF / API (mvp/)         │
                        │  Next.js API Routes      │
                        │  + MongoDB / Tray        │
                        └──────────────────────────┘
```

| Cliente | Pasta | Papel | UI |
|---|---|---|---|
| Web / PWA | `mvp/` | Site instalável, SEO, desktop e BFF | Next.js + Tailwind + shadcn |
| App nativo | `mobile/` | Lojas de app, experiência 100% nativa, offline e deep link | React Native + Expo |

---

# Arquitetura do Sistema: Limão.com

## 1. Stack Tecnológica
* **Frontend:** Next.js (App Router), React, Tailwind CSS, shadcn/ui.
* **App mobile:** Expo (React Native + TypeScript) nativo consumindo as rotas REST do BFF (`mobile/`).
* **Backend:** Next.js API Routes atuando como BFF (Backend For Frontend).
* **Banco de Dados:** PostgreSQL (via TypeORM).
* **Hospedagem:** Vercel.
* **PWA:** next-pwa para manifest e Service Workers.

## 2. Diagramas C4 Model (via Mermaid)

### 2.1 C4 - Context
O contexto foca nas interações entre o Instalador, o App Limão.com e os sistemas externos (WhatsApp e potencialmente o ERP/E-commerce da Tray existente).

```mermaid
C4Context
    title Diagrama de Contexto de Sistema - App Limão.com

    Person(instalador, "Instalador / Parceiro", "Usa o aplicativo (PWA ou app híbrido) para checar produtos e montar orçamentos.")
    Person(vendedor_limao, "Vendedor Limão.Coom", "Recebe o orçamento pelo WhatsApp e finaliza a venda.")
    
    System(app_limao, "App Limão.com", "Cliente mobile: PWA (mvp/) e app híbrido Expo+WebView (mobile/) para catálogos, recomendações e criação de orçamentos.")
    
    System_Ext(whatsapp, "WhatsApp", "Plataforma de mensagens.")
    System_Ext(tray_ecommerce, "Limão.Coom E-commerce (Tray)", "Catálogo base de produtos e infraestrutura de APIs da loja matriz.")

    Rel(instalador, app_limao, "Gera orçamentos e consulta produtos", "HTTPS")
    Rel(app_limao, whatsapp, "Redireciona orçamento via Deep Link", "URI")
    Rel(app_limao, tray_ecommerce, "Importa/Sincroniza produtos (via API/Webhooks)", "JSON/HTTPS")
    Rel(whatsapp, vendedor_limao, "Entrega mensagem do orçamento")
```

### 2.2 C4 - Container
Detalhando os contêineres que compõem o sistema do aplicativo.

```mermaid
C4Container
    title Diagrama de Container - App Limão.com

    Person(instalador, "Instalador", "Usuário do App")
    
    Container(pwa_frontend, "Frontend Web/PWA (Next.js)", "React, Tailwind, Shadcn", "UI web instalável (ADR004): catálogo, orçamentos e login.")
    Container(mobile_shell, "App Híbrido (Expo + WebView)", "React Native, react-native-webview", "Shell nativo nas lojas (ADR005) que carrega a UI do pwa_frontend e expõe bridge (WhatsApp, auth, push).")
    Container(api_backend, "BFF / API Routes (Next.js)", "Node.js", "Gerencia autenticação, orçamentos do usuário e proxies para loja.")
    ContainerDb(db, "Database", "PostgreSQL", "Armazena usuários, históricos de orçamento e cache de catálogo.")
    
    System_Ext(whatsapp, "WhatsApp API/DeepLink", "Sistema Externo")
    System_Ext(tray, "Tray Commerce API", "Sistema Externo")

    Rel(instalador, pwa_frontend, "Acessa via celular/desktop (Touch/Web)", "HTTPS")
    Rel(instalador, mobile_shell, "Instala e usa o app das lojas", "HTTPS")
    Rel(mobile_shell, pwa_frontend, "Carrega a UI existente dentro da WebView", "HTTPS")
    Rel(mobile_shell, whatsapp, "Abre WhatsApp via bridge nativa", "Protocolo de OS")
    Rel(pwa_frontend, api_backend, "Faz requisições e ações", "JSON/HTTPS")
    Rel(mobile_shell, api_backend, "Ações via bridge/URL da UI", "JSON/HTTPS")
    Rel(api_backend, db, "Lê e escreve dados", "TCP")
    Rel(pwa_frontend, whatsapp, "Envia mensagem texto (whatsapp://send)", "Protocolo de OS")
    Rel(api_backend, tray, "Consulta produtos e preços", "REST/JSON")
```

## 3. Padrão Arquitetural Mobile-First
* **Responsividade Extrema:** Aplicação desenhada para telas pequenas ($< 768px$), utilizando bottom navigation bars, full-screen sheets para filtros de catálogo e swipe gestures quando cabível.
* **Offline-Capability:** Service Workers ativados para cache de shell app e catálogo base, permitindo que instaladores em obras (com pouca internet) acessem dados recentes.
* **Comunicação do app nativo (ADR 006):** o cliente em `mobile/` consome diretamente os endpoints em `mvp/src/app/api/*` via HTTP/JSON (com autenticação Bearer/JWT) e abre o WhatsApp nativamente via `Linking.openURL`.
