# Casos de Uso e User Stories

## 1. Atores
* **Instalador:** Usuário primário, que baixa o app (PWA ou app híbrido nativo, ADR005), navega pelo catálogo e monta o orçamento.
* **Vendedor Limão.Coom:** Recebe o contato e orçamento via WhatsApp.

---

## 2. Casos de Uso (Use Cases)

* **UC01: Autenticar no App**
  * **Ator:** Instalador
  * **Fluxo Principal:** O Instalador insere e-mail e senha, o sistema valida os dados e dá acesso à tela inicial logada.
  
* **UC02: Consultar Catálogo de Produtos**
  * **Ator:** Instalador
  * **Fluxo Principal:** O Instalador abre a categoria "Fibra Óptica". O sistema exibe os produtos listados, destacando especificações e preços à vista/parcelado.
  
* **UC03: Adicionar Produtos ao Orçamento (Carrinho)**
  * **Ator:** Instalador
  * **Fluxo Principal:** Na página do produto, o Instalador clica em "Adicionar ao Orçamento". O sistema atualiza o carrinho.
  
* **UC04: Visualizar Recomendações**
  * **Ator:** Instalador
  * **Fluxo Principal:** Ao visualizar um "Switch KVM", o sistema lista abaixo: "Instaladores também levaram", exibindo Cabos HDMI 2.1 Puros de Fibra Óptica ou racks.
  
* **UC05: Revisar e Enviar Orçamento via WhatsApp**
  * **Ator:** Instalador
  * **Fluxo Principal:** O Instalador acessa a aba "Meu Orçamento". O sistema lista os itens somados. O Instalador clica em "Enviar para Limão via WhatsApp". O app gera o texto com todos itens e quantidades e abre o app do WhatsApp no smartphone com tudo preenchido e direcionado para o número da Limão.Coom.

---

## 3. User Stories (Histórias de Usuário)

* **US01 - Cadastro de Instalador:** 
  * "Como instalador de redes, eu quero criar uma conta com minhas informações profissionais para manter um registro das minhas cotações junto à Limão.Coom."
* **US02 - Navegação Mobile:** 
  * "Como instalador no local da obra, eu quero visualizar um catálogo amigável e limpo na tela do meu celular para conseguir encontrar componentes de hardware agilmente."
* **US03 - Lista de Orçamento:** 
  * "Como instalador montando uma infraestrutura audiovisual, eu quero ir selecionando produtos e agrupá-los em uma lista de orçamento provisória, para ver o custo total antes de repassar ao meu cliente."
* **US04 - Inteligência no Cross-Sell:** 
  * "Como instalador com pressa, eu gostaria que o aplicativo me sugerisse os chicotes/patch-cords compatíveis com o Switch que acabei de adicionar, para que eu não esqueça itens na composição técnica."
* **US05 - Integração Direta pelo Wpp:** 
  * "Como parceiro da Limão, eu quero apertar um único botão que gere uma mensagem detalhada formatada com todos os produtos do meu carrinho e abra diretamente no WhatsApp, para que eu não precise copiar/colar itens e negociar os 5% de desconto via Pix rapidamente presencialmente com o meu vendedor de confiança."
