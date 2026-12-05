# Engenharia de Requisitos: App Limão.com

## 1. Visão Geral do Produto
O aplicativo **Limão.com** é uma ferramenta voltada para instaladores parceiros da loja Limão.Coom (especializada em infraestrutura de redes, fibra óptica e audiovisual). O app tem formato de catálogo em que o instalador pode visualizar produtos, receber recomendações para montagem de infraestruturas, elaborar orçamentos e enviar esses orçamentos diretamente para o WhatsApp comercial da Limão.Coom para fechamento e suporte.

## 2. Requisitos Funcionais (RF)
* **RF01 - Autenticação e Cadastro:** O sistema deve permitir que o instalador crie uma conta e faça login.
* **RF02 - Catálogo de Produtos:** O sistema deve listar todos os produtos disponíveis na loja Limão.Coom, divididos por categorias (Fibra Óptica, Cabeamento Estruturado, Access Point, Switch, DIO, Audiovisual, etc.).
* **RF03 - Busca e Filtros:** O instalador deve poder buscar produtos por nome, marca ou categoria.
* **RF04 - Detalhes do Produto:** O sistema deve exibir detalhes do produto (nome, imagem, preço, especificações técnicas, destaque/lançamento).
* **RF05 - Montador / Carrinho de Orçamento:** O instalador deve ser capaz de adicionar produtos a uma "lista de orçamento".
* **RF06 - Recomendações (Cross-sell/Up-sell):** O sistema deve sugerir produtos complementares (ex: se adicionar um Switch, sugerir Patch Cords ou Racks).
* **RF07 - Geração de Orçamento:** O sistema deve consolidar a lista de produtos em um orçamento com valores totais e descritivos.
* **RF08 - Integração via WhatsApp:** O instalador deve poder enviar o orçamento formatado, via *deep link*, diretamente para o WhatsApp comercial da Limão.Coom.
* **RF09 - Perfil do Instalador:** O sistema deve permitir que o instalador veja seu histórico de orçamentos criados.

## 3. Requisitos Não Funcionais (RNF)
* **RNF01 - Mobile First (Web PWA + App híbrido):** A aplicação deve ser construída prioritariamente para dispositivos móveis. O cliente web é instalável como PWA (ADR004) e existe um app híbrido nativo (Expo + WebView, ADR005) publicado nas lojas, compartilhando a mesma UI web e o mesmo BFF.
* **RNF02 - Tecnologia de Frontend (cliente web):** O cliente web deve utilizar **Next.js**, **Tailwind CSS** e a biblioteca de componentes **shadcn/ui**. O app mobile híbrido (ADR005) reutiliza essa UI via WebView + bridge nativa em `mobile/`.
* **RNF03 - Desempenho:** O catálogo deve carregar rapidamente, com carregamento otimizado de imagens e suporte offline básico para catálogos já acessados (Service Workers do PWA).
* **RNF04 - Usabilidade:** A interface deve ser "touch-friendly", moderna e intuitiva para usuários operacionais (instaladores), com fluxos de no máximo 3 cliques para adicionar itens ao orçamento.
* **RNF05 - Segurança:** As senhas dos usuários devem ser criptografadas, assegurando acesso através de tokens JWT (ou provedor confiável como NextAuth).

## 4. Regras de Negócio (RN)
* **RN01 - Preços e Disponibilidade:** Os preços exibidos no app refletirão os preços padrão, podendo haver indicadores de estoque. Orçamentos gerados não garantem reserva do item até que a venda seja concluída pelo WhatsApp.
* **RN02 - Identificação no WhatsApp:** O link gerado para o WhatsApp deve conter os dados de identificação do Instalador (Nome, Email ou ID) para que o vendedor da Limão.Coom o reconheça imediatamente.
