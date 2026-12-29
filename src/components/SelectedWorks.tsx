import { useState } from 'react';
import { ArrowUpRight, Code2, Sparkles } from 'lucide-react';
import { FEATURED_PROJECTS } from '../data/portfolioData';
import type { ProjectCategory, ProjectDetail } from '../types/portfolio';

type FilterOption = 'All' | ProjectCategory;

const FILTER_OPTIONS: FilterOption[] = [
  'All',
  'AI & ML',
  'Backend & Full-Stack',
  'Systems & Tools',
];

interface SelectedWorksProps {
  onSelectProject: (project: ProjectDetail) => void;
}

function TypographicArtwork({ variant, title }: { variant: 'extension' | 'editorial-feed' | 'default'; title: string }) {
  if (variant === 'extension') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#0F172A] p-6 sm:p-7 flex flex-col justify-between text-white">
        <div className="flex items-center justify-between text-xs font-mono text-[#94A3B8]">
          <span>MV3 Side Panel</span>
          <span>localhost:8080</span>
        </div>
        <div className="my-4 grid grid-cols-12 gap-3 items-stretch" aria-hidden="true">
          <div className="col-span-7 rounded-lg bg-white/5 p-3.5 flex flex-col gap-2">
            <div className="h-2 w-3/4 rounded-full bg-white/25" />
            <div className="h-2 w-full rounded-full bg-white/15" />
            <div className="h-2 w-5/6 rounded-full bg-white/15" />
            <div className="mt-2 h-14 rounded-md bg-[#1D4ED8]/25 border border-[#3B82F6]/30" />
          </div>
          <div className="col-span-5 rounded-lg bg-[#1D4ED8]/20 border border-[#60A5FA]/30 p-3 flex flex-col justify-between">
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#BFDBFE]">
              <Code2 className="h-3.5 w-3.5" />
              <span>Assistant</span>
            </div>
            <div className="space-y-1.5">
              <div className="h-1.5 w-full rounded-full bg-[#93C5FD]/50" />
              <div className="h-1.5 w-4/5 rounded-full bg-[#93C5FD]/35" />
              <div className="h-1.5 w-2/3 rounded-full bg-[#93C5FD]/25" />
            </div>
          </div>
        </div>
        <p className="text-xs text-[#CBD5E1] font-medium truncate">Java Spring Boot + Browser Workspace</p>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#EEF2F8] p-6 sm:p-7 flex flex-col justify-between text-[#0B1220]">
      <div className="flex items-center justify-between text-xs font-mono text-[#435065]">
        <span>Llama 3.1 Feed</span>
        <span>Hugging Face</span>
      </div>
      <div className="my-4 space-y-2.5" aria-hidden="true">
        {['Dev.to', 'Hashnode', 'freeCodeCamp', 'Towards Data Science'].map((source, idx) => (
          <div
            key={source}
            className="flex items-center justify-between border-b border-[#CBD5E1] pb-2"
          >
            <div className="flex items-center gap-3">
              <span className="font-mono text-[11px] text-[#1D4ED8] tabular-nums">
                0{idx + 1}
              </span>
              <span className="text-sm font-medium text-[#0B1220]">{source}</span>
            </div>
            <span className="text-[11px] text-[#647287]">Curated</span>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-1.5 text-xs font-medium text-[#435065]">
        <Sparkles className="h-3.5 w-3.5 text-[#1D4ED8]" aria-hidden="true" />
        <span>{title}</span>
      </div>
    </div>
  );
}

function ProjectCardMedia({ project }: { project: ProjectDetail }) {
  const [failed, setFailed] = useState(false);

  if (project.image && !failed) {
    return (
      <img
        src={project.image}
        alt={project.title}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />
    );
  }

  return (
    <TypographicArtwork
      variant={project.artworkVariant ?? 'default'}
      title={project.title}
    />
  );
}

export function SelectedWorks({ onSelectProject }: SelectedWorksProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');

  const filteredProjects =
    activeFilter === 'All'
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <section id="work" className="border-b border-[#DDE2EA] bg-[#FFFFFF]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 py-16 sm:py-24">
        {/* Section header + interactive category filter bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#1D4ED8] mb-2">Selected Work</p>
            <h2 className="font-display text-3xl sm:text-[38px] font-bold tracking-[-0.025em] leading-[1.12] text-[#0B1220]">
              Featured projects from GitHub
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-[#EFF2F6] p-1 self-start lg:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option;
              return (
                <button
                  key={option}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveFilter(option)}
                  className={`rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-150 ${
                    isActive
                      ? 'bg-[#FFFFFF] text-[#0B1220] shadow-xs'
                      : 'text-[#435065] hover:text-[#0B1220]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Bento Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProjects.map((project) => {
            const isWide = activeFilter === 'All' && project.featuredLayout === 'wide';
            return (
              <article
                key={project.id}
                className={`group flex flex-col overflow-hidden rounded-2xl border border-[#DDE2EA] bg-[#F7F8FA] transition-colors duration-200 hover:border-[#B6C2D4] ${
                  isWide ? 'md:col-span-2 lg:col-span-2' : 'col-span-1'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="flex h-full w-full flex-col text-left cursor-pointer"
                >
                  {/* Visual frame */}
                  <div
                    className={`relative w-full overflow-hidden border-b border-[#DDE2EA] bg-[#E8ECF2] ${
                      isWide ? 'aspect-[16/9] sm:aspect-[16/8.2]' : 'aspect-[4/3]'
                    }`}
                  >
                    <ProjectCardMedia project={project} />
                  </div>

                  {/* Clean unboxed editorial metadata & title */}
                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#647287] mb-2.5">
                        <span>{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.primaryLanguage}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{project.year}</span>
                      </div>

                      <h3 className="font-display text-xl sm:text-[22px] font-semibold tracking-[-0.015em] text-[#0B1220] group-hover:text-[#1D4ED8] transition-colors duration-150">
                        {project.title}
                      </h3>

                      <p className="mt-2 text-sm sm:text-[15px] leading-[1.6] text-[#435065] max-w-[60ch]">
                        {project.subtitle}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[#DDE2EA] pt-4 text-xs sm:text-sm">
                      <span className="text-[#647287] truncate pr-4">
                        {project.stack.slice(0, 3).join(' · ')}
                      </span>
                      <span className="inline-flex items-center gap-1 font-medium text-[#0B1220] group-hover:text-[#1D4ED8] whitespace-nowrap shrink-0 transition-colors">
                        <span>Details</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
