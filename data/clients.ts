export type Client = {
  slug: string; name: string; instagram: string; instagramUrl: string;
  segment: string; description: string; services: string[];
  logo: string; logoClass: string; accent: string;
};

export const clients: Client[] = [
  {
    slug: "wink-br", name: "Wink BR", instagram: "@wink_br",
    instagramUrl: "https://www.instagram.com/wink_br/", segment: "Educação / Audiovisual",
    description: "Produção completa do curso Manual de Conduta para Franqueados, incluindo planejamento audiovisual, direção de gravação, captação multicâmera, cobertura de bastidores e pós-produção, garantindo uma entrega profissional para uma das maiores referências do setor.",
    services: ["Produção audiovisual", "Captação completa do curso", "Direção de gravação", "Direção criativa", "Edição de vídeo", "Cobertura de bastidores"],
    logo: "/images/clientes/wink.png", logoClass: "logo-wink", accent: "#cbb6aa",
  },
  {
    slug: "fernanda-policarpo-hair", name: "Fernanda Policarpo Hair", instagram: "@fernandapolicarpohair",
    instagramUrl: "https://www.instagram.com/fernandapolicarpohair/", segment: "Beleza / Alta performance",
    description: "Estratégia de posicionamento digital voltada para fortalecer a presença da marca através de conteúdo recorrente e produção audiovisual.",
    services: ["Gestão de conteúdo", "Estratégia de conteúdo", "Produção audiovisual"],
    logo: "/images/clientes/fernanda-policarpo.png", logoClass: "logo-fernanda", accent: "#d1ae58",
  },
  {
    slug: "massariol-hair", name: "Massariol Hair", instagram: "@massariolhair",
    instagramUrl: "https://www.instagram.com/massariolhair/", segment: "Beleza / E-commerce",
    description: "Planejamento de conteúdo e produção audiovisual para fortalecer o posicionamento digital da marca.",
    services: ["Gestão de conteúdo", "Produção audiovisual", "Estratégia digital"],
    logo: "/images/clientes/massariol.png", logoClass: "logo-massariol", accent: "#a6682a",
  },
  {
    slug: "equifit", name: "Equifit", instagram: "@usequifit",
    instagramUrl: "https://www.instagram.com/usequifit/", segment: "Wellness / Movimento",
    description: "Produção de conteúdo estratégico para redes sociais, destacando os produtos e fortalecendo a identidade visual da marca.",
    services: ["Gestão de conteúdo", "Produção audiovisual"],
    logo: "/images/clientes/equifit.png", logoClass: "logo-equifit", accent: "#1b1b1b",
  },
  {
    slug: "aviva-fashion", name: "Aviva Fashion", instagram: "@store_avivaf",
    instagramUrl: "https://www.instagram.com/store_avivaf/", segment: "Moda / Varejo",
    description: "Criação de conteúdo para redes sociais com foco em fortalecer o posicionamento da marca no segmento da moda.",
    services: ["Gestão de conteúdo", "Produção audiovisual"],
    logo: "/images/clientes/aviva.png", logoClass: "logo-aviva", accent: "#d9d7d2",
  },
  {
    slug: "mae-organiza-ia", name: "Mãe Organiza IA", instagram: "@maeorganiza.ia",
    instagramUrl: "https://www.instagram.com/maeorganiza.ia/", segment: "Tecnologia / Produto",
    description: "Planejamento e execução da comunicação digital da marca, unindo conteúdo estratégico, produção audiovisual e campanhas de tráfego pago.",
    services: ["Gestão de conteúdo", "Produção audiovisual", "Tráfego pago"],
    logo: "/images/clientes/mae-organiza.png", logoClass: "logo-mae", accent: "#7b35e8",
  },
  {
    slug: "dr-jupininho", name: "Dr. Jupininho", instagram: "@drjupininho",
    instagramUrl: "https://www.instagram.com/drjupininho/", segment: "Saúde animal",
    description: "Produção de conteúdo estratégico para fortalecer o posicionamento da marca e ampliar sua presença digital.",
    services: ["Gestão de conteúdo", "Produção audiovisual", "Estratégia de conteúdo"],
    logo: "/images/clientes/dr-jupininho.png", logoClass: "logo-jupininho", accent: "#4034e8",
  },
];

export const services = [
  ["Automações", "Fluxos, inteligência artificial e integrações."],
  ["Branding & storytelling", "Identidade, posicionamento e narrativas que sustentam marcas."],
  ["Desenvolvimento web", "Sites institucionais, produtos digitais e experiências responsivas."],
  ["Direção criativa", "Conceito, linguagem visual e o olhar por trás de cada entrega."],
  ["Estratégia", "Diagnóstico, posicionamento e plano."],
  ["Gestão de redes sociais", "Planejamento, calendário, criação e presença consistente."],
  ["Landing pages", "Páginas de campanha pensadas para conversão com estética."],
  ["Produção audiovisual", "Roteiro, fotografia, captação, direção e edição."],
  ["Tráfego pago", "Campanhas, segmentação, mídia e otimização contínua."],
] as const;
