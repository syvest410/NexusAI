export type ClientSiteTheme = 'forest' | 'slate' | 'blue';

export interface ClientSiteService {
  title: string;
  description: string;
  outcome: string;
}

export interface ClientSiteStep {
  title: string;
  description: string;
}

export interface ClientSiteProject {
  title: string;
  category: string;
  description: string;
  /** A short, factual note. Do not invent customer outcomes or credentials. */
  note?: string;
}

export interface ClientSiteFaq {
  question: string;
  answer: string;
}

export interface ClientSiteConfig {
  /** Business identity and content must be supplied and approved by the client. */
  businessName: string;
  tradeLabel: string;
  headline: string;
  introduction: string;
  serviceArea: string;
  theme: ClientSiteTheme;
  primaryAction: {
    label: string;
    href: string;
  };
  services: ClientSiteService[];
  /** Optional differentiator, only when it can be substantiated. */
  differentiator?: {
    heading: string;
    body: string;
  };
  process: ClientSiteStep[];
  /** Use only real, authorized projects. Leave empty when no approved references exist. */
  projects?: ClientSiteProject[];
  faqs?: ClientSiteFaq[];
  contact: {
    /** Use customer-approved, monitored contact details only. */
    email?: string;
    phone?: string;
    address?: string;
    responseExpectation: string;
  };
  /** Required for any public demo using fictional/sample business content. */
  demoNotice?: string;
}
