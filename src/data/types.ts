export interface Link {
  label: string;
  href: string;
}

export interface MapLabel {
  text: string;
  x: number;
  y: number;
  anchor: 'start' | 'middle' | 'end';
}

export interface Paper {
  year: string;
  title: string;
  /** Idioma do título, quando diferente do idioma da página (ex.: 'en'). */
  titleLang?: string;
  authors: string[];
  type: 'conference' | 'journal';
  venue: string;
  link: Link;
}

export interface Talk {
  meta: string;
  event: string;
  title: string;
  titleLang?: string;
}

export interface Service {
  icon: 'chat' | 'document' | 'pipeline' | 'chart';
  title: string;
  text: string;
  example: string;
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
    techLabel: string;
    careerLabel: string;
    papersLabel: string;
    profilesLabel: string;
    exampleLabel: string;
    backToTop: string;
    conference: string;
    journal: string;
  };
  nav: Link[];
  hero: { role: string; lede: string[]; contact: string; projects: string; photoAlt: string };
  projects: {
    id: string;
    title: string;
    intro: string;
    feature: {
      title: string;
      meta: string;
      subtitle: string;
      text: string;
      metrics: { value: string; label: string }[];
      note: string;
      figure: {
        ariaLabel: string;
        labels: MapLabel[];
        captionBefore: string;
        captionLink: string;
        captionAfter: string;
      };
      streams: { title: string; text: string }[];
      tech: string[];
    };
    otherTitle: string;
    otherNote: string;
    cards: { title: string; meta: string; text: string }[];
  };
  experience: {
    id: string;
    title: string;
    intro: string;
    /** Botões de currículo. Sem href, o botão não aparece. */
    resumes: Link[];
    jobs: { dates: string; role: string; org: string; text: string }[];
    earlyTitle: string;
    early: { title: string; meta: string; text: string }[];
    eduTitle: string;
    eduLabel: string;
    education: { title: string; text: string }[];
    langLabel: string;
    languages: { name: string; level: string }[];
  };
  publications: {
    id: string;
    title: string;
    intro: string;
    links: Link[];
    award: { name: string; rest: string };
    papers: Paper[];
    talksTitle: string;
    talks: Talk[];
    visitTitle: string;
    visit: { alt: string; before: string; talk: string; talkLang?: string; after: string };
  };
  services: { id: string; title: string; intro: string; items: Service[] };
  contact: {
    id: string;
    title: string;
    lead: string;
    location: string;
    profiles: { name: string; detail: string; href: string }[];
    copyright: string;
  };
}
