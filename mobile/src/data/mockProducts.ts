import type { ImageSourcePropType } from "react-native";

export interface MockProduct {
  id: string;
  name: string;
  sku: string;
  price: number;
  categoryName: "Fibra Óptica" | "Cabos" | "Redes/AP" | "A/V";
  description: string;
  specs: Record<string, string>;
  image: ImageSourcePropType;
  isHighlight?: boolean;
  inStock: boolean;
}

export const MOCK_PRODUCTS: MockProduct[] = [
  {
    id: "p1",
    name: "Cabo Lan Furukawa SohoPlus Cat.6 305m",
    sku: "23400148",
    price: 1518.1,
    categoryName: "Cabos",
    description:
      "Cabo de rede UTP Cat.6 24AWG 4 pares para cabeamento estruturado horizontal e vertical em projetos corporativos e residenciais.",
    specs: {
      Categoria: "Cat.6 U/UTP",
      Comprimento: "305 metros (Caixa)",
      Condutor: "Cobre nu 24 AWG",
      Capa: "CMX / PVC Retardante a chamas",
    },
    image: require("../../assets/products/p1.png"),
    isHighlight: true,
    inStock: true,
  },
  {
    id: "p2",
    name: "Bobina Fibra 12FO ASU 80 WEC 3KM",
    sku: "FIB-12FO-3K",
    price: 1483.17,
    categoryName: "Fibra Óptica",
    description:
      "Cabo óptico autossustentado ASU 80 com 12 fibras monomodo G.652D para vãos de até 80m em redes aéreas externas.",
    specs: {
      Fibras: "12FO Monomodo G.652D",
      "Vão Máximo": "80 metros",
      Comprimento: "3.000 metros (Bobina)",
      Proteção: "Tubo loose geleado + UV",
    },
    image: require("../../assets/products/p2.png"),
    isHighlight: true,
    inStock: true,
  },
  {
    id: "p3",
    name: "Cabo HDMI 2.1 8K Ultra High Speed 5m",
    sku: "AV-HDMI21-5M",
    price: 189.9,
    categoryName: "A/V",
    description:
      "Cabo HDMI certificado 48Gbps com suporte a 8K@60Hz, 4K@120Hz, eARC e HDR dinâmico para auditórios e salas de reunião.",
    specs: {
      Versão: "HDMI 2.1 (48 Gbps)",
      Comprimento: "5 metros",
      Resolução: "Até 8K@60Hz / 4K@120Hz",
      Conectores: "Banhados a ouro 24K",
    },
    image: require("../../assets/products/p3.png"),
    isHighlight: true,
    inStock: true,
  },
  {
    id: "p4",
    name: "Switch Gerenciável 8 Portas Gigabit PoE+ 130W",
    sku: "NET-SW8POE",
    price: 890.0,
    categoryName: "Redes/AP",
    description:
      "Switch Layer 2 com 8 portas Gigabit PoE+ (802.3at/af) e 2 portas SFP uplink para alimentação de Access Points e câmeras IP.",
    specs: {
      Portas: "8x GbE PoE+ + 2x SFP",
      "Budget PoE": "130W Total",
      Padrão: "IEEE 802.3af / 802.3at",
      Montagem: "Desktop ou Rack 19\"",
    },
    image: require("../../assets/products/p4.png"),
    isHighlight: true,
    inStock: true,
  },
  {
    id: "p5",
    name: "Caixa de Terminação Óptica CTO 16 Portas SC/APC",
    sku: "FIB-CTO-16",
    price: 215.5,
    categoryName: "Fibra Óptica",
    description:
      "Caixa hermética IP65 para derivação e fusão óptica em redes FTTH com bandeja para 16 adaptadores SC/APC.",
    specs: {
      Capacidade: "Até 16 assinantes",
      Conectorização: "SC/APC",
      "Grau de Proteção": "IP65 Uso Externo",
      Material: "Policarbonato com proteção UV",
    },
    image: require("../../assets/products/p5.png"),
    isHighlight: false,
    inStock: true,
  },
  {
    id: "p6",
    name: "Access Point Wi-Fi 6 Dual-Band AX3000 Teto",
    sku: "NET-AP-AX3000",
    price: 749.0,
    categoryName: "Redes/AP",
    description:
      "Ponto de acesso corporativo Wi-Fi 6 com alimentação PoE, roaming rápido 802.11k/v/r e suporte para até 250 clientes simultâneos.",
    specs: {
      Padrão: "Wi-Fi 6 (802.11ax)",
      Velocidade: "Até 3000 Mbps Dual-Band",
      Alimentação: "802.3at PoE ou 12V DC",
      Cobertura: "Até 180 m² em ambiente interno",
    },
    image: require("../../assets/products/p6.png"),
    isHighlight: false,
    inStock: true,
  },
  {
    id: "p7",
    name: "Cabo de Rede Intelbras Cat.6 U/UTP 305m",
    sku: "CAB-CAT6-305IB",
    price: 789.37,
    categoryName: "Cabos",
    description:
      "Cabo UTP Cat.6 24AWG 100% cobre para redes Gigabit Ethernet até 100 metros com homologação Anatel.",
    specs: {
      Categoria: "Cat.6 U/UTP 24AWG",
      Comprimento: "305 metros (Caixa)",
      Condutor: "100% Cobre Nu 24 AWG",
      Velocidade: "Até 1 Gbps (100m)",
      Homologação: "Anatel certificado",
    },
    image: require("../../assets/products/p1.png"),
    isHighlight: false,
    inStock: true,
  },
  {
    id: "p8",
    name: "Conector RJ45 Cat.6 (100un)",
    sku: "CAB-RJ45-100",
    price: 118.0,
    categoryName: "Cabos",
    description:
      "Pacote com 100 conectores macho RJ45 Cat.6 com contatos banhados a ouro para crimpagem de patch cords.",
    specs: {
      Categoria: "Cat.6 8P8C",
      Quantidade: "100 unidades",
      Contatos: "Banhados a ouro 50µ\"",
      Compatibilidade: "Cabos 23-24 AWG",
    },
    image: require("../../assets/products/p1.png"),
    isHighlight: false,
    inStock: true,
  },
  {
    id: "p9",
    name: "Patch Panel 24 Portas Cat.6",
    sku: "CAB-PP24-C6",
    price: 329.9,
    categoryName: "Cabos",
    description:
      "Patch panel descarregado/carregado 24 portas Cat.6 padrão 19 polegadas 1U para organização de racks.",
    specs: {
      Portas: "24 portas RJ45 Cat.6",
      Padrão: "Rack 19\" 1U",
      Padrão_Pinagem: "T568A / T568B",
      Homologação: "Anatel / EIA-TIA 568",
    },
    image: require("../../assets/products/p4.png"),
    isHighlight: false,
    inStock: true,
  },
];

export const QUICK_SEARCH_TAGS = [
  "Cat.6 Cobre",
  "Fibra 12FO",
  "HDMI 4K",
  "Switch PoE",
] as const;

export const TECHNICAL_CATEGORIES: {
  id: string;
  name: MockProduct["categoryName"];
  iconName: "git-network-outline" | "cube-outline" | "wifi-outline" | "tv-outline";
}[] = [
  { id: "fibra", name: "Fibra Óptica", iconName: "git-network-outline" },
  { id: "cabos", name: "Cabos", iconName: "cube-outline" },
  { id: "redes", name: "Redes/AP", iconName: "wifi-outline" },
  { id: "av", name: "A/V", iconName: "tv-outline" },
];
