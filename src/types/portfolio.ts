export type ProjectCategory = 'AI & ML' | 'Backend & Full-Stack' | 'Systems & Tools';

export interface ProjectDetail {
  id: string;
  repoName: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  year: string;
  primaryLanguage: string;
  stack: string[];
  summary: string;
  highlights: string[];
  githubUrl: string;
  liveUrl?: string;
  image?: string;
  artworkVariant?: 'extension' | 'editorial-feed' | 'default';
  featuredLayout?: 'wide' | 'standard';
  editorialIndex?: string;
}

export interface GitHubRepo {
  name: string;
  description: string | null;
  language: string | null;
  stars: number;
  forks: number;
  fork: boolean;
  homepage: string | null;
  html_url: string;
  size: number;
  pushed_at: string;
  created_at: string;
}

export interface StackGroup {
  index: string;
  title: string;
  description: string;
  tools: string[];
}

export interface ProfileInfo {
  name: string;
  firstName: string;
  handle: string;
  role: string;
  email: string;
  githubUrl: string;
  avatarUrl: string;
  memberSince: string;
  tagline: string;
  aboutLead: string;
  aboutDetails: string;
}
