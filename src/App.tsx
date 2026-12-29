import { useCallback, useEffect, useMemo, useState } from 'react';
import { AboutContact } from './components/AboutContact';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProjectModal } from './components/ProjectModal';
import { RepoExplorer } from './components/RepoExplorer';
import { SelectedWorks } from './components/SelectedWorks';
import { StackSection } from './components/StackSection';
import { SystemsArchive } from './components/SystemsArchive';
import { INITIAL_REPOS, PROFILE } from './data/portfolioData';
import type { GitHubRepo, ProjectDetail } from './types/portfolio';

interface RawGitHubRepo {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  homepage: string | null;
  html_url: string;
  size: number;
  pushed_at: string;
  created_at: string;
}

export default function App() {
  const [repos, setRepos] = useState<GitHubRepo[]>(INITIAL_REPOS);
  const [syncState, setSyncState] = useState<'idle' | 'loading' | 'synced' | 'fallback'>('idle');
  const [lastSyncedLabel, setLastSyncedLabel] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectDetail | null>(null);

  const syncWithGitHub = useCallback(async () => {
    setSyncState('loading');
    try {
      const response = await fetch(
        `https://api.github.com/users/${PROFILE.handle}/repos?per_page=100&sort=updated`,
        { headers: { Accept: 'application/vnd.github+json' } }
      );
      if (!response.ok) {
        setSyncState('fallback');
        return;
      }
      const data = (await response.json()) as RawGitHubRepo[];
      if (!Array.isArray(data) || data.length === 0) {
        setSyncState('fallback');
        return;
      }

      const normalized: GitHubRepo[] = data.map((repo) => ({
        name: repo.name,
        description: repo.description,
        language: repo.language,
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        fork: repo.fork,
        homepage: repo.homepage,
        html_url: repo.html_url,
        size: repo.size,
        pushed_at: repo.pushed_at,
        created_at: repo.created_at,
      }));

      setRepos(normalized);
      setLastSyncedLabel(
        new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      );
      setSyncState('synced');
    } catch {
      setSyncState('fallback');
    }
  }, []);

  useEffect(() => {
    void syncWithGitHub();
  }, [syncWithGitHub]);

  const activeLanguageCount = useMemo(() => {
    const langs = new Set<string>();
    for (const repo of repos) {
      if (repo.language) langs.add(repo.language);
    }
    return langs.size;
  }, [repos]);

  const aiProjectCount = useMemo(() => {
    const aiPattern = /(rag|ai|blogai|heart|churn|higher-study|research)/i;
    return repos.filter((repo) => aiPattern.test(`${repo.name} ${repo.description ?? ''}`)).length;
  }, [repos]);

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#0B1220]">
      <Header />

      <main>
        <Hero
          totalRepos={repos.length}
          activeLanguageCount={activeLanguageCount}
          aiProjectCount={aiProjectCount}
        />

        <SelectedWorks onSelectProject={setSelectedProject} />

        <SystemsArchive onSelectProject={setSelectedProject} />

        <StackSection repos={repos} />

        <RepoExplorer
          repos={repos}
          syncState={syncState}
          lastSyncedLabel={lastSyncedLabel}
          onRefresh={() => void syncWithGitHub()}
          onSelectProject={setSelectedProject}
        />

        <AboutContact />
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
