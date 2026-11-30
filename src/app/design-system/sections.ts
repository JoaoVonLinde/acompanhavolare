export const groups = [
  {
    title: "Fundamentos",
    sections: [
      [
        "identidade",
        "Identidade visual",
        "A assinatura institucional e a linguagem do Diário Terapêutico Digital.",
      ],
      [
        "cores",
        "Paleta de cores",
        "Cores institucionais e papéis semânticos para superfícies, ações e retorno ao usuário.",
      ],
      [
        "tipografia",
        "Tipografia",
        "Fraunces para a expressão institucional. Plus Jakarta Sans para a leitura e a interface.",
      ],
      [
        "espacamentos",
        "Espaçamentos",
        "Uma base de 4 px orienta o ritmo, do interior dos controles aos intervalos entre seções.",
      ],
      [
        "bordas",
        "Bordas e sombras",
        "Raios precisos e elevação discreta para distinguir superfícies.",
      ],
      [
        "iconografia",
        "Iconografia",
        "Ícones Lucide com tamanho proporcional à função.",
      ],
    ],
  },
  {
    title: "Componentes",
    sections: [
      [
        "botoes",
        "Botões e ações",
        "Hierarquia de ações, controles compactos e estados desabilitados.",
      ],
      [
        "formularios",
        "Formulários",
        "Experimente seleção, preenchimento e validação com dados fictícios.",
      ],
      [
        "cards",
        "Cards e avatares",
        "Agrupe informações relacionadas e identifique pessoas por nome ou iniciais.",
      ],
      [
        "status",
        "Badges e status",
        "Estado expresso em texto e reforçado pela cor.",
      ],
      [
        "tabelas",
        "Tabelas",
        "Registros de exemplo com leitura por coluna, busca e paginação.",
      ],
      [
        "navegacao",
        "Navegação",
        "Índice lateral, trilha de navegação, abas e conteúdo expansível.",
      ],
      [
        "overlays",
        "Modais e overlays",
        "Ações em contexto, confirmações e informações complementares.",
      ],
    ],
  },
  {
    title: "Experiência",
    sections: [
      [
        "feedback",
        "Feedback e notificações",
        "Progresso e retorno pontual em quatro níveis semânticos.",
      ],
      [
        "estados",
        "Estados vazios e carregamento",
        "Mensagens para orientar quando há espera, ausência de registros ou erro.",
      ],
      [
        "animacoes",
        "Animações",
        "Entradas e transições breves, com suporte à preferência de movimento reduzido.",
      ],
    ],
  },
] as const;

export const sections = groups.flatMap(({ sections }) => [...sections]);
export const sectionNumbers = Object.fromEntries(
  sections.map(([id], index) => [id, String(index + 1).padStart(2, "0")]),
);
