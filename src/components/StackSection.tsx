import { useMemo } from 'react';
import { LANGUAGE_COLORS, STACK_GROUPS } from '../data/portfolioData';
import type { GitHubRepo } from '../types/portfolio';

interface StackSectionProps {
  repos: GitHubRepo[];
}

export function StackSection({ repos }: StackSectionProps) {
  const languageDistribution = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const repo of repos) {
      if (repo.language) {
        counts[repo.language] = (counts[repo.language] ?? 0) + 1;
      }
    }
    const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    const total = entries.reduce((sum, [, count]) => sum + count, 0);
    return {
      total,
      items: entries.map(([language, count]) => ({
        language,
        count,
        percent: total > 0 ? Math.round((count / total) * 100) : 0,
        color: LANGUAGE_COLORS[language] ?? LANGUAGE_COLORS.Other,
      })),
    };
  }, [repos]);

  return (
    <section id="stack" className="border-b border-[#DDE2EA] bg-[#FFFFFF]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 py-16 sm:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#1D4ED8] mb-2">Technical Stack</p>
            <h2 className="font-display text-3xl sm:text-[38px] font-bold tracking-[-0.025em] leading-[1.12] text-[#0B1220]">
              Tools used across shipped repositories
            </h2>
          </div>
          <p className="text-sm text-[#647287] max-w-sm">
            Every technology below appears directly in the source code and README documentation of my public GitHub work.
          </p>
        </div>

        {/* 4 clean architectural columns (no nested box clutter) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
          {STACK_GROUPS.map((group) => (
            <div key={group.index} className="border-t border-[#0B1220]/15 pt-5">
              <span className="font-mono text-xs text-[#1D4ED8] tabular-nums">
                {group.index}.
              </span>
              <h3 className="mt-2 font-display text-lg font-semibold tracking-[-0.015em] text-[#0B1220]">
                {group.title}
              </h3>
              <p className="mt-2 text-sm leading-[1.6] text-[#435065]">
                {group.description}
              </p>
              <p className="mt-4 text-xs leading-[1.8] text-[#647287]">
                {group.tools.join(' · ')}
              </p>
            </div>
          ))}
        </div>

        {/* Language distribution bar chart derived directly from repos */}
        {languageDistribution.total > 0 && (
          <div className="mt-16 border-t border-[#DDE2EA] pt-10">
            <div className="flex flex-wrap items-baseline justify-between gap-4 mb-5">
              <h3 className="font-display text-lg font-semibold text-[#0B1220]">
                Repository Language Distribution
              </h3>
              <span className="font-mono text-xs text-[#647287] tabular-nums">
                {languageDistribution.total} repositories with detected primary language
              </span>
            </div>

            <div
              className="flex h-3 w-full overflow-hidden rounded-full bg-[#EFF2F6]"
              role="img"
              aria-label={`Language breakdown across ${languageDistribution.total} repositories`}
            >
              {languageDistribution.items.map((item) => (
                <div
                  key={item.language}
                  style={{ width: `${(item.count / languageDistribution.total) * 100}%`, backgroundColor: item.color }}
                  title={`${item.language}: ${item.count} repos (${item.percent}%)`}
                  className="h-full transition-opacity hover:opacity-80"
                />
              ))}
            </div>

            <div className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
              {languageDistribution.items.map((item) => (
                <div key={item.language} className="flex items-center gap-2 text-sm">
                  <span
                    className="h-2.5 w-2.5 rounded-[2px] shrink-0"
                    style={{ backgroundColor: item.color }}
                    aria-hidden="true"
                  />
                  <span className="font-medium text-[#0B1220]">{item.language}</span>
                  <span className="font-mono text-xs text-[#647287] tabular-nums">
                    {item.count} ({item.percent}%)
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
