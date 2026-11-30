import type { SiteContent } from './types';
import { TALK_2026, URLS } from './shared';

const en: SiteContent = {
  lang: 'en',
  path: 'en/',
  altPath: '',
  meta: {
    title: 'Ronivaldo Ferreira | AI and Machine Learning Engineer',
    description:
      'AI and Machine Learning Engineer. NLP pipelines, LLM applications, MLOps and software engineering research.',
    ogLocale: 'en_US',
    jobTitle: 'AI and Machine Learning Engineer',
  },
  ui: {
    skip: 'Skip to content',
    navLabel: 'Main',
    homeLabel: 'Ronivaldo Ferreira, home',
    techLabel: 'Main technologies used in Brasil Participativo',
    careerLabel: 'Career',
    papersLabel: 'Published papers',
    profilesLabel: 'Profiles',
    exampleLabel: 'Example:',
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
      'I build NLP pipelines, machine learning models, LLM applications and APIs, combining software engineering with model evaluation.',
      'For the past two years, I have applied this to Brasil Participativo, the Brazilian federal government’s national civic participation platform.',
    ],
    contact: 'Email me',
    projects: 'See projects',
    photoAlt: 'Ronivaldo Ferreira',
  },
  projects: {
    id: 'projects',
    title: 'Projects',
    intro: 'Institutional projects I have worked on, from AI for civic participation to public health apps.',
    feature: {
      title: 'Brasil Participativo',
      meta: 'LAPPIS, University of Brasília, 2025–2026',
      subtitle: 'AI to organize tens of thousands of proposals submitted by citizens.',
      text: 'On the federal government’s national civic participation platform, I developed NLP pipelines and LLM applications to cluster, classify and analyze what people propose.',
      metrics: [
        { value: '+47.5%', label: 'in alignment with the government taxonomy (relative ARI gain)' },
        { value: '+22.4%', label: 'in topic coherence' },
      ],
      note: 'Results of semi-supervised topic modeling with BERTopic on more than 10,000 proposals, evaluated against LLM-generated reference labels.',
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
          text: 'More than 10,000 documents labeled across 36 classes in under 95 minutes, with Gemma 3 (12B) running locally.',
        },
        {
          title: 'Model benchmark',
          text: '4 ML configurations across 40 end-to-end runs, comparing class balancing, LLM-generated synthetic data, predictive performance and latency.',
        },
        {
          title: 'Engagement profiles',
          text: 'Analysis of 24.7K proposals, 1.65M votes and 54K comments with three indicators (single-purpose accounts, 24-hour peaks and shared supporters) that classify support into five profiles, from organic to flash mobilization.',
        },
        {
          title: 'Writing assistant',
          text: 'Co-developed prototype with 3 services: ML scoring, LLM clarification and rewriting, automated evaluation and guardrails.',
        },
      ],
      tech: ['Python', 'BERTopic', 'Ollama', 'scikit-learn', 'Airflow', 'MLflow'],
    },
    otherTitle: 'Other projects',
    otherNote: 'The applications were developed using Flutter and Firebase.',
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
        text: 'In this national innovation program, I helped develop a collaborative task management platform for teams to track projects in real time.',
      },
    ],
  },
  experience: {
    id: 'experience',
    title: 'Experience',
    intro: '4+ years in software engineering, 2 of them in data and AI.',
    // Put the PDFs in public/cv/ and fill in href (e.g. 'cv/ronivaldo-ferreira-en.pdf').
    resumes: [
      { label: 'Download résumé (PDF)', href: '' },
      { label: 'Résumé in Portuguese', href: '' },
    ],
    jobs: [
      {
        dates: 'Jan 2025 – Nov 2026',
        role: 'Machine Learning Engineer',
        org: 'LAPPIS, University of Brasília',
        text: 'NLP, topic modeling, text classification and LLM applications for Brasil Participativo, with ML pipelines on FastAPI, Docker, MLflow and Airflow.',
      },
      {
        dates: 'Jul 2024 – Oct 2025',
        role: 'Software Developer',
        org: 'FADESP',
        text: 'Web and mobile features for FormHansen, an app that supports leprosy diagnosis: requirements, data integration, debugging and delivery.',
      },
      {
        dates: 'Jul 2022 – May 2024',
        role: 'Software Developer',
        org: 'Geevo',
        text: 'Task management features and Node.js REST integrations between Firebase, Gmail and Pipefy, from MVP to maintenance. Joined as an IT intern in 2022.',
      },
      {
        dates: 'Aug 2021 – Jul 2022',
        role: 'Software Developer, public health projects',
        org: 'UFPA',
        text: 'Cross-platform apps for Belém’s municipal health services: Guardiões da Saúde na Escola and VigiFome.',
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
    eduLabel: 'Education',
    education: [
      {
        title: 'MSc in Computer Science',
        text: 'UFPA, since 2025. Software Engineering; coursework completed, defense expected between December 2026 and January 2027.',
      },
      {
        title: 'BSc in Information Systems',
        text: 'UFPA, 2018–2024. Thesis on Cognitive-Driven Development with novice Flutter developers.',
      },
    ],
    langLabel: 'Languages',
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
        year: '2026',
        title: 'User Story Mapping e Product Backlog Building para criação de Backlogs: um Relato de Experiência',
        titleLang: 'pt-BR',
        authors: ['Matos, S. C. M.', 'Ferreira, R.', 'Lima, J. P. V.', 'Pinto, V. H. S. C.'],
        type: 'conference',
        venue: 'SBES 2026, Education track',
        link: { label: 'View on CBSoft', href: URLS.sbes2026 },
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
        year: '2024',
        title: 'Assisting Novice Developers Learning in Flutter Through Cognitive-Driven Development',
        authors: ['Ferreira, R.', 'Pinto, V. H. S. C.', 'Souza, C. R. B.', 'Pinto, G.'],
        type: 'conference',
        venue: 'SBES 2024, Curitiba',
        link: { label: 'Read paper', href: URLS.sbes2024 },
      },
      {
        year: '2022',
        title: 'Test Flakiness Across Programming Languages',
        authors: ['Costa, K.', 'Ferreira, R.', 'Pinto, G.', 'd’Amorim, M.', 'Miranda, B.'],
        type: 'journal',
        venue: 'IEEE Transactions on Software Engineering',
        link: { label: 'DOI', href: URLS.tse2022 },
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
    intro: 'Areas where I can work with companies, public agencies and research groups.',
    items: [
      {
        icon: 'chat',
        title: 'LLM applications',
        text: 'Assistants, RAG and agents with guardrails and automated evaluation. When your data can’t leave your infrastructure, I use local models such as Gemma via Ollama.',
        example: 'a writing assistant that clarifies and rewrites citizen proposals with an LLM.',
      },
      {
        icon: 'document',
        title: 'NLP for Portuguese text',
        text: 'Classification, topic modeling and pre-labeling of large text collections with BERTimbau, BERTopic and LLMs, aligned with the taxonomy your team already uses.',
        example: 'more than 10,000 documents pre-labeled across 36 classes in under 95 minutes.',
      },
      {
        icon: 'pipeline',
        title: 'ML pipelines and MLOps',
        text: 'From notebook to service: APIs with FastAPI, orchestration with Airflow, experiment tracking with MLflow and deployment with Docker.',
        example: 'an ML pipeline in the public sector, the topic of my talks at the 2026 LATAM School and at Queen’s University.',
      },
      {
        icon: 'chart',
        title: 'Model evaluation and data analysis',
        text: 'Reproducible benchmarks that compare models on performance and latency, and SQL and Python analyses that answer business questions.',
        example: '4 ML configurations compared across 40 runs, and engagement indicators for 1.65 million votes.',
      },
    ],
  },
  contact: {
    id: 'contact',
    title: 'Contact',
    lead: 'Email is the best way to reach me.',
    location: 'Belém, Pará, Brazil (UTC−3).',
    profiles: [
      { name: 'LinkedIn', detail: 'in/ronivaldo-junior', href: URLS.linkedin },
      { name: 'GitHub', detail: 'RFS-Junior', href: URLS.github },
      { name: 'GitLab', detail: 'junhfer', href: URLS.gitlab },
      { name: 'Lattes CV', detail: '3670423811311112', href: URLS.lattes },
      { name: 'Google Scholar', detail: 'Papers and citations', href: URLS.scholar },
    ],
    copyright: '© 2026 Ronivaldo Ferreira',
  },
};

export default en;
