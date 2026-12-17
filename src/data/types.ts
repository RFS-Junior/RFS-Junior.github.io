export interface Link {
  label: string;
  href: string;
}

/** Uma resposta pronta do chat "Pergunte-me algo". */
export interface ChatAnswer {
  /** Começos de palavras (sem acento, minúsculas) que levam a esta resposta. */
  stems: string[];
  text: string;
  action: string;
  href: string;
}

export type ChatKey = 'privacy' | 'services' | 'projects' | 'publications' | 'experience' | 'languages' | 'contact';

export interface Mission {
  icon: 'chat' | 'chart' | 'device';
  label: string;
  title: string;
  text: string;
  items: string[];
}

export interface QuestItem {
  /** Início em negrito, opcional. */
  strong?: string;
  text: string;
  link?: Link;
  /** Texto antes do link. Padrão: ' · '. */
  linkPrefix?: string;
}

export interface Quest {
  id: string;
  main?: boolean;
  icon: 'star' | 'heart' | 'utensils' | 'shield' | 'list';
  title: string;
  /** Linha curta na lista de missões. */
  listMeta: string;
  /** Linha abaixo do título, no painel. */
  meta: string;
  objective: string;
  rewards?: { value: string; label: string }[];
  rewardNote?: { text: string; link: Link };
  items: QuestItem[];
  tech?: string[];
}

export interface Phase {
  kind: 'job' | 'check' | 'lock';
  period: string;
  title: string;
  org?: string;
  text?: string;
  /** Marca a fase atual (selo e pulso no mapa). */
  current?: boolean;
  link?: Link;
}

export interface Badge {
  icon: 'book' | 'file' | 'award' | 'landmark' | 'mic' | 'globe';
  unlocked: string;
  title: string;
  text: string;
  /** Destaque com brilho na borda. */
  highlight?: boolean;
}

export interface Paper {
  year: string;
  title: string;
  /** Idioma do título, quando diferente do idioma da página (ex.: 'en'). */
  titleLang?: string;
  authors: string[];
  venue: string;
  link: Link;
}

export interface SiteContent {
  lang: 'pt-BR' | 'en';
  /** Caminho desta página a partir da base do site ('' ou 'en/'). */
  path: string;
  /** Caminho da página no outro idioma. */
  altPath: string;
  meta: { title: string; description: string; ogLocale: string; jobTitle: string };
  ui: {
    skip: string;
    navLabel: string;
    homeLabel: string;
    langLabel: string;
    profilesLabel: string;
    backToTop: string;
  };
  nav: Link[];
  hero: { role: string; lede: string[] };
  chat: {
    title: string;
    subtitle: string;
    photoAlt: string;
    inputLabel: string;
    placeholder: string;
    button: string;
    examplesLabel: string;
    examples: string[];
    /** Pergunta já respondida quando a página abre. */
    initial: string;
    answers: Record<ChatKey, ChatAnswer>;
    fallback: Omit<ChatAnswer, 'stems'>;
  };
  services: {
    id: string;
    kicker: string;
    title: string;
    intro: string;
    listLabel: string;
    includedLabel: string;
    items: Mission[];
    cta: { label: string; note: string; subject: string };
  };
  projects: {
    id: string;
    kicker: string;
    title: string;
    intro: string;
    listLabel: string;
    mainLabel: string;
    sideLabel: string;
    sideTag: string;
    doneTag: string;
    objectiveLabel: string;
    rewardsLabel: string;
    doneItemsLabel: string;
    techLabel: string;
    quests: Quest[];
  };
  journey: {
    id: string;
    kicker: string;
    title: string;
    intro: string;
    listLabel: string;
    currentLabel: string;
    phases: Phase[];
  };
  achievements: {
    id: string;
    kicker: string;
    title: string;
    intro: string;
    listLabel: string;
    badges: Badge[];
    papersTitle: string;
    papersLabel: string;
    links: Link[];
    papers: Paper[];
  };
  contact: {
    id: string;
    kicker: string;
    title: string;
    lead: string;
    button: string;
    location: string;
    profiles: { name: string; detail: string; href: string }[];
    copyright: string;
  };
}
