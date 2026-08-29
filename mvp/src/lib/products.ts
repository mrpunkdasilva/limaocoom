export interface Product {
  id: string;
  name: string;
  sku: string;
  price: number;
  description: string;
  category: string;
  badge?: string;
  specifications: { key: string; value: string }[];
  recommendations: string[]; // Product IDs of recommended items
}

export interface ProjectKit {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  badge: string;
  iconName: string;
  items: { productId: string; quantity: number }[];
  discountPercentage: number;
}

export const PRODUCTS_DATA: Product[] = [
  {
    id: "p1",
    name: "Cabo Lan Furukawa SohoPlus U/UTP Cat.6 Azul (305m)",
    sku: "SOHO-CAT6",
    price: 1518.10,
    category: "Cabos",
    badge: "100% Cobre",
    description: "Cabo de rede Furukawa SohoPlus Cat.6 U/UTP de alta performance de transmissão para cabeamento estruturado e redes de dados corporativas.",
    specifications: [
      { key: "Categoria", value: "Cat.6 U/UTP" },
      { key: "Embalagem", value: "Caixa 305 metros" },
      { key: "Condutor", value: "24AWG 100% Cobre" },
      { key: "Capa", value: "CMX Azul" },
      { key: "Fabricante", value: "Furukawa" }
    ],
    recommendations: ["p3", "p4"]
  },
  {
    id: "p2",
    name: "Bobina Fibra 12FO ASU 80 WEC 3KM",
    sku: "BOB-12FO-ASU",
    price: 1483.17,
    category: "Fibra Óptica",
    badge: "Autosustentado",
    description: "Cabo óptico autosustentado ASU 80 para instalações aéreas de backbone e provedores de internet (ISP) em vãos de até 80 metros.",
    specifications: [
      { key: "Fibras", value: "12 Fibras Monomodo G.652D" },
      { key: "Vão Máximo", value: "80 Metros" },
      { key: "Comprimento", value: "Bobina 3.000m (3KM)" },
      { key: "Proteção", value: "Anti-UV / Duto e Aéreo" }
    ],
    recommendations: ["p1", "p5"]
  },
  {
    id: "p3",
    name: "Cabo HDMI 2.0 Fibra Óptica 4K 10 Metros",
    sku: "HDMI-FIBRA-10M",
    price: 165.00,
    category: "A/V",
    badge: "Ultra HD 4K",
    description: "Cabo HDMI Híbrido com transmissão por Fibra Óptica ativada. Suporta sinal 4K@60Hz sem perda de qualidade ou interferência eletromagnética em longas distâncias.",
    specifications: [
      { key: "Padrão", value: "HDMI 2.0 (18 Gbps)" },
      { key: "Resolução", value: "4K @ 60Hz Ultra HD" },
      { key: "Comprimento", value: "10 Metros" },
      { key: "Tecnologia", value: "Optoeletrônica Híbrida" }
    ],
    recommendations: ["p1", "p2"]
  },
  {
    id: "p4",
    name: "Switch Gigabit 8 Portas PoE+ Gerenciável",
    sku: "SW-GB-8POE",
    price: 649.90,
    category: "Redes/AP",
    badge: "PoE+ Ativo",
    description: "Switch Gigabit com 8 portas Power over Ethernet (PoE+) ideal para alimentações de Access Points, câmeras IP e telefonia VoIP sem necessidade de fontes externas.",
    specifications: [
      { key: "Portas", value: "8 Gigabit RJ45 PoE+" },
      { key: "Budget PoE", value: "120W Total" },
      { key: "Gerenciamento", value: "L2 Web Managed" }
    ],
    recommendations: ["p1"]
  },
  {
    id: "p5",
    name: "DIO Distribuidor Interno Óptico 24FO Conectorizado",
    sku: "DIO-24FO-ST",
    price: 489.00,
    category: "Fibra Óptica",
    badge: "Infra Completa",
    description: "Distribuidor Interno Óptico de 19 polegadas (1U) para acomodação e fusão de até 24 fibras ópticas em racks e gabinetes de telecomunicações.",
    specifications: [
      { key: "Capacidade", value: "24 Fibras (1U)" },
      { key: "Padrão", value: "Rack 19 polegadas" },
      { key: "Acessórios", value: "Bandejas e Protetores inclusos" }
    ],
    recommendations: ["p2"]
  }
];

export const PROJECT_KITS: ProjectKit[] = [
  {
    id: "k1",
    title: "Kit Passagem de Fibra Aérea",
    subtitle: "Solução completa para infraestrutura de link de backbone óptico.",
    category: "Fibra Óptica",
    badge: "Combo Obra",
    iconName: "Cable",
    items: [
      { productId: "p2", quantity: 1 },
      { productId: "p5", quantity: 1 }
    ],
    discountPercentage: 5
  },
  {
    id: "k2",
    title: "Kit Rede Gigabit & Alimentação PoE",
    subtitle: "Tudo o que você precisa para estruturar a rede interna e alimentações.",
    category: "Cabeamento & Redes",
    badge: "Mais Vendido",
    iconName: "Router",
    items: [
      { productId: "p1", quantity: 1 },
      { productId: "p4", quantity: 1 }
    ],
    discountPercentage: 5
  },
  {
    id: "k3",
    title: "Kit Infra Audiovisual 4K Pro",
    subtitle: "Transmissão sem perdas para auditórios, salas de reunião e projetos A/V.",
    category: "Audiovisual",
    badge: "Alta Performance",
    iconName: "MonitorSpeaker",
    items: [
      { productId: "p3", quantity: 2 },
      { productId: "p1", quantity: 1 }
    ],
    discountPercentage: 5
  }
];
