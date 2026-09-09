export interface Project {
  slug: string;
  title: string;
  category: string;
  summary: string;
  challenge: string;
  solution: string;
  techStack: string[];
  outcomes: string[];
  image?: string;
  githubUrl?: string;
}

export * from './devto';

