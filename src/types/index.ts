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

export interface Service {
  icon: string;
  title: string;
  description: string;
}

export interface Experience {
  title: string;
  period: string;
  description: string;
  current: boolean;
}
