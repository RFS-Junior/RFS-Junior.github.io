import type { SiteContent } from './types';
import { TALK_2026, URLS } from './shared';

const en: SiteContent = {
  lang: 'en',
  path: 'en/',
  altPath: '',
  meta: {
    title: 'Ronivaldo Ferreira | AI and Machine Learning Engineer',
    description:
      'AI and Machine Learning Engineer. Natural language processing, LLM applications such as assistants and agents, and machine learning pipelines.',
    ogLocale: 'en_US',
    jobTitle: 'AI and Machine Learning Engineer',
  },
  ui: {
    skip: 'Skip to content',
    navLabel: 'Main',
    homeLabel: 'Ronivaldo Ferreira, home',
    langLabel: 'Language',
    techLabel: 'Main technologies used in Brasil Participativo',
    careerLabel: 'Career',
    papersLabel: 'Published papers',
    profilesLabel: 'Profiles',
    backToTop: 'Back to top',
    conference: 'Conference',
    journal: 'Journal',
  },
  nav: [
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Publications', href: '#publications' },
    { label: 'Services', href: '#services' },
    { label: 'Contact', href: '#contact' },
  ],
  hero: {
    role: 'AI and Machine Learning Engineer',
    lede: [
      'I develop artificial intelligence solutions for text and data: natural language processing models, LLM applications such as assistants and agents, and machine learning pipelines.',
      'Over the past two years, I worked on Brasil Participativo, the Brazilian federal government’s national civic participation platform. I am a master’s student in Computer Science at UFPA, researching software engineering for machine learning systems.',
    ],
    photoAlt: 'Ronivaldo Ferreira',
  },
  projects: {
    id: 'projects',
    title: 'Projects',
    intro: 'Institutional projects I have worked on, from AI for civic participation to cross-platform apps.',
    feature: {
      title: 'Brasil Participativo',
      meta: 'LAPPIS, University of Brasília, 2025–2026',
      subtitle: 'AI to organize tens of thousands of proposals submitted by citizens.',
      text: 'On the federal government’s national civic participation platform, I developed NLP pipelines and LLM applications to cluster, classify and analyze proposals from the public.',
      metrics: [
        { value: '+47.5%', label: 'in alignment with the government taxonomy (relative ARI gain)' },
        { value: '+22.4%', label: 'in topic coherence' },
      ],
      note: 'Results of semi-supervised topic modeling with BERTopic on more than 10,000 proposals, evaluated against LLM-generated reference labels.',
      codeLink: { label: 'Topic modeling code on GitLab', href: URLS.codeTopicModeling },
      figure: {
        ariaLabel:
          'Illustration: citizen proposals clustered into six topics, such as health, education and urban mobility',
        labels: [
          { text: 'Health', x: 140, y: 52, anchor: 'middle' },
          { text: 'Education', x: 392, y: 34, anchor: 'middle' },
          { text: 'Urban mobility', x: 468, y: 178, anchor: 'middle' },
          { text: 'Environment', x: 262, y: 180, anchor: 'middle' },
          { text: 'Public safety', x: 90, y: 404, anchor: 'middle' },
          { text: 'Culture', x: 412, y: 396, anchor: 'start' },
        ],
        captionBefore:
          'Fig. 1. Proposals clustered by topic with BERTopic (illustration). The semantic clustering stage is described in the ',
        captionLink: 'ENIAC 2025 paper',
        captionAfter: '.',
      },
      streams: [
        {
          title: 'Local LLM pre-labeling',
          text: 'Classification of more than 10,000 documents into 36 classes with the Gemma 3 (12B) model running locally, with no data sent to third parties.',
        },
        {
          title: 'Model benchmark',
          text: 'Comparison of 4 ML configurations across 40 runs, covering class balancing, LLM-generated synthetic data, performance and latency.',
        },
        {
          title: 'Engagement profiles',
          text: 'Analysis of 24.7K proposals and 1.65M votes with three indicators that classify the support for proposals into five engagement profiles.',
          link: { label: 'Code on GitLab', href: URLS.codeEngagement },
        },
        {
          title: 'Writing assistant',
          text: 'Co-developed prototype with 3 services: ML scoring, LLM clarification and rewriting, automated evaluation and guardrails.',
          link: { label: 'Code on GitLab', href: URLS.codeAssistant },
        },
      ],
      tech: ['Python', 'BERTopic', 'Ollama', 'scikit-learn', 'Airflow', 'MLflow'],
    },
    otherTitle: 'Other projects',
    otherNote: 'Cross-platform apps built with Flutter and Firebase.',
    cards: [
      {
        title: 'FormHansen',
        meta: 'FADESP, 2024–2025',
        text: 'Web and mobile app that supports leprosy diagnosis and primary care training. I worked on requirements, prototypes, data integration and development.',
      },
      {
        title: 'VigiFome',
        meta: 'UFPA, 2022–2023',
        text: 'App to report and monitor cases of severe food insecurity in Belém, where hunger became a mandatory notifiable condition.',
      },
      {
        title: 'Guardiões da Saúde na Escola',
        meta: 'UFPA, 2021–2022',
        text: 'App to monitor COVID-19 cases among students and staff of Belém’s municipal schools and support a safe return to class.',
      },
      {
        title: 'Conecta Startup Brasil',
        meta: 'Geevo, Jan–Apr 2024',
        text: 'Cross-platform task manager developed in this national innovation program, allowing teams to organize and track projects in real time.',
      },
    ],
  },
  experience: {
    id: 'experience',
    title: 'Experience',
    intro: 'More than four years of experience in software engineering, two of them focused on data and artificial intelligence.',
    // To show résumé buttons, put the PDFs in public/cv/ and fill in href
    // (e.g. { label: 'Download résumé (PDF)', href: 'cv/ronivaldo-ferreira-en.pdf' }).
    resumes: [],
    jobs: [
      {
        dates: 'Jan 2025 – Nov 2026',
        role: 'Machine Learning Engineer',
        org: 'LAPPIS, University of Brasília',
        text: 'AI solutions for Brasil Participativo: topic modeling, text classification, LLM applications and chatbots. Implemented ML pipelines with FastAPI, Docker, MLflow and Airflow, from experimentation to model operation.',
      },
      {
        dates: 'Jul 2024 – Oct 2025',
        role: 'Software Developer',
        org: 'FADESP',
        text: 'Web and mobile features for FormHansen, an app that supports leprosy diagnosis and primary care training, covering requirements, prototyping, data integration and delivery.',
      },
      {
        dates: 'Jul 2022 – May 2024',
        role: 'Software Developer',
        org: 'Geevo',
        text: 'Cross-platform applications and Node.js REST integrations between Firebase, Gmail and Pipefy, from MVP to maintenance, in an agile Scrum team. Took part in the Conecta Startup Brasil program.',
      },
      {
        dates: 'Aug 2021 – Jul 2022',
        role: 'Software Developer, public health projects',
        org: 'UFPA',
        text: 'Cross-platform apps developed in university extension projects with Belém’s municipal health services, including Guardiões da Saúde na Escola, VigiFome and Pets, an app for animal vaccination campaigns.',
      },
    ],
    earlyTitle: 'Early career',
    early: [
      {
        title: 'Editorial Assistant',
        meta: 'JSERD, Brazilian Computer Society, 2021–2022',
        text: 'Reviewed and formatted scientific papers, wrote monthly reports and promoted published articles.',
      },
      {
        title: 'Undergraduate Researcher (CNPq)',
        meta: 'UFPA, in partnership with UFPE, 2020–2021',
        text: 'Mined software repositories with Python and analyzed flaky tests in five languages. The study led to the IEEE TSE paper.',
      },
      {
        title: 'Web Developer',
        meta: 'UFPA, 2019–2020',
        text: 'Internal systems with PHP, JavaScript and MySQL, in an agile team using Scrum, Git and Trello.',
      },
      {
        title: 'IT Intern',
        meta: 'ICA, UFPA, 2018',
        text: 'Managed IT assets and maintained the institutional website.',
      },
    ],
    eduTitle: 'Education and languages',
    education: [
      {
        tag: 'MSc',
        period: '2025 – present',
        title: 'Computer Science',
        institution: 'Federal University of Pará (UFPA)',
        text: 'Software Engineering. Coursework completed; defense expected between December 2026 and January 2027.',
      },
      {
        tag: 'BSc',
        period: '2018 – 2024',
        title: 'Information Systems',
        institution: 'Federal University of Pará (UFPA)',
        text: 'Thesis on Cognitive-Driven Development with novice Flutter developers.',
      },
    ],
    langTag: 'Languages',
    languages: [
      { name: 'Portuguese', level: 'Native' },
      { name: 'English', level: 'Advanced technical reading; intermediate speaking and writing' },
    ],
  },
  publications: {
    id: 'publications',
    title: 'Publications',
    intro: 'Research in software engineering and applied AI, published in a journal and at conferences in the field.',
    links: [
      { label: 'Lattes CV', href: URLS.lattes },
      { label: 'Google Scholar', href: URLS.scholar },
    ],
    award: { name: 'Distinguished Artifacts Award', rest: 'at OpenScienSE 2024' },
    papers: [
      {
        year: '2022',
        title: 'Test Flakiness Across Programming Languages',
        authors: ['Costa, K.', 'Ferreira, R.', 'Pinto, G.', 'd’Amorim, M.', 'Miranda, B.'],
        type: 'journal',
        venue: 'IEEE Transactions on Software Engineering',
        link: { label: 'DOI', href: URLS.tse2022 },
      },
      {
        year: '2024',
        title: 'Assisting Novice Developers Learning in Flutter Through Cognitive-Driven Development',
        authors: ['Ferreira, R.', 'Pinto, V. H. S. C.', 'Souza, C. R. B.', 'Pinto, G.'],
        type: 'conference',
        venue: 'SBES 2024, Curitiba',
        link: { label: 'Read paper', href: URLS.sbes2024 },
      },
      {
        year: '2025',
        title: 'Semantic Clustering of Civic Proposals: A Case Study on Brazil’s National Participation Platform',
        authors: ['Ferreira, R.', 'Silva, G.', 'Aguiar, C. S. R.', 'Pinto, G.'],
        type: 'conference',
        venue: 'ENIAC 2025, Fortaleza, pp. 700–711',
        link: { label: 'Read paper', href: URLS.eniac2025 },
      },
      {
        year: '2026',
        title: 'User Story Mapping e Product Backlog Building para criação de Backlogs: um Relato de Experiência',
        titleLang: 'pt-BR',
        authors: ['Matos, S. C. M.', 'Ferreira, R.', 'Lima, J. P. V.', 'Pinto, V. H. S. C.'],
        type: 'conference',
        venue: 'SBES 2026, Education track',
        link: { label: 'View on CBSoft', href: URLS.sbes2026 },
      },
    ],
    talksTitle: 'Presentations',
    talks: [
      { meta: '2026, São Paulo', event: '6th LATAM School in Software Engineering', title: TALK_2026 },
      {
        meta: '2025, Recife',
        event: '5th LATAM School in Software Engineering',
        title: 'Automated Document Categorization for Legacy Public Systems',
      },
      {
        meta: '2025, Fortaleza',
        event: 'ENIAC 2025, paper presentation',
        title: 'Semantic Clustering of Civic Proposals: A Case Study on Brazil’s National Participation Platform',
      },
      {
        meta: '2024, Curitiba',
        event: 'SBES 2024, paper presentation',
        title: 'Assisting Novice Developers Learning in Flutter Through Cognitive-Driven Development',
      },
    ],
    visitTitle: 'Visiting student',
    visit: {
      alt: 'Ronivaldo Ferreira next to the Queen’s University welcome sign in Kingston, Canada',
      before:
        'In September 2026, I completed a 15-day research visit to Queen’s University in Kingston, Canada, hosted by PRISM, a software engineering research lab at the School of Computing. The visit was part of my master’s research and was supported by CNPq and PPGCOMP/UFPA. During the visit, I gave the talk ',
      talk: TALK_2026,
      after:
        ', on requirements engineering for machine learning in the public sector. This work resulted in a paper that is currently under review.',
    },
  },
  services: {
    id: 'services',
    title: 'Services',
    intro: 'On-demand projects in artificial intelligence, data and apps for companies, public agencies and research teams.',
    items: [
      {
        icon: 'chat',
        title: 'AI agents and chatbots',
        text: 'Assistants that answer questions, carry out tasks and serve customers on WhatsApp, Telegram or your website.',
        items: [
          'Automated customer service on WhatsApp, Telegram or your website',
          'Answers based on your company’s documents',
          'Option to run on your own server, with no data sent to third parties',
        ],
      },
      {
        icon: 'document',
        title: 'Text analysis and automation',
        text: 'Automatic organization of large volumes of documents, messages and forms.',
        items: [
          'Automatic document classification and triage',
          'Topic organization based on your team’s categories',
          'Extraction of key data from documents and messages',
        ],
      },
      {
        icon: 'pipeline',
        title: 'Machine learning and data analysis',
        text: 'Models and analyses that move beyond the prototype and run reliably in your team’s daily work.',
        items: [
          'Models integrated into your systems and updated automatically',
          'Choosing the model with the best balance of quality and speed',
          'Data analysis and reports to support decisions',
        ],
      },
      {
        icon: 'device',
        title: 'Cross-platform apps',
        text: 'Android, iOS and web apps that organize your team’s work, with information updated in real time.',
        items: [
          'Available on phones, tablets and computers',
          'Integration with email and management tools',
          'Publishing on Google Play and the App Store',
        ],
      },
    ],
    quote: {
      text: 'To request a quote, send a brief description of the project and the available data.',
      label: 'Request a quote',
      subject: 'Quote request',
    },
  },
  contact: {
    id: 'contact',
    title: 'Contact',
    lead: 'For project proposals, job opportunities or research collaborations, please get in touch by email.',
    button: 'Get in touch',
    location: 'Belém, Pará, Brazil (UTC−3)',
    profiles: [
      { name: 'LinkedIn', detail: 'in/ronivaldo-junior', href: URLS.linkedin },
      { name: 'GitHub', detail: 'RFS-Junior', href: URLS.github },
      { name: 'GitLab', detail: 'junhfer', href: URLS.gitlab },
      { name: 'Google Scholar', detail: 'Papers and citations', href: URLS.scholar },
      { name: 'Lattes CV', detail: 'Lattes Platform (CNPq)', href: URLS.lattes },
    ],
    copyright: '© 2026 Ronivaldo Ferreira',
  },
};

export default en;
