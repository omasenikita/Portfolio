import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Layers } from 'lucide-react';
import { HERO_IMAGE, PROFILE } from '../data/portfolioData';

interface HeroProps {
  totalRepos: number;
  activeLanguageCount: number;
  aiProjectCount: number;
}

export function Hero({ totalRepos, activeLanguageCount, aiProjectCount }: HeroProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="top" className="border-b border-[#DDE2EA]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 pt-12 pb-12 sm:pt-16 sm:pb-16 lg:pt-20 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Typographic Anchor */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <p className="text-sm font-medium tracking-wide text-[#1D4ED8]">
                {PROFILE.role}
              </p>

              <h1 className="font-display text-[clamp(2.35rem,4.6vw,3.95rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#0B1220] max-w-[16ch]">
                Building intelligent software from kernels to interfaces.
              </h1>

              <p className="text-base sm:text-[17px] leading-[1.65] text-[#435065] max-w-[56ch]">
                {PROFILE.tagline}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-lg bg-[#1D4ED8] px-6 py-3 text-sm font-medium text-white whitespace-nowrap shrink-0 hover:bg-[#1E40AF] transition-colors duration-150"
              >
                <span>View Selected Work</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 py-2 text-sm font-medium text-[#0B1220] whitespace-nowrap shrink-0 border-b border-[#0B1220]/30 hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors duration-150"
              >
                <span>github.com/{PROFILE.handle}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Bespoke Editorial Image */}
          <div className="lg:col-span-5 flex">
            <div className="relative w-full min-h-[280px] sm:min-h-[340px] lg:min-h-0 overflow-hidden rounded-2xl bg-[#E4E9F0] border border-[#DDE2EA]">
              {!imageError ? (
                <img
                  src={HERO_IMAGE}
                  alt="Minimalist architectural studio still life representing precision software craftsmanship"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover lg:h-full transition-transform duration-500 ease-out hover:scale-[1.02]"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#EFF2F6] to-[#DCE3EE] p-8 text-center">
                  <Layers className="h-8 w-8 text-[#1D4ED8]" aria-hidden="true" />
                  <span className="font-display text-lg font-semibold text-[#0B1220]">
                    {PROFILE.name}
                  </span>
                  <span className="text-sm text-[#435065]">AI, Backend &amp; Systems</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-width verified metrics strip below hero split */}
        <dl className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6 border-t border-[#DDE2EA] pt-8">
          <div>
            <dt className="text-xs font-medium text-[#647287]">Public Repositories</dt>
            <dd className="mt-1.5 font-mono text-2xl sm:text-[28px] font-medium tabular-nums text-[#0B1220]">
              {totalRepos}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-[#647287]">AI &amp; ML Builds</dt>
            <dd className="mt-1.5 font-mono text-2xl sm:text-[28px] font-medium tabular-nums text-[#0B1220]">
              {aiProjectCount}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-[#647287]">Core Languages</dt>
            <dd className="mt-1.5 font-mono text-2xl sm:text-[28px] font-medium tabular-nums text-[#0B1220]">
              {activeLanguageCount}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-[#647287]">Active on GitHub</dt>
            <dd className="mt-1.5 font-mono text-2xl sm:text-[28px] font-medium tabular-nums text-[#0B1220]">
              2025–26
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
