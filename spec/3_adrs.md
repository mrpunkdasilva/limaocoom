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
