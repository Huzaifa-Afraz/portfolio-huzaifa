export interface Project {
  title: string;
  subtitle: string;
  tags: string[];
  problem: string;
  solution: string;
  results: string;
  features: string[];
  role: string;
  link?: string;
}

export interface Skill {
  category: string;
  items: string[];
}

export interface Service {
  title: string;
  description: string;
  includes: string[];
  deliverable: string;
}

export interface Experience {
  period: string;
  title: string;
  company: string;
  location?: string;
  description: string;
  highlights: string[];
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface Stat {
  value: string;
  label: string;
  description: string;
}
