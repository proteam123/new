import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, FolderGit2 } from "lucide-react";

type ProjectItem = {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  image?: string;
  tags: string[];
  demoUrl?: string;
  audioUrl?: string;
  repoUrl: string;
  period: string;
};

const projects: ProjectItem[] = [
  {
    id: 1,
    title: "AI Daily (NEWS-AGENT)",
    subtitle: "Self-Running AI News Agent",
    description:
      "An autonomous AI news agent that reads 7 AI news feeds in parallel every morning (OpenAI, Google DeepMind, Google AI, Hugging Face, TechCrunch, MIT Tech Review, The Verge), summarizes each story as What / How / Why, and publishes a searchable web page via GitHub Actions and GitHub Pages.",
    tags: ["Python", "AI Agents", "GitHub Actions", "GitHub Pages", "Automation"],
    repoUrl: "https://github.com/proteam123/NEWS-AGENT",
    period: "Nov 2026",
  },
  {
    id: 2,
    title: "Local OCR",
    subtitle: "Offline Image-to-Markdown Converter",
    description:
      "A local optical character recognition tool powered by Python and Docling that converts images containing text into clean, structured Markdown documents with local GPU support and zero cloud dependency.",
    tags: ["Python", "Docling", "OCR", "Document AI", "Local AI"],
    repoUrl: "https://github.com/proteam123/LOCAL-OCR",
    period: "Nov 2026",
  },
  {
    id: 3,
    title: "Multimodal Document Assistant",
    subtitle: "Multimodal RAG Application",
    description:
      "A Multimodal Retrieval-Augmented Generation system that lets users query PDF documents in natural language. Extracts text, tables, and images, processes visual content with vision LLMs, and delivers interactive Q&A through a Streamlit interface.",
    tags: ["Python", "Multimodal RAG", "Vision LLM", "Streamlit", "PDF Processing"],
    repoUrl: "https://github.com/proteam123/MULTI-MODEL-RAG",
    period: "Nov 2026",
  },
  {
    id: 4,
    title: "GraphRAG with Neo4j",
    subtitle: "Knowledge-Graph Retrieval System",
    description:
      "A Graph-based Retrieval-Augmented Generation application combining LLMs and Neo4j. Extracts entities and relationships from text into a knowledge graph and uses graph traversal to answer complex natural-language queries.",
    tags: ["Python", "GraphRAG", "Neo4j", "Knowledge Graph", "LLM"],
    repoUrl: "https://github.com/proteam123/GRAPH-RAG",
    period: "Nov 2026",
  },
  {
    id: 5,
    title: "Text-to-SQL Agent",
    subtitle: "Natural Language Database Query Agent",
    description:
      "A Natural Language to SQL agent enabling users to query databases in plain English. Includes schema indexing, SQL safety guardrails, query caching, token tracking, an evaluation harness, and a web/API interface.",
    tags: ["Python", "Text-to-SQL", "AI Agent", "SQL Guard", "LLM"],
    repoUrl: "https://github.com/proteam123/TEXT-TO-SQL",
    period: "Nov 2026",
  },
  {
    id: 6,
    title: "Personal Expense Tracker",
    subtitle: "Streamlit Analytics & Expense Manager",
    description:
      "A personal finance and expense tracking application featuring a modular Python backend, CSV storage, category grouping, automated report generation, expense chart visualizations, and a Streamlit web frontend.",
    tags: ["Python", "Streamlit", "Data Visualization", "CSV", "Testing"],
    repoUrl: "https://github.com/proteam123/expense-tracker",
    period: "Sep 2026",
  },
  {
    id: 7,
    title: "Mentora-AI",
    subtitle: "AI Mentor and Tutor System",
    description:
      "An AI-powered academic mentor platform designed to support students, teachers, and parents in the learning process. Features automated attendance tracking, performance monitoring, and NLP-based personalized learning guidance to enhance educational effectiveness and accessibility.",
    image: "/mentora-ai.png",
    tags: ["Python", "NLP", "FastAPI", "React", "AI"],
    demoUrl: "/mentora demo.mp4",
    audioUrl: "/mentora audio.mp4",
    repoUrl: "https://github.com/proteam123/mentor",
    period: "Nov 2025 – May 2026",
  },
  {
    id: 8,
    title: "AI Pose Estimation and Curl Tracker",
    subtitle: "Fitness Monitoring Application",
    description:
      "An AI-based fitness monitoring application focused on real-time posture and exercise tracking. Uses pose estimation and computer vision techniques to analyze body movements, count exercise repetitions accurately, and provide visual feedback to support proper exercise form.",
    image: "/ai pose estimation.png",
    tags: ["Computer Vision", "Python", "Pose Estimation", "Real-time Processing"],
    demoUrl: "/ai pose.mp4",
    repoUrl: "https://github.com/proteam123/ai-pose-",
    period: "Jan 2025 - Mar 2025",
  },
  {
    id: 9,
    title: "Explainable Clickbait Detection System",
    subtitle: "AI-Powered Fake News Analysis Platform",
    description:
      "An explainable AI application that detects clickbait headlines using NLP and Transformer models while providing word-level explanations through LIME. Features a FastAPI backend, interactive web dashboard with Chart.js visualizations, and a Chrome extension for real-time clickbait detection across websites.",
    image: "/clickbait-detection.png",
    tags: ["Python", "DistilBERT", "FastAPI", "PyTorch", "LIME", "Chart.js", "Chrome Extension"],
    demoUrl: "/click bait detection.mp4",
    repoUrl: "https://github.com/proteam123",
    period: "Jan 2026 – May 2026",
  },
  {
    id: 10,
    title: "RAG-Based Document Q&A Application",
    subtitle: "AI-Powered RAG System",
    description:
      "Built a full-stack Retrieval-Augmented Generation system that lets users upload PDF, DOCX, and TXT documents and ask natural-language questions against them. The system retrieves the most relevant content using vector similarity search and generates accurate, context-grounded answers with source citations via Google Gemini 2.5 Flash.",
    image: "/rag image.png",
    tags: ["Python", "FastAPI", "React", "TypeScript", "Gemini AI", "ChromaDB", "Sentence Transformers", "RAG", "PyMuPDF", "Tailwind CSS"],
    demoUrl: "/rag image.png",
    repoUrl: "https://github.com/proteam123/rag-app",
    period: "Jun 2026 - Jul 2026",
  },
];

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
          {projects.map((project, index) => (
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
