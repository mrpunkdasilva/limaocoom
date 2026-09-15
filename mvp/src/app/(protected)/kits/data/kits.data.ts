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
