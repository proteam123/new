import { useMemo, useState } from "react";
import { ExternalLink, Github, LayoutGrid, Sparkles } from "lucide-react";
import { PORTFOLIO_PROJECTS, type PortfolioProject } from "@/data/portfolioData";
import { getProjectVisualSrc } from "@/lib/projectVisuals";
import FlexCarousel, { type FlexCarouselItem } from "./FlexCarousel";
import ProjectModal from "./ProjectModal";
import WorksWheel from "./WorksWheel";

type FilterKey = "all" | "rag_agents" | "vision_nlp" | "apps";
type ViewMode = "showcase" | "grid";

const FILTER_TABS: Array<{ key: FilterKey; label: string }> = [
  { key: "all", label: "ALL" },
  { key: "rag_agents", label: "AI AGENTS & RAG" },
  { key: "vision_nlp", label: "VISION & NLP" },
  { key: "apps", label: "APPS & TOOLS" },
];

function matchesFilter(project: PortfolioProject, filter: FilterKey): boolean {
  if (filter === "all") return true;
  const hay = `${project.title} ${project.subtitle} ${project.tags.join(" ")}`.toLowerCase();
  if (filter === "rag_agents") {
    return /rag|agent|sql|graph|llm/.test(hay);
  }
  if (filter === "vision_nlp") {
    return /ocr|vision|pose|nlp|distilbert|lime|clickbait/.test(hay);
  }
  return /streamlit|react|fastapi|expense|mentor|chrome/.test(hay);
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [filter, setFilter] = useState<FilterKey>("all");
  const [viewMode, setViewMode] = useState<ViewMode>("showcase");

  const filteredProjects = useMemo(
    () => PORTFOLIO_PROJECTS.filter((project) => matchesFilter(project, filter)),
    [filter],
  );

  const carouselItems = useMemo<FlexCarouselItem[]>(
    () =>
      filteredProjects.map((project) => ({
        src: getProjectVisualSrc(project),
        alt: project.title,
        title: project.title,
        subtitle: `${project.subtitle} • ${project.period}`,
        description: project.description,
        link: project.repoUrl,
      })),
    [filteredProjects],
  );

  return (
    <>
      <section
        id="projects"
        data-purpose="featured-projects"
        className="mx-auto max-w-[1400px] px-6 py-16 md:px-14 md:py-20"
      >
        <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <span className="mb-2 block font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
              02 / SELECTED WORK
            </span>
            <h2 className="text-3xl font-black uppercase tracking-tight text-foreground md:text-5xl">
              FEATURED PROJECTS
            </h2>
          </div>

          {/* Interactive Filter & View Switcher */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex flex-wrap items-center gap-1.5 rounded-full border border-border bg-card p-1 shadow-sm">
              {FILTER_TABS.map((tab) => {
                const active = filter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setFilter(tab.key)}
                    className={`rounded-full px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wider transition ${
                      active
                        ? "bg-accent text-accent-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1 rounded-full border border-border bg-card p-1 shadow-sm">
              <button
                type="button"
                onClick={() => setViewMode("showcase")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wider transition ${
                  viewMode === "showcase"
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Sparkles className="h-3 w-3" />
                <span>3D Stage</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wider transition ${
                  viewMode === "grid"
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <LayoutGrid className="h-3 w-3" />
                <span>Grid</span>
              </button>
            </div>
          </div>
        </div>

        {viewMode === "showcase" ? (
          <div className="space-y-12 md:space-y-16">
            <div className="relative h-[390px] w-full overflow-hidden rounded-[28px] border border-border bg-secondary/70 shadow-inner sm:h-[450px] md:h-[530px]">
              <FlexCarousel
                items={carouselItems}
                preset="liquid"
                intro="rise"
                cardHeight={0.48}
                gap={14}
                squeeze={0.2}
                focusOnClick={false}
                captions
                captureWheel={false}
                onSelect={(index) => {
                  const proj = filteredProjects[index];
                  if (proj) setSelectedProject(proj);
                }}
              />
            </div>

            {/* 3D Works Index */}
            <div id="works-index" data-purpose="landing-pages-featured-projects">
              <div className="mb-6 flex flex-col justify-between gap-2 md:flex-row md:items-end">
                <div>
                  <span className="mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
                    INTERACTIVE ARCHIVE
                  </span>
                  <h3 className="text-2xl font-black uppercase tracking-tight text-foreground md:text-4xl">
                    3D PROJECT INDEX ({String(filteredProjects.length).padStart(2, "0")})
                  </h3>
                </div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  SCROLL ON CARDS OR INDEX TO ROTATE • SCROLL OUTSIDE TO MOVE PAGE
                </p>
              </div>

              <div className="relative h-[430px] w-full sm:h-[500px] md:h-[600px]">
                <WorksWheel
                  items={filteredProjects}
                  label="WORKS '26"
                  onSelect={(project) => setSelectedProject(project)}
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card transition-all duration-200 hover:border-accent/60 hover:shadow-lg"
              >
                <div
                  onClick={() => setSelectedProject(project)}
                  className="relative h-52 cursor-pointer overflow-hidden border-b border-border bg-[#080B14]"
                >
                  <img
                    src={getProjectVisualSrc(project)}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between space-y-4 p-6">
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-extrabold tracking-tight text-foreground">
                          {project.title}
                        </h3>
                        <p className="text-xs font-semibold text-accent">{project.subtitle}</p>
                      </div>
                      <span className="shrink-0 font-mono text-[11px] text-muted-foreground">
                        {project.period}
                      </span>
                    </div>

                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-border bg-secondary px-2.5 py-0.5 font-mono text-[10px] font-medium text-secondary-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2.5 pt-2">
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 min-w-[120px] items-center justify-center gap-1.5 rounded-full bg-accent px-4 py-2 text-xs font-bold uppercase tracking-wider text-accent-foreground transition hover:opacity-90"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>{project.audioUrl ? "Demo Video" : "Live Demo"}</span>
                      </a>
                    )}
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 min-w-[120px] items-center justify-center gap-1.5 rounded-full border border-border bg-background px-4 py-2 text-xs font-bold uppercase tracking-wider text-foreground transition hover:border-accent hover:text-accent"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>Source</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="rounded-full border border-border px-4 py-2 text-xs font-bold uppercase tracking-wider text-muted-foreground transition hover:border-foreground hover:text-foreground"
                    >
                      Details
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
