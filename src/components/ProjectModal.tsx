import { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import type { ProjectDetail } from '../types/portfolio';

interface ProjectModalProps {
  project: ProjectDetail | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1220]/70 backdrop-blur-xs p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-[#FFFFFF] border border-[#DDE2EA] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FFFFFF]/90 text-[#0B1220] border border-[#DDE2EA] hover:bg-[#0B1220] hover:text-white transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {project.image && !imageError && (
          <div className="aspect-[16/9] w-full overflow-hidden border-b border-[#DDE2EA] bg-[#EFF2F6]">
            <img
              src={project.image}
              alt={project.title}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="h-full w-full object-cover"
            />
          </div>
        )}

        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#647287] mb-2">
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span>{project.primaryLanguage}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{project.year}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">{project.repoName}</span>
            </div>

            <h2
              id="project-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#0B1220] pr-10"
            >
              {project.title}
            </h2>

            <p className="mt-3 text-[15px] leading-[1.7] text-[#435065]">
              {project.summary}
            </p>
          </div>

          <div className="border-t border-[#DDE2EA] pt-5">
            <h3 className="text-sm font-semibold text-[#0B1220] mb-3">
              Key engineering highlights
            </h3>
            <ul className="space-y-2.5">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#435065]">
                  <CheckCircle2
                    className="h-4 w-4 text-[#1D4ED8] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-[#DDE2EA] pt-5">
            <p className="text-xs font-medium text-[#647287] mb-1.5">Stack</p>
            <p className="text-sm text-[#0B1220]">{project.stack.join(' · ')}</p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#DDE2EA] pt-6">
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0B1220] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap hover:bg-[#1D4ED8] transition-colors"
              >
                <span>View on GitHub</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1D4ED8] hover:underline"
                >
                  <span>Open live site</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="text-sm font-medium text-[#435065] hover:text-[#0B1220] cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
