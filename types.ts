export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  content: string; // HTML or Markdown string
}

export interface Solution {
  id: string;
  title: string;
  description: string;
  icon: string;
  benefits: string[];
  ctaLink: string;
}

export interface CaseStudy {
  id: string;
  company: string;
  industry: string;
  result: string;
  description: string;
  stats: { label: string; value: string }[];
}

export interface MetaSEO {
  title: string;
  description: string;
  canonical?: string;
  schema?: object; // JSON-LD
  noIndex?: boolean;
}

export enum Industry {
  REAL_ESTATE = "Real Estate",
  ECOMMERCE = "E-Commerce",
  HEALTHCARE = "Healthcare",
  LEGAL = "Legal",
  FINANCE = "Finance",
  MARKETING = "Marketing AGENCY"
}
