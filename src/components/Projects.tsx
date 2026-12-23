import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, FolderGit2 } from "lucide-react";
import { PORTFOLIO_PROJECTS } from "@/data/portfolioData";

export default function Projects() {
  return (
    <section id="projects" className="relative py-20 border-t border-border/60 overflow-hidden">
      <div className="container relative z-10 space-y-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="space-y-3"
        >
          <span className="inline-block text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Selected Work · GitHub
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.03em] text-foreground">
            Featured Projects
          </h2>
          <p className="text-base text-muted-foreground max-w-2xl">
            AI agents, RAG architectures, computer vision systems, and full-stack applications.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {PORTFOLIO_PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.25) }}
              className="group flex flex-col rounded-xl overflow-hidden bg-card/80 backdrop-blur-sm border border-border hover:border-foreground/25 transition-colors duration-200"
            >
              {/* Project Visual Header */}
              {project.image ? (
                <div className="relative h-48 overflow-hidden border-b border-border bg-muted">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card/80 via-transparent to-transparent" />
                </div>
              ) : (
                <div className="border-b border-border bg-secondary/35 px-6 py-4 flex items-center justify-between">
                  <div className="flex items-center gap-2.5 text-muted-foreground">
                    <FolderGit2 className="h-4 w-4 text-foreground/80" />
                    <span className="font-mono text-xs tracking-tight">
                      proteam123/{project.repoUrl.split("/").pop()}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
                    {project.period}
                  </span>
                </div>
              )}

              {/* Project Content */}
              <div className="flex flex-1 flex-col justify-between p-6 space-y-5">
                <div className="space-y-3.5">
                  <div className="space-y-1.5">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="text-lg font-semibold tracking-tight text-foreground">
                        {project.title}
                      </h3>
                      {project.image && (
                        <span className="font-mono text-[11px] tabular-nums text-muted-foreground whitespace-nowrap pt-1">
                          {project.period}
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-medium text-muted-foreground">
                      {project.subtitle}
                    </p>
                  </div>
                  <p className="text-sm text-muted-foreground/90 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-border/80 bg-secondary/50 px-2.5 py-0.5 font-mono text-[11px] text-secondary-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-2.5 pt-2">
                  {project.demoUrl && (
                    <Button
                      size="sm"
                      className="flex-1 min-w-[120px] h-8 gap-1.5 text-xs font-medium"
                      asChild
                    >
                      <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-3.5 h-3.5" />
                        {project.audioUrl ? "Demo Video" : "Live Demo"}
                      </a>
                    </Button>
                  )}

                  {project.audioUrl && (
                    <Button
                      size="sm"
                      variant="secondary"
                      className="flex-1 min-w-[120px] h-8 gap-1.5 text-xs font-medium"
                      asChild
                    >
                      <a href={project.audioUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-3.5 h-3.5" />
                        Demo Audio
                      </a>
                    </Button>
                  )}

                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 min-w-[120px] h-8 gap-1.5 border-border bg-transparent text-xs font-medium hover:bg-secondary"
                    asChild
                  >
                    <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                      <Github className="w-3.5 h-3.5" />
                      Source
                    </a>
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
