import { PROFILE } from '../data/portfolioData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#DDE2EA] bg-[#F7F8FA]">
      <div className="mx-auto flex max-w-[1200px] flex-col sm:flex-row items-start sm:items-center justify-between gap-4 px-5 sm:px-8 py-8 text-sm text-[#647287]">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="font-display font-semibold text-[#0B1220]">{PROFILE.name}</span>
          <span aria-hidden="true">·</span>
          <span>© {year}</span>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-sm">
          <a href="#work" className="hover:text-[#0B1220] transition-colors">
            Work
          </a>
          <a href="#systems" className="hover:text-[#0B1220] transition-colors">
            Systems
          </a>
          <a href="#all-repos" className="hover:text-[#0B1220] transition-colors">
            All Repos
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#0B1220] transition-colors"
          >
            GitHub
          </a>
          <a href={`mailto:${PROFILE.email}`} className="hover:text-[#0B1220] transition-colors">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
