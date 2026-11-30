import type { SiteContent } from './types';
import { TALK_2026, URLS } from './shared';

const pt: SiteContent = {
  lang: 'pt-BR',
  path: '',
  altPath: 'en/',
  meta: {
    title: 'Ronivaldo Ferreira | Engenheiro de IA e Machine Learning',
    description:
      'Engenheiro de IA e Machine Learning. Pipelines de NLP, aplicações com LLMs, MLOps e pesquisa em engenharia de software.',
    ogLocale: 'pt_BR',
    jobTitle: 'Engenheiro de IA e Machine Learning',
  },
  ui: {
    skip: 'Pular para o conteúdo',
    navLabel: 'Principal',
    homeLabel: 'Ronivaldo Ferreira, início',
    techLabel: 'Principais tecnologias do Brasil Participativo',
    careerLabel: 'Trajetória profissional',
    papersLabel: 'Artigos publicados',
    profilesLabel: 'Perfis',
    exampleLabel: 'Exemplo:',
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
      'Desenvolvo pipelines de NLP, modelos de machine learning, aplicações com LLMs e APIs, combinando engenharia de software e avaliação de modelos.',
      'Nos últimos dois anos, apliquei isso ao Brasil Participativo, a plataforma nacional de participação social do Governo Federal.',
    ],
    contact: 'Escrever para mim',
    projects: 'Ver projetos',
    photoAlt: 'Ronivaldo Ferreira',
  },
  projects: {
    id: 'projetos',
    title: 'Projetos',
    intro: 'Projetos institucionais de que participei, da IA para a participação social a aplicativos de saúde pública.',
    feature: {
      title: 'Brasil Participativo',
      meta: 'LAPPIS, Universidade de Brasília, 2025–2026',
      subtitle: 'IA para organizar dezenas de milhares de propostas enviadas por cidadãos.',
      text: 'Na plataforma nacional de participação social do Governo Federal, desenvolvi pipelines de NLP e aplicações com LLMs para agrupar, classificar e analisar o que a população propõe.',
      metrics: [
        { value: '+47,5%', label: 'no alinhamento à taxonomia do governo (ganho relativo em ARI)' },
        { value: '+22,4%', label: 'na coerência dos tópicos' },
      ],
      note: 'Resultados da modelagem semissupervisionada com BERTopic em mais de 10 mil propostas, avaliada contra rótulos de referência gerados por LLM.',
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
          text: 'Mais de 10 mil documentos classificados em 36 classes em menos de 95 minutos, com Gemma 3 (12B) rodando localmente.',
        },
        {
          title: 'Benchmark de modelos',
          text: '4 configurações de ML em 40 execuções de ponta a ponta, comparando balanceamento de classes, dados sintéticos gerados por LLM, desempenho e latência.',
        },
        {
          title: 'Perfis de engajamento',
          text: 'Análise de 24,7 mil propostas, 1,65 milhão de votos e 54 mil comentários com três indicadores (contas de propósito único, pico de 24 h e apoiadores em comum), que classificam o apoio em cinco perfis, de orgânico a mobilização relâmpago.',
        },
        {
          title: 'Assistente de escrita',
          text: 'Protótipo co-desenvolvido com 3 serviços: pontuação com ML, clarificação e reescrita por LLM, avaliação automática e guardrails.',
        },
      ],
      tech: ['Python', 'BERTopic', 'Ollama', 'scikit-learn', 'Airflow', 'MLflow'],
    },
    otherTitle: 'Outros projetos',
    otherNote: 'Os aplicativos de saúde foram desenvolvidos com Flutter e Firebase.',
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
        text: 'No programa nacional de inovação, colaborei no desenvolvimento de uma plataforma de gestão de tarefas colaborativas, para equipes acompanharem projetos em tempo real.',
      },
    ],
  },
  experience: {
    id: 'experiencia',
    title: 'Experiência',
    intro: 'Mais de 4 anos em engenharia de software, 2 deles em dados e IA.',
    // Coloque os PDFs em public/cv/ e preencha o href (ex.: 'cv/ronivaldo-ferreira.pdf').
    resumes: [
      { label: 'Baixar currículo (PDF)', href: '' },
      { label: 'Currículo em inglês', href: '' },
    ],
    jobs: [
      {
        dates: 'jan. 2025 – nov. 2026',
        role: 'Engenheiro de Machine Learning',
        org: 'LAPPIS, Universidade de Brasília',
        text: 'NLP, modelagem de tópicos, classificação de textos e aplicações com LLMs no Brasil Participativo, com pipelines de ML em FastAPI, Docker, MLflow e Airflow.',
      },
      {
        dates: 'jul. 2024 – out. 2025',
        role: 'Desenvolvedor de software',
        org: 'FADESP',
        text: 'Funcionalidades web e mobile do FormHansen, de apoio ao diagnóstico de hanseníase: requisitos, integração de dados, depuração e entrega.',
      },
      {
        dates: 'jul. 2022 – mai. 2024',
        role: 'Desenvolvedor de software',
        org: 'Geevo',
        text: 'Gestão de tarefas e integrações REST em Node.js entre Firebase, Gmail e Pipefy, do MVP à manutenção. Entrei como estagiário de TI em 2022.',
      },
      {
        dates: 'ago. 2021 – jul. 2022',
        role: 'Desenvolvedor de software, projetos de saúde pública',
        org: 'UFPA',
        text: 'Aplicativos multiplataforma para a saúde municipal de Belém: Guardiões da Saúde na Escola e VigiFome.',
      },
    ],
    earlyTitle: 'Primeiros passos',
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
    eduLabel: 'Formação',
    education: [
      {
        title: 'Mestrado em Ciência da Computação',
        text: 'UFPA, desde 2025. Engenharia de Software; disciplinas concluídas e defesa prevista entre dezembro de 2026 e janeiro de 2027.',
      },
      {
        title: 'Bacharelado em Sistemas de Informação',
        text: 'UFPA, 2018–2024. TCC sobre Cognitive-Driven Development com desenvolvedores iniciantes em Flutter.',
      },
    ],
    langLabel: 'Idiomas',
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
        year: '2026',
        title: 'User Story Mapping e Product Backlog Building para criação de Backlogs: um Relato de Experiência',
        authors: ['Matos, S. C. M.', 'Ferreira, R.', 'Lima, J. P. V.', 'Pinto, V. H. S. C.'],
        type: 'conference',
        venue: 'SBES 2026, trilha de Educação',
        link: { label: 'Ver no CBSoft', href: URLS.sbes2026 },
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
        year: '2024',
        title: 'Assisting Novice Developers Learning in Flutter Through Cognitive-Driven Development',
        titleLang: 'en',
        authors: ['Ferreira, R.', 'Pinto, V. H. S. C.', 'Souza, C. R. B.', 'Pinto, G.'],
        type: 'conference',
        venue: 'SBES 2024, Curitiba',
        link: { label: 'Ler artigo', href: URLS.sbes2024 },
      },
      {
        year: '2022',
        title: 'Test Flakiness Across Programming Languages',
        titleLang: 'en',
        authors: ['Costa, K.', 'Ferreira, R.', 'Pinto, G.', 'd’Amorim, M.', 'Miranda, B.'],
        type: 'journal',
        venue: 'IEEE Transactions on Software Engineering',
        link: { label: 'DOI', href: URLS.tse2022 },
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
    intro: 'Áreas em que posso colaborar com empresas, órgãos públicos e grupos de pesquisa.',
    items: [
      {
        icon: 'chat',
        title: 'Aplicações com LLMs',
        text: 'Assistentes, RAG e agentes com guardrails e avaliação automática. Quando os dados não podem sair da sua infraestrutura, uso modelos locais, como Gemma via Ollama.',
        example: 'assistente de escrita que clarifica e reescreve propostas de cidadãos com LLM.',
      },
      {
        icon: 'document',
        title: 'NLP para textos em português',
        text: 'Classificação, modelagem de tópicos e pré-rotulação de grandes volumes de texto com BERTimbau, BERTopic e LLMs, alinhadas à taxonomia que a sua equipe já usa.',
        example: 'mais de 10 mil documentos pré-rotulados em 36 classes em menos de 95 minutos.',
      },
      {
        icon: 'pipeline',
        title: 'Pipelines de ML e MLOps',
        text: 'Do notebook ao serviço: APIs com FastAPI, orquestração com Airflow, rastreamento de experimentos com MLflow e implantação com Docker.',
        example: 'pipeline de ML no setor público, tema das minhas palestras na LATAM School 2026 e na Queen’s University.',
      },
      {
        icon: 'chart',
        title: 'Avaliação de modelos e análise de dados',
        text: 'Benchmarks reproduzíveis que comparam modelos por desempenho e latência, e análises em SQL e Python que respondem perguntas do negócio.',
        example: '4 configurações de ML comparadas em 40 execuções e indicadores de engajamento para 1,65 milhão de votos.',
      },
    ],
  },
  contact: {
    id: 'contato',
    title: 'Contato',
    lead: 'O e-mail é o melhor canal para falar comigo.',
    location: 'Belém, Pará, Brasil (UTC−3).',
    profiles: [
      { name: 'LinkedIn', detail: 'in/ronivaldo-junior', href: URLS.linkedin },
      { name: 'GitHub', detail: 'RFS-Junior', href: URLS.github },
      { name: 'GitLab', detail: 'junhfer', href: URLS.gitlab },
      { name: 'Currículo Lattes', detail: '3670423811311112', href: URLS.lattes },
      { name: 'Google Scholar', detail: 'Artigos e citações', href: URLS.scholar },
    ],
    copyright: '© 2026 Ronivaldo Ferreira',
  },
};

export default pt;
