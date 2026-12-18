# Architectural Decision Records (ADRs)

## ADR 001: Adoção do Next.js (App Router) como Framework Base
* **Status:** Aceito
* **Contexto:** Precisamos de um framework robusto em React para a criação do aplicativo. Deve suportar SSR (Server-Side Rendering) e SSG para SEO (se aplicável), mas principalmente fornecer facilidade para criação de PWA e desenvolvimento rápido com Server Actions.
* **Decisão:** Utilizaremos o Next.js na versão 14+ com App Router.
* **Consequências:** 
  * Melhoria na performance através de React Server Components.
  * Backend e Frontend no mesmo repositório (Monorepo).
  * Curva de aprendizado caso a equipe não esteja 100% confortável com App Router, sendo mitigada por documentação vasta na comunidade.

## ADR 002: Tailwind CSS em conjunto com shadcn/ui
* **Status:** Aceito
* **Contexto:** Precisamos construir uma interface rápida, limpa e com aparência profissional (mobile-first), mas sem gastar tempo excessivo escrevendo CSS puro.
* **Decisão:** Usaremos Tailwind CSS para estilização utilitária e `shadcn/ui` para componentes acessíveis (Radix UI) e altamente customizáveis, aderindo diretamente ao código fonte.
* **Consequências:** 
  * Velocidade no desenvolvimento UI/UX.
  * Padronização visual da marca Limão.Coom facilmente adaptável (temas customizados).

## ADR 003: Integração via WhatsApp (Deep Link) para Orçamentos
* **Status:** Aceito
* **Contexto:** A loja atual Limão.Coom fecha muitos negócios complexos via WhatsApp (`(11) 3229-3799`). O instalador precisa do orçamento completo, mas muitas vezes ele compra negociando B2B ou pede condições de pagamento no Pix com descontos. 
* **Decisão:** Em vez de construir um gateway de pagamento complexo no app versão 1.0, o fluxo de fechamento/checkout basear-se-á em montar uma string formatada e usar as URIs `wa.me` ou `api.whatsapp.com/send` para redirecionar o usuário diretamente.
* **Consequências:**
  * Reduçao drástica na complexidade do sistema inicial e diminuição do escopo (MVP mais rápido).
  * Diminui atrito com instaladores que já estão acostumados a negociar pelo WhatsApp.

## ADR 004: Strategy Mobile-First e PWA
* **Status:** Aceito
* **Contexto:** Os instaladores acessam o sistema do campo, em clientes, obras ou do carro.
* **Decisão:** O projeto será `mobile-first`. Versões Desktop funcionarão, mas a UI foca no celular. Além disso, utilizaremos `next-pwa` para que o app seja "instalável" (Add to Homescreen).
* **Consequências:**
  * Uso otimizado do espaço, navegação via abas inferiores (BottomNav).
  * Melhor retenção de usuários.

## ADR 005: App mobile híbrido (Expo + WebView) em pasta separada
* **Status:** Substituído pelo ADR 006
* **Contexto:** Queremos presença nas lojas de aplicativos (Google Play / App Store) sem reescrever a UI web já construída no `mvp/`. O ADR004 manteve o PWA como veículo mobile; surge a necessidade de um app instalável com shell nativo (push futuro, deep links, splash), aproveitando o padrão híbrido "web React + WebView + bridge" usado em escala por apps de e-commerce.
* **Decisão:** Criar a pasta `mobile/` (ao lado de `mvp/`) com um shell **React Native + Expo (TypeScript)** que carrega a UI do `mvp/` via `react-native-webview`, acoplada por um **bridge tipado** (deep link WhatsApp, handoff de auth, informações de dispositivo, push no futuro). O `mvp/` (Next.js) continua como web/PWA **e BFF**; o app mobile consome a mesma UI e a mesma API. Uma UI, dois clientes.
* **Consequências:**
  * Reuso de ~95% da UI existente (catálogo, busca, carrinho, orçamento) — sem segunda codebase de telas.
  * Updates de tela sem ciclo de review das lojas (o shell muda pouco; a UI vem do web).
  * Sensação "quase nativa" (suficiente para conteúdo + formulários, que é o caso de uso do app).
  * Apple guideline 4.2 exige valor nativo além de "site em moldura" — o bridge (deep links, push, splash) resolve.
  * O bridge deve trafegar apenas JSON simples (ações/dados); lógica de negócio fica de um lado só.
  * RN puro (UI nativa reescrita) fica como alternativa futura, se surgir necessidade de gestos/animações pesadas.

## ADR 006: Migração do App Mobile para React Native / Expo Nativo (sem WebView)
* **Status:** Aceito (substitui ADR 005)
* **Contexto:** Embora a abordagem híbrida com WebView (ADR 005) tenha permitido validar rapidamente a presença mobile, ela depende de uma ponte JSON (`window.limaoBridge`), apresenta limitações de fluidez nativa, offline e navegação por abas/gestos, além de manter acoplamento com cookies de sessão web.
* **Decisão:** Remover `react-native-webview` e o bridge de `mobile/`, migrando todas as telas e fluxos de usuário do `mvp/` para **React Native + Expo (Expo Router)** nativo em `mobile/`. O `mvp/` permanece como aplicação Web/PWA e **BFF único** (`mvp/src/app/api/*`), expondo contratos REST/JSON (incluindo autenticação Bearer/JWT para o cliente nativo).
* **Consequências:**
  * Experiência 100% nativa (navegação, gestos, armazenamento seguro de token, persistência offline de carrinho/orçamento e deep link direto via `Linking.openURL`).
  * Eliminação da complexidade de manutenção de WebView e ponte `postMessage`/`injectJavaScript`.
  * Necessidade de manter paridade funcional entre as telas web do `mvp/` e as telas nativas do `mobile/`, compartilhando o mesmo BFF e regras de negócio no backend.
