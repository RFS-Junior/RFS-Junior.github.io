import type { SiteContent } from './types';
import { TALK_2026, URLS } from './shared';

const pt: SiteContent = {
  lang: 'pt-BR',
  path: '',
  altPath: 'en/',
  meta: {
    title: 'Ronivaldo Ferreira | Engenheiro de IA e Machine Learning',
    description:
      'Engenheiro de IA e Machine Learning. Processamento de linguagem natural, aplicações com LLMs, como assistentes e agentes, e pipelines de machine learning.',
    ogLocale: 'pt_BR',
    jobTitle: 'Engenheiro de IA e Machine Learning',
  },
  ui: {
    skip: 'Pular para o conteúdo',
    navLabel: 'Principal',
    homeLabel: 'Ronivaldo Ferreira, início',
    langLabel: 'Idioma',
    techLabel: 'Principais tecnologias do Brasil Participativo',
    careerLabel: 'Trajetória profissional',
    papersLabel: 'Artigos publicados',
    profilesLabel: 'Perfis',
    backToTop: 'Voltar ao topo',
    conference: 'Conferência',
    journal: 'Periódico',
  },
  nav: [
    { label: 'Projetos', href: '#projetos' },
    { label: 'Experiência', href: '#experiencia' },
    { label: 'Publicações', href: '#publicacoes' },
    { label: 'Serviços', href: '#servicos' },
    { label: 'Contato', href: '#contato' },
  ],
  hero: {
    role: 'Engenheiro de IA e Machine Learning',
    lede: [
      'Desenvolvo soluções de inteligência artificial para textos e dados: modelos de processamento de linguagem natural, aplicações com LLMs, como assistentes e agentes, e pipelines de machine learning.',
      'Nos últimos dois anos, atuei no Brasil Participativo, a plataforma nacional de participação social do Governo Federal. Sou mestrando em Ciência da Computação na UFPA, com pesquisa em engenharia de software para sistemas de machine learning.',
    ],
    photoAlt: 'Ronivaldo Ferreira',
  },
  projects: {
    id: 'projetos',
    title: 'Projetos',
    intro: 'Projetos institucionais dos quais participei, da IA aplicada à participação social a aplicativos multiplataforma.',
    feature: {
      title: 'Brasil Participativo',
      meta: 'LAPPIS, Universidade de Brasília, 2025–2026',
      subtitle: 'IA para organizar dezenas de milhares de propostas enviadas por cidadãos.',
      text: 'Na plataforma nacional de participação social do Governo Federal, desenvolvi pipelines de NLP e aplicações com LLMs para agrupar, classificar e analisar as propostas da população.',
      metrics: [
        { value: '+47,5%', label: 'no alinhamento à taxonomia do governo (ganho relativo em ARI)' },
        { value: '+22,4%', label: 'na coerência dos tópicos' },
      ],
      note: 'Resultados da modelagem semissupervisionada com BERTopic em mais de 10 mil propostas, avaliada contra rótulos de referência gerados por LLM.',
      codeLink: { label: 'Código da modelagem de tópicos no GitLab', href: URLS.codeTopicModeling },
      figure: {
        ariaLabel:
          'Ilustração: propostas de cidadãos agrupadas em seis temas, como saúde, educação e mobilidade urbana',
        labels: [
          { text: 'Saúde', x: 140, y: 52, anchor: 'middle' },
          { text: 'Educação', x: 392, y: 34, anchor: 'middle' },
          { text: 'Mobilidade urbana', x: 468, y: 178, anchor: 'middle' },
          { text: 'Meio ambiente', x: 262, y: 180, anchor: 'middle' },
          { text: 'Segurança', x: 98, y: 404, anchor: 'middle' },
          { text: 'Cultura', x: 412, y: 396, anchor: 'start' },
        ],
        captionBefore:
          'Fig. 1. Propostas agrupadas por tema com BERTopic (ilustração). A etapa de clusterização semântica está descrita no ',
        captionLink: 'artigo do ENIAC 2025',
        captionAfter: '.',
      },
      streams: [
        {
          title: 'Pré-rotulação com LLM local',
          text: 'Classificação de mais de 10 mil documentos em 36 classes com o modelo Gemma 3 (12B) executado localmente, sem enviar dados a terceiros.',
        },
        {
          title: 'Benchmark de modelos',
          text: 'Comparação de 4 configurações de ML em 40 execuções, considerando balanceamento de classes, dados sintéticos gerados por LLM, desempenho e latência.',
        },
        {
          title: 'Perfis de engajamento',
          text: 'Análise de 24,7 mil propostas e 1,65 milhão de votos com três indicadores que classificam o apoio às propostas em cinco perfis de engajamento.',
          link: { label: 'Código no GitLab', href: URLS.codeEngagement },
        },
        {
          title: 'Assistente de escrita',
          text: 'Protótipo co-desenvolvido com 3 serviços: pontuação com ML, clarificação e reescrita por LLM, avaliação automática e guardrails.',
          link: { label: 'Código no GitLab', href: URLS.codeAssistant },
        },
      ],
      tech: ['Python', 'BERTopic', 'Ollama', 'scikit-learn', 'Airflow', 'MLflow'],
    },
    otherTitle: 'Outros projetos',
    otherNote: 'Aplicativos multiplataforma em Flutter e Firebase.',
    cards: [
      {
        title: 'FormHansen',
        meta: 'FADESP, 2024–2025',
        text: 'Aplicativo web e mobile de apoio ao diagnóstico de hanseníase e à capacitação em atenção primária. Atuei em requisitos, protótipos, integração de dados e desenvolvimento.',
      },
      {
        title: 'VigiFome',
        meta: 'UFPA, 2022–2023',
        text: 'Aplicativo para notificar e monitorar casos de insegurança alimentar grave em Belém, onde a fome passou a ser agravo de notificação compulsória.',
      },
      {
        title: 'Guardiões da Saúde na Escola',
        meta: 'UFPA, 2021–2022',
        text: 'Aplicativo para monitorar casos de COVID-19 entre estudantes e funcionários das escolas municipais de Belém e apoiar a volta segura às aulas.',
      },
      {
        title: 'Conecta Startup Brasil',
        meta: 'Geevo, jan.–abr. 2024',
        text: 'Gerenciador de tarefas multiplataforma desenvolvido no programa nacional de inovação, para que equipes organizem e acompanhem projetos em tempo real.',
      },
    ],
  },
  experience: {
    id: 'experiencia',
    title: 'Experiência',
    intro: 'Mais de quatro anos de experiência em engenharia de software, dois deles dedicados a dados e inteligência artificial.',
    // Para mostrar botões de currículo, coloque os PDFs em public/cv/ e preencha o href
    // (ex.: { label: 'Baixar currículo (PDF)', href: 'cv/ronivaldo-ferreira.pdf' }).
    resumes: [],
    jobs: [
      {
        dates: 'jan. 2025 – nov. 2026',
        role: 'Engenheiro de Machine Learning',
        org: 'LAPPIS, Universidade de Brasília',
        text: 'Desenvolvimento de soluções de IA para o Brasil Participativo: modelagem de tópicos, classificação de textos, aplicações com LLMs e chatbots. Implementação de pipelines de ML com FastAPI, Docker, MLflow e Airflow, da experimentação à operação dos modelos.',
      },
      {
        dates: 'jul. 2024 – out. 2025',
        role: 'Desenvolvedor de software',
        org: 'FADESP',
        text: 'Desenvolvimento de funcionalidades web e mobile do FormHansen, aplicativo de apoio ao diagnóstico de hanseníase e à capacitação em atenção primária, com atuação em requisitos, prototipação, integração de dados e entrega.',
      },
      {
        dates: 'jul. 2022 – mai. 2024',
        role: 'Desenvolvedor de software',
        org: 'Geevo',
        text: 'Desenvolvimento de aplicações multiplataforma e de integrações REST em Node.js entre Firebase, Gmail e Pipefy, do MVP à manutenção, em equipe ágil com Scrum. Participação no programa Conecta Startup Brasil.',
      },
      {
        dates: 'ago. 2021 – jul. 2022',
        role: 'Desenvolvedor de software, projetos de saúde pública',
        org: 'UFPA',
        text: 'Desenvolvimento de aplicativos multiplataforma em projetos de extensão com a saúde municipal de Belém, como o Guardiões da Saúde na Escola, o VigiFome e o Pets, voltado a campanhas de vacinação animal.',
      },
    ],
    earlyTitle: 'Início da carreira',
    early: [
      {
        title: 'Assistente editorial',
        meta: 'JSERD, Sociedade Brasileira de Computação, 2021–2022',
        text: 'Revisão e formatação de artigos científicos, relatórios mensais e divulgação dos artigos publicados.',
      },
      {
        title: 'Iniciação científica (CNPq)',
        meta: 'UFPA, em parceria com a UFPE, 2020–2021',
        text: 'Mineração de repositórios com Python e análise de testes instáveis em cinco linguagens. O estudo resultou no artigo da IEEE TSE.',
      },
      {
        title: 'Desenvolvedor web',
        meta: 'UFPA, 2019–2020',
        text: 'Sistemas internos com PHP, JavaScript e MySQL, em um time ágil com Scrum, Git e Trello.',
      },
      {
        title: 'Estagiário de TI',
        meta: 'ICA, UFPA, 2018',
        text: 'Gestão de ativos de TI e manutenção do site institucional.',
      },
    ],
    eduTitle: 'Formação e idiomas',
    education: [
      {
        tag: 'Mestrado',
        period: '2025 – atual',
        title: 'Ciência da Computação',
        institution: 'Universidade Federal do Pará (UFPA)',
        text: 'Área de Engenharia de Software. Disciplinas concluídas; defesa prevista entre dezembro de 2026 e janeiro de 2027.',
      },
      {
        tag: 'Bacharelado',
        period: '2018 – 2024',
        title: 'Sistemas de Informação',
        institution: 'Universidade Federal do Pará (UFPA)',
        text: 'Trabalho de conclusão sobre Cognitive-Driven Development com desenvolvedores iniciantes em Flutter.',
      },
    ],
    langTag: 'Idiomas',
    languages: [
      { name: 'Português', level: 'Nativo' },
      { name: 'Inglês', level: 'Leitura técnica avançada; fala e escrita intermediárias' },
    ],
  },
  publications: {
    id: 'publicacoes',
    title: 'Publicações',
    intro: 'Pesquisa em engenharia de software e IA aplicada, publicada em periódico e em conferências da área.',
    links: [
      { label: 'Currículo Lattes', href: URLS.lattes },
      { label: 'Google Scholar', href: URLS.scholar },
    ],
    award: { name: 'Distinguished Artifacts Award', rest: 'no OpenScienSE 2024' },
    papers: [
      {
        year: '2022',
        title: 'Test Flakiness Across Programming Languages',
        titleLang: 'en',
        authors: ['Costa, K.', 'Ferreira, R.', 'Pinto, G.', 'd’Amorim, M.', 'Miranda, B.'],
        type: 'journal',
        venue: 'IEEE Transactions on Software Engineering',
        link: { label: 'DOI', href: URLS.tse2022 },
      },
      {
        year: '2024',
        title: 'Assisting Novice Developers Learning in Flutter Through Cognitive-Driven Development',
        titleLang: 'en',
        authors: ['Ferreira, R.', 'Pinto, V. H. S. C.', 'Souza, C. R. B.', 'Pinto, G.'],
        type: 'conference',
        venue: 'SBES 2024, Curitiba',
        link: { label: 'Ler artigo', href: URLS.sbes2024 },
      },
      {
        year: '2025',
        title: 'Semantic Clustering of Civic Proposals: A Case Study on Brazil’s National Participation Platform',
        titleLang: 'en',
        authors: ['Ferreira, R.', 'Silva, G.', 'Aguiar, C. S. R.', 'Pinto, G.'],
        type: 'conference',
        venue: 'ENIAC 2025, Fortaleza, p. 700–711',
        link: { label: 'Ler artigo', href: URLS.eniac2025 },
      },
      {
        year: '2026',
        title: 'User Story Mapping e Product Backlog Building para criação de Backlogs: um Relato de Experiência',
        authors: ['Matos, S. C. M.', 'Ferreira, R.', 'Lima, J. P. V.', 'Pinto, V. H. S. C.'],
        type: 'conference',
        venue: 'SBES 2026, trilha de Educação',
        link: { label: 'Ver no CBSoft', href: URLS.sbes2026 },
      },
    ],
    talksTitle: 'Apresentações',
    talks: [
      { meta: '2026, São Paulo', event: '6th LATAM School in Software Engineering', title: TALK_2026, titleLang: 'en' },
      {
        meta: '2025, Recife',
        event: '5th LATAM School in Software Engineering',
        title: 'Automated Document Categorization for Legacy Public Systems',
        titleLang: 'en',
      },
      {
        meta: '2025, Fortaleza',
        event: 'ENIAC 2025, apresentação de artigo',
        title: 'Semantic Clustering of Civic Proposals: A Case Study on Brazil’s National Participation Platform',
        titleLang: 'en',
      },
      {
        meta: '2024, Curitiba',
        event: 'SBES 2024, apresentação de artigo',
        title: 'Assisting Novice Developers Learning in Flutter Through Cognitive-Driven Development',
        titleLang: 'en',
      },
    ],
    visitTitle: 'Estudante visitante',
    visit: {
      alt: 'Ronivaldo Ferreira ao lado da placa de boas-vindas da Queen’s University, em Kingston, no Canadá',
      before:
        'Em setembro de 2026, realizei uma visita de pesquisa de 15 dias à Queen’s University, em Kingston, no Canadá, junto ao PRISM, laboratório de pesquisa em engenharia de software da School of Computing. A visita integrou as atividades do meu mestrado e contou com apoio do CNPq e do PPGCOMP/UFPA. Na ocasião, apresentei a palestra ',
      talk: TALK_2026,
      talkLang: 'en',
      after:
        ', sobre engenharia de requisitos para machine learning no setor público. Desse trabalho resultou um artigo, atualmente em revisão.',
    },
  },
  services: {
    id: 'servicos',
    title: 'Serviços',
    intro: 'Projetos sob demanda em inteligência artificial, dados e aplicativos para empresas, órgãos públicos e equipes de pesquisa.',
    items: [
      {
        icon: 'chat',
        title: 'Agentes de IA e chatbots',
        text: 'Assistentes que respondem dúvidas, executam tarefas e atendem clientes no WhatsApp, no Telegram ou no seu site.',
        items: [
          'Atendimento automático no WhatsApp, Telegram ou site',
          'Respostas baseadas nos documentos da sua empresa',
          'Opção de funcionamento em servidor próprio, sem envio de dados a terceiros',
        ],
      },
      {
        icon: 'document',
        title: 'Análise e automação de textos',
        text: 'Organização automática de grandes volumes de documentos, mensagens e formulários.',
        items: [
          'Classificação e triagem automática de documentos',
          'Organização por temas de acordo com as categorias da sua equipe',
          'Extração de dados importantes de documentos e mensagens',
        ],
      },
      {
        icon: 'pipeline',
        title: 'Machine learning e análise de dados',
        text: 'Modelos e análises que saem do protótipo e passam a funcionar de forma confiável na rotina da sua equipe.',
        items: [
          'Modelos integrados aos seus sistemas e atualizados de forma automática',
          'Escolha do modelo com o melhor equilíbrio entre qualidade e velocidade',
          'Análises de dados e relatórios para apoiar decisões',
        ],
      },
      {
        icon: 'device',
        title: 'Aplicativos multiplataforma',
        text: 'Aplicativos para Android, iOS e web que organizam o trabalho da sua equipe, com informações atualizadas em tempo real.',
        items: [
          'Disponível no celular, no tablet e no computador',
          'Integração com e-mail e ferramentas de gestão',
          'Publicação na Google Play e na App Store',
        ],
      },
    ],
    quote: {
      text: 'Para solicitar um orçamento, envie uma breve descrição do projeto e dos dados disponíveis.',
      label: 'Solicitar orçamento',
      subject: 'Orçamento',
    },
  },
  contact: {
    id: 'contato',
    title: 'Contato',
    lead: 'Para propostas de projeto, oportunidades profissionais ou colaborações em pesquisa, entre em contato por e-mail.',
    button: 'Entrar em contato',
    location: 'Belém, Pará, Brasil (UTC−3)',
    profiles: [
      { name: 'LinkedIn', detail: 'in/ronivaldo-junior', href: URLS.linkedin },
      { name: 'GitHub', detail: 'RFS-Junior', href: URLS.github },
      { name: 'GitLab', detail: 'junhfer', href: URLS.gitlab },
      { name: 'Google Scholar', detail: 'Artigos e citações', href: URLS.scholar },
      { name: 'Currículo Lattes', detail: 'Plataforma Lattes (CNPq)', href: URLS.lattes },
    ],
    copyright: '© 2026 Ronivaldo Ferreira',
  },
};

export default pt;
