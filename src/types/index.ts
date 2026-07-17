export type Service = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  icon: string;
  benefits: string[];
  process: string[];
  tools: string[];
  pricing: string;
  faq: { question: string; answer: string }[];
};

export type BlogPost = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  content: string[];
  readTime: string;
  featured?: boolean;
  date: string;
};

export type PortfolioProject = {
  title: string;
  category: string;
  description: string;
  results: string[];
  technology: string[];
  testimonial: string;
};
