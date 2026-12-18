export type BlogCategory = 'IA' | 'Saúde' | 'Tecnologia' | 'Produto' | 'Empresa'

export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  category: BlogCategory
  publishedAt: string
  readTime: string
  author: string
  featured?: boolean
  tags: string[]
  content: string[]
}

export const BLOG_CATEGORIES: Array<'Todos' | BlogCategory> = [
  'Todos',
  'IA',
  'Saúde',
  'Tecnologia',
  'Produto',
  'Empresa',
]

export const blogPosts: BlogPost[] = [
  {
    slug: 'kura-ai-rag-governanca-operacoes-criticas',
    title: 'Como estruturamos agentes de IA com RAG e governança para operações críticas',
    excerpt:
      'Por que respostas rastreáveis, controle de acesso e handoff humano são essenciais antes de colocar modelos generativos em produção.',
    category: 'IA',
    publishedAt: '12 Nov 2026',
    readTime: '5 min de leitura',
    author: 'Equipe Kurae',
    featured: true,
    tags: ['Kura AI', 'RAG', 'Governança'],
    content: [
      'Colocar um modelo de linguagem em produção sem amarrar fontes aprovadas e regras de saída cria risco operacional. Na Kurae, desenhamos agentes como componentes auditáveis da arquitetura — não como caixas-pretas isoladas.',
      'Cada consulta da Kura AI passa por recuperação semântica sobre a base documental validada pelo cliente, retornando citações navegáveis para que o operador consiga conferir a origem da resposta em segundos.',
      'Quando uma pergunta foge do escopo autorizado — como diagnósticos clínicos, exceções contratuais ou decisões sensíveis — o agente aciona automaticamente o handoff para a equipe responsável, registrando o contexto completo do atendimento.',
    ],
  },
  {
    slug: 'rede-vitalis-piloto-clinicas-veterinarias-belem',
    title: 'Rede Vitalis: lições do piloto de fila inteligente e triagem em Belém (PA)',
    excerpt:
      'Como o mapeamento da rotina real de atendimento reduziu gargalos e viabilizou um software licenciável para prefeituras.',
    category: 'Saúde',
    publishedAt: '04 Nov 2026',
    readTime: '6 min de leitura',
    author: 'Carlos Lemos & Equipe',
    tags: ['Vitalis', 'Saúde Pública', 'Triagem'],
    content: [
      'Antes de escrever a primeira tela do Vitalis, acompanhamos o fluxo presencial das clínicas veterinárias municipais: recepção, classificação de urgência, chamada no painel e histórico de prontuário.',
      'O principal aprendizado foi que a tecnologia precisa diminuir o atrito da equipe na ponta. Telas enxutas, priorização clara e comunicação transparente com o tutor transformaram a previsibilidade da fila.',
      'Por ser desenhado com arquitetura desacoplada e licenciamento dedicado, o mesmo núcleo pode operar na infraestrutura própria de prefeituras, UBSs e centros de atendimento ao cidadão.',
    ],
  },
  {
    slug: 'arquitetura-api-first-sistemas-modulares',
    title: 'Arquitetura API-First: por que desacoplamos frontend, serviços e camadas de IA',
    excerpt:
      'Boas práticas com Vue, Django REST e contratos claros para evoluir produtos digitais sem travar a operação.',
    category: 'Tecnologia',
    publishedAt: '27 Out 2026',
    readTime: '4 min de leitura',
    author: 'Bernardo Santos',
    tags: ['API-First', 'Vue.js', 'Django REST'],
    content: [
      'Sistemas monolíticos fortemente acoplados dificultam integrações com legados e encarecem cada mudança de interface ou modelo de IA.',
      'Adotar contratos REST documentados (OpenAPI/Swagger) desde o primeiro sprint permite que equipes de interface, dados e automação trabalhem em paralelo com segurança e testes automatizados.',
      'Esse desenho também simplifica auditorias de segurança e permite trocar provedores de LLM ou adicionar novos canais de atendimento sem reescrever a regra de negócio.',
    ],
  },
  {
    slug: 'discovery-tecnico-antes-do-codigo',
    title: 'Discovery técnico em 2 a 4 semanas: evitando retrabalho antes do desenvolvimento',
    excerpt:
      'Como estruturamos diagnósticos objetivos, provas de conceito e roadmaps realistas antes de dimensionar um squad.',
    category: 'Produto',
    publishedAt: '19 Out 2026',
    readTime: '5 min de leitura',
    author: 'Yasmin Rodrigues',
    tags: ['Discovery', 'Produto', 'PoC'],
    content: [
      'Grande parte dos projetos de software e IA atrasam porque começam pela ferramenta em vez do gargalo real da operação.',
      'Na fase de Discovery da Kurae, entrevistamos quem opera o processo no dia a dia, auditamos a qualidade dos dados disponíveis e validamos uma prova de conceito focada em métrica de impacto.',
      'Ao final do ciclo, o cliente recebe um relatório de arquitetura, estimativa de fases e clareza para decidir o próximo passo com risco controlado.',
    ],
  },
  {
    slug: 'lgpd-by-design-produtos-digitais',
    title: 'LGPD by design: minimização de dados e consentimento real na prática',
    excerpt:
      'Da coleta mínima em formulários até métricas condicionadas ao consentimento explícito do usuário.',
    category: 'Tecnologia',
    publishedAt: '11 Out 2026',
    readTime: '4 min de leitura',
    author: 'Bernardo Santos',
    tags: ['LGPD', 'Segurança', 'Privacidade'],
    content: [
      'Privacidade não deve ser um anexo jurídico adicionado na véspera do lançamento. Ela começa definindo exatamente quais dados são estritamente necessários para entregar valor.',
      'Nos projetos da Kurae, aplicamos minimização de dados, controle granular de acesso, trilha de auditoria e carregamento de telemetria estritamente condicionado ao consentimento do visitante.',
    ],
  },
  {
    slug: 'cura-e-cuidado-cultura-kurae-solutions',
    title: 'Cura e cuidado: o manifesto por trás do nome Kurae Solutions',
    excerpt:
      'Como nossa visão de engenharia une precisão técnica e atenção genuína às pessoas que operam cada sistema.',
    category: 'Empresa',
    publishedAt: '02 Out 2026',
    readTime: '3 min de leitura',
    author: 'Equipe Kurae',
    tags: ['Cultura', 'Quem Somos', 'Manifesto'],
    content: [
      'A Kurae nasceu da união entre cura e cuidado — duas ideias que orientam tanto os sistemas que projetamos quanto a forma como conduzimos cada parceria.',
      'Acreditamos que inovação verdadeira não começa em algoritmos isolados, mas na escuta atenta das dores humanas. Cuidar também é simplificar fluxos, conectar equipes e construir tecnologia confiável.',
    ],
  },
  {
    slug: 'rastreabilidade-dados-setor-publico-ambiental',
    title: 'Trilhas de auditoria imutáveis em projetos públicos e mercado de carbono',
    excerpt:
      'O que aprendemos desenhando a arquitetura conceitual do ProjectGov e da plataforma Guarani.',
    category: 'Produto',
    publishedAt: '24 Set 2026',
    readTime: '5 min de leitura',
    author: 'Pedro Vinícius & Cauê Tamiarana',
    tags: ['ProjectGov', 'Guarani', 'Auditoria'],
    content: [
      'Tanto na gestão pública quanto no mercado voluntário de crédito de carbono, confiança depende de rastreabilidade: saber quem alterou um registro, quando e com qual justificativa.',
      'Projetar trilhas de auditoria desde o modelo de dados elimina planilhas paralelas e prepara a plataforma para fiscalização, transparência e certificação contínua.',
    ],
  },
]

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug)
}
