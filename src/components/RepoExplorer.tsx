import { useMemo, useState } from 'react';
import { ArrowUpRight, RefreshCw, Search } from 'lucide-react';
import { ALL_PROJECT_MAP, formatRepoSize, formatShortDate } from '../data/portfolioData';
import type { GitHubRepo, ProjectDetail } from '../types/portfolio';

type SortOption = 'updated' | 'name' | 'size';

interface RepoExplorerProps {
  repos: GitHubRepo[];
  syncState: 'idle' | 'loading' | 'synced' | 'fallback';
  lastSyncedLabel: string | null;
  onRefresh: () => void;
  onSelectProject: (project: ProjectDetail) => void;
}

export function RepoExplorer({
  repos,
  syncState,
  lastSyncedLabel,
  onRefresh,
  onSelectProject,
}: RepoExplorerProps) {
  const [query, setQuery] = useState('');
  const [languageFilter, setLanguageFilter] = useState('All');
  const [sortBy, setSortBy] = useState<SortOption>('updated');
  const [includeEmpty, setIncludeEmpty] = useState(false);

  const availableLanguages = useMemo(() => {
    const langs = new Set<string>();
    for (const repo of repos) {
      if (repo.language) langs.add(repo.language);
    }
    return ['All', ...Array.from(langs).sort()];
  }, [repos]);

  const filteredRepos = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return repos
      .filter((repo) => {
        if (!includeEmpty && repo.size === 0) return false;
        if (languageFilter !== 'All' && repo.language !== languageFilter) return false;
        if (!normalizedQuery) return true;
        return (
          repo.name.toLowerCase().includes(normalizedQuery) ||
          (repo.description ?? '').toLowerCase().includes(normalizedQuery) ||
          (repo.language ?? '').toLowerCase().includes(normalizedQuery)
        );
      })
      .sort((a, b) => {
        if (sortBy === 'name') return a.name.localeCompare(b.name);
        if (sortBy === 'size') return b.size - a.size;
        return new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime();
      });
  }, [repos, query, languageFilter, sortBy, includeEmpty]);

  const hiddenEmptyCount = repos.filter((r) => r.size === 0).length;

  return (
    <section id="all-repos" className="border-b border-[#DDE2EA]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 py-16 sm:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#1D4ED8] mb-2">All Repositories</p>
            <h2 className="font-display text-3xl sm:text-[38px] font-bold tracking-[-0.025em] leading-[1.12] text-[#0B1220]">
              Live GitHub directory
            </h2>
            <p className="mt-2.5 text-sm text-[#435065]">
              {syncState === 'synced' && lastSyncedLabel
                ? `Synced from github.com/omasenikita at ${lastSyncedLabel}.`
                : syncState === 'loading'
                  ? 'Fetching latest repository list from GitHub…'
                  : 'Showing verified snapshot from github.com/omasenikita.'}
            </p>
          </div>

          <button
            type="button"
            onClick={onRefresh}
            disabled={syncState === 'loading'}
            className="inline-flex items-center gap-2 rounded-lg border border-[#C7D0DC] bg-[#FFFFFF] px-4 py-2.5 text-sm font-medium text-[#0B1220] whitespace-nowrap shrink-0 self-start md:self-auto hover:border-[#1D4ED8] hover:text-[#1D4ED8] disabled:opacity-60 transition-colors cursor-pointer"
          >
            <RefreshCw
              className={`h-4 w-4 ${syncState === 'loading' ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            <span>Refresh from GitHub</span>
          </button>
        </div>

        {/* Search, filter & sort controls */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 pb-6 border-b border-[#C7D0DC]">
          <div className="sm:col-span-5 relative">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#647287]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search repositories or topics…"
              aria-label="Search repositories"
              className="w-full rounded-lg border border-[#C7D0DC] bg-[#FFFFFF] pl-10 pr-4 py-2.5 text-sm text-[#0B1220] placeholder:text-[#647287] focus:border-[#1D4ED8]"
            />
          </div>

          <div className="sm:col-span-3">
            <select
              value={languageFilter}
              onChange={(e) => setLanguageFilter(e.target.value)}
              aria-label="Filter by programming language"
              className="w-full rounded-lg border border-[#C7D0DC] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#0B1220] focus:border-[#1D4ED8]"
            >
              {availableLanguages.map((lang) => (
                <option key={lang} value={lang}>
                  {lang === 'All' ? 'All Languages' : lang}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-4 flex items-center justify-between sm:justify-end gap-4">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort repositories"
              className="w-full sm:w-auto rounded-lg border border-[#C7D0DC] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#0B1220] focus:border-[#1D4ED8]"
            >
              <option value="updated">Recently Updated</option>
              <option value="name">Alphabetical (A–Z)</option>
              <option value="size">Largest Size</option>
            </select>
          </div>

          {hiddenEmptyCount > 0 && (
            <div className="sm:col-span-12 flex flex-wrap items-center justify-between gap-2 pt-2 text-xs text-[#647287]">
              <span className="tabular-nums">
                Showing {filteredRepos.length} of {repos.length} repositories
              </span>
              <label className="inline-flex items-center gap-2 cursor-pointer select-none text-[#435065] hover:text-[#0B1220]">
                <input
                  type="checkbox"
                  checked={includeEmpty}
                  onChange={(e) => setIncludeEmpty(e.target.checked)}
                  className="h-4 w-4 rounded border-[#C7D0DC] accent-[#1D4ED8]"
                />
                <span>Include empty starter repos ({hiddenEmptyCount})</span>
              </label>
            </div>
          )}
        </div>

        {/* Repository table list */}
        {filteredRepos.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-base font-medium text-[#0B1220]">No matching repositories</p>
            <p className="mt-1 text-sm text-[#647287]">
              Try clearing the search query or switching the language filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setLanguageFilter('All');
              }}
              className="mt-4 text-sm font-medium text-[#1D4ED8] hover:underline cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#DDE2EA] text-xs font-medium text-[#647287]">
                  <th className="py-3.5 pr-6 font-medium">Repository</th>
                  <th className="py-3.5 px-4 font-medium hidden md:table-cell">Language</th>
                  <th className="py-3.5 px-4 font-medium hidden sm:table-cell">Size</th>
                  <th className="py-3.5 px-4 font-medium hidden sm:table-cell">Updated</th>
                  <th className="py-3.5 pl-4 font-medium text-right">Links</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DDE2EA]">
                {filteredRepos.map((repo) => {
                  const curated = ALL_PROJECT_MAP[repo.name];
                  return (
                    <tr
                      key={repo.name}
                      className="group transition-colors duration-150 hover:bg-[#FFFFFF]"
                    >
                      <td className="py-4 pr-6 align-top">
                        <div className="flex flex-wrap items-baseline gap-2">
                          {curated ? (
                            <button
                              type="button"
                              onClick={() => onSelectProject(curated)}
                              className="font-display text-base font-semibold text-[#0B1220] hover:text-[#1D4ED8] transition-colors cursor-pointer text-left"
                            >
                              {repo.name}
                            </button>
                          ) : (
                            <a
                              href={repo.html_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-display text-base font-semibold text-[#0B1220] hover:text-[#1D4ED8] transition-colors"
                            >
                              {repo.name}
                            </a>
                          )}
                          {repo.fork && (
                            <span className="text-xs text-[#647287]">· Fork</span>
                          )}
                        </div>
                        <p className="mt-1 text-sm text-[#435065] max-w-[58ch] leading-relaxed">
                          {repo.description || 'Repository source code and coursework files.'}
                        </p>
                        <p className="mt-1.5 text-xs text-[#647287] md:hidden tabular-nums">
                          {[repo.language ?? 'Unspecified', formatRepoSize(repo.size), formatShortDate(repo.pushed_at)]
                            .filter(Boolean)
                            .join(' · ')}
                        </p>
                      </td>

                      <td className="py-4 px-4 align-top text-sm text-[#435065] hidden md:table-cell whitespace-nowrap">
                        {repo.language ?? '—'}
                      </td>

                      <td className="py-4 px-4 align-top font-mono text-xs text-[#647287] hidden sm:table-cell whitespace-nowrap tabular-nums">
                        {formatRepoSize(repo.size)}
                      </td>

                      <td className="py-4 px-4 align-top font-mono text-xs text-[#647287] hidden sm:table-cell whitespace-nowrap tabular-nums">
                        {formatShortDate(repo.pushed_at)}
                      </td>

                      <td className="py-4 pl-4 align-top text-right whitespace-nowrap">
                        <div className="inline-flex items-center justify-end gap-4 text-sm font-medium">
                          {repo.homepage && (
                            <a
                              href={repo.homepage}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[#1D4ED8] hover:underline"
                            >
                              Live
                            </a>
                          )}
                          <a
                            href={repo.html_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[#0B1220] hover:text-[#1D4ED8] transition-colors"
                          >
                            <span>Code</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
