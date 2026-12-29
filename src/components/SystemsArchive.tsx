import { ArrowUpRight } from 'lucide-react';
import { SYSTEMS_ARCHIVE } from '../data/portfolioData';
import type { ProjectDetail } from '../types/portfolio';

interface SystemsArchiveProps {
  onSelectProject: (project: ProjectDetail) => void;
}

export function SystemsArchive({ onSelectProject }: SystemsArchiveProps) {
  return (
    <section id="systems" className="border-b border-[#DDE2EA]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left sticky editorial intro */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
            <p className="text-sm font-medium text-[#1D4ED8] mb-2">Engineering Index</p>
            <h2 className="font-display text-3xl sm:text-[34px] font-bold tracking-[-0.025em] leading-[1.12] text-[#0B1220]">
              Systems, Java utilities &amp; automation
            </h2>
            <p className="mt-4 text-[15px] leading-[1.65] text-[#435065]">
              Foundational engineering builds focused on operating-system internals, socket networking, encrypted storage, predictive modeling, and scheduled hygiene scripts.
            </p>
          </div>

          {/* Right hairline-divided editorial index */}
          <div className="lg:col-span-8">
            <div className="border-t border-[#C7D0DC] divide-y divide-[#DDE2EA]">
              {SYSTEMS_ARCHIVE.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectProject(item)}
                  className="group flex w-full flex-col sm:flex-row sm:items-center justify-between gap-3 py-6 text-left transition-colors duration-150 hover:bg-[#FFFFFF]/80 px-2 sm:px-3 -mx-2 sm:-mx-3 rounded-lg cursor-pointer"
                >
                  <div className="flex items-baseline gap-4 sm:gap-6 min-w-0">
                    <span className="font-mono text-xs sm:text-sm text-[#647287] tabular-nums shrink-0">
                      {item.editorialIndex}.
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-lg sm:text-xl font-semibold tracking-[-0.015em] text-[#0B1220] group-hover:text-[#1D4ED8] transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#435065] leading-relaxed max-w-[54ch]">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pl-8 sm:pl-0 text-xs sm:text-sm text-[#647287] shrink-0">
                    <span className="whitespace-nowrap">{item.primaryLanguage}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums whitespace-nowrap">{item.year}</span>
                    <ArrowUpRight
                      className="h-4 w-4 text-[#94A3B8] group-hover:text-[#1D4ED8] transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ml-1"
                      aria-hidden="true"
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
