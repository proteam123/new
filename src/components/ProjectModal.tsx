import { useEffect } from "react";
import { ExternalLink, Github, Volume2, X } from "lucide-react";
import type { PortfolioProject } from "@/data/portfolioData";
import { getProjectVisualSrc } from "@/lib/projectVisuals";

type ProjectModalProps = {
  project: PortfolioProject | null;
  onClose: () => void;
};

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  const isOpen = Boolean(project);

  return (
    <div
      id="project-modal"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md transition-opacity duration-300 ${
        isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}
    >
      <div
        id="project-modal-card"
        className={`no-scrollbar relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[32px] border border-border bg-card p-6 text-card-foreground shadow-2xl transition-all duration-300 sm:p-8 md:p-9 ${
          isOpen ? "scale-100 translate-y-0 opacity-100" : "scale-95 translate-y-4 opacity-0"
        }`}
      >
        {project && (
          <>
            <div className="relative mb-5 border-b border-border pb-4 text-center">
              <span className="mb-1 block text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
                {project.subtitle} • {project.period}
              </span>
              <h3 className="px-8 text-2xl font-black uppercase tracking-tight text-foreground sm:text-3xl">
                {project.title}
              </h3>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project modal"
                className="absolute right-0 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-foreground hover:bg-muted hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-5 text-sm text-muted-foreground">
              <div className="h-52 w-full overflow-hidden rounded-2xl border border-border bg-[#0D0D0D] shadow-inner sm:h-64">
                <img
                  src={getProjectVisualSrc(project)}
                  alt={project.title}
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <p className="mx-auto max-w-xl text-center text-sm leading-relaxed text-foreground/90 sm:text-base">
                {project.description}
              </p>

              <div>
                <h4 className="mb-2 text-center text-xs font-bold uppercase tracking-wider text-foreground">
                  Technologies &amp; Stack
                </h4>
                <div className="flex flex-wrap justify-center gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border bg-secondary px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-6 py-3 text-xs font-bold uppercase tracking-wider text-background shadow-md transition-all hover:opacity-85"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>{project.audioUrl ? "Demo Video" : "Live Demo"}</span>
                  </a>
                )}

                {project.audioUrl && (
                  <a
                    href={project.audioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-secondary px-6 py-3 text-xs font-bold uppercase tracking-wider text-secondary-foreground transition-all hover:border-foreground"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    <span>Demo Audio</span>
                  </a>
                )}

                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-xs font-bold uppercase tracking-wider text-foreground transition-all hover:border-foreground"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub Source</span>
                </a>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
