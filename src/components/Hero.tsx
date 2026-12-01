import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail, Eye, Download, Mic, MicOff, Loader2, Volume2, HelpCircle, Sparkles } from "lucide-react";
import { toast } from "sonner";
import AnimatedGlobe from "./AnimatedGlobe";
import { useGeminiVoiceAgent } from "@/hooks/useGeminiVoiceAgent";
import { PREPARED_PORTFOLIO_QUESTIONS } from "@/lib/portfolioAgentPrompt";

const techStack = [
  { name: "Python", icon: "🐍" },
  { name: "JavaScript", icon: "⚡" },
  { name: "React", icon: "⚛️" },
  { name: "FastAPI", icon: "🚀" },
  { name: "AI/ML", icon: "🤖" },
  { name: "Computer Vision", icon: "👁️" },
];

export default function Hero() {
  const { agentState, audioLevel, errorMessage, statusNotice, toggleSession, askQuestion } =
    useGeminiVoiceAgent();
  const [showQuestions, setShowQuestions] = useState(false);

  useEffect(() => {
    if (errorMessage) {
      toast.error(errorMessage);
    }
  }, [errorMessage]);

  useEffect(() => {
    if (statusNotice) {
      toast.info(statusNotice);
    }
  }, [statusNotice]);

  const voiceLabel =
    agentState === "connecting"
      ? "Connecting..."
      : agentState === "listening"
        ? "Listening — Ask about Mishal"
        : agentState === "speaking"
          ? "Speaking..."
          : agentState === "error"
            ? "Retry Voice Agent"
            : "Talk to Portfolio AI";

  const isSessionActive =
    agentState === "connecting" || agentState === "listening" || agentState === "speaking";

  return (
    <section id="hero" className="relative pt-14 pb-12 md:pt-20 md:pb-16 overflow-hidden">
      {/* Radial gradient overlay */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-cyan-500/8 via-transparent to-indigo-500/5" />

      {/* Content */}
      <div className="container relative z-10 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Name and intro */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="space-y-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-1.5 text-xs font-medium text-cyan-300 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span>Available for AI/ML &amp; Full-Stack Roles</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.08] text-foreground">
                Mishal{" "}
                <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400 bg-clip-text text-transparent">
                  Muhammed TM
                </span>
              </h1>
              <p className="inline-flex items-center gap-2 text-lg md:text-xl font-medium text-muted-foreground">
                <Sparkles className="h-4 w-4 text-cyan-400" />
                AI &amp; Data Science Graduate
              </p>
            </div>

            <p className="text-base text-muted-foreground max-w-lg leading-relaxed">
              Artificial Intelligence and Data Science graduate with practical exposure to AI-driven academic and fitness applications. Experienced in applying computer vision, machine learning, and web technologies to solve real-world problems.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4" style={{ animation: "slideUp 0.8s ease-out 0.4s both" }}>
              <Button
                size="lg"
                variant="accent"
                className="gap-2"
                asChild
              >
                <a href="#contact">
                  <Mail className="w-5 h-5" />
                  Get in Touch
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="gap-2"
                asChild
              >
                <a href="/Mishal_Muhammed_Resume.docx" target="_blank" rel="noopener noreferrer">
                  <Eye className="w-5 h-5" />
                  View Resume
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="gap-2"
                asChild
              >
                <a href="/Mishal_UAE_CV.docx" download="Mishal_UAE_CV.docx">
                  <Download className="w-5 h-5" />
                  Download CV
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="gap-2"
                asChild
              >
                <a href="https://github.com/proteam123" target="_blank" rel="noopener noreferrer">
                  <Github className="w-5 h-5" />
                  GitHub
                </a>
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 pt-4" style={{ animation: "slideUp 0.8s ease-out 0.5s both" }}>
              <a
                href="https://linkedin.com/in/mishal-muhammed-a50797353"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-card hover:bg-accent/20 transition-all duration-300 hover:shadow-lg hover:shadow-accent/20 hover:-translate-y-1 active:scale-95"
              >
                <Linkedin className="w-5 h-5 text-accent" />
              </a>
              <a
                href="https://github.com/proteam123"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-card hover:bg-accent/20 transition-all duration-300 hover:shadow-lg hover:shadow-accent/20 hover:-translate-y-1 active:scale-95"
              >
                <Github className="w-5 h-5 text-accent" />
              </a>
            </div>
          </motion.div>

          {/* Right: Photo and Tech stack queue */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: "easeOut" }}
            className="space-y-6"
          >
            {/* Interactive globe */}
            <div
              className="relative mx-auto w-full h-[420px] md:h-[500px] overflow-hidden rounded-2xl border border-border/60 bg-card/30 shadow-xl backdrop-blur-sm ring-1 ring-border/50 transition-all duration-300 hover:shadow-2xl hover:shadow-accent/10 hover:-translate-y-1"
              style={{ animation: "slideInRight 0.8s ease-out 0.2s both" }}
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,hsl(var(--accent)/0.12),transparent_62%)]" />
              <AnimatedGlobe agentState={agentState} audioLevel={audioLevel} />
              <div className="pointer-events-none absolute inset-x-0 bottom-4 flex flex-col items-center gap-2 px-4">
                {showQuestions && (
                  <div className="pointer-events-auto w-full max-w-xs rounded-xl border border-cyan-400/30 bg-background/95 p-2 shadow-xl backdrop-blur-md">
                    <p className="px-2 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-cyan-400">
                      Ask about Mishal
                    </p>
                    <div className="flex flex-col gap-1">
                      {PREPARED_PORTFOLIO_QUESTIONS.map((question) => (
                        <button
                          key={question}
                          type="button"
                          onClick={() => {
                            setShowQuestions(false);
                            askQuestion(question);
                          }}
                          className="rounded-lg px-2.5 py-1.5 text-left text-xs text-foreground transition-colors hover:bg-cyan-500/15 hover:text-cyan-300"
                        >
                          {question}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="pointer-events-auto flex items-center gap-2">
                  <button
                    type="button"
                    onClick={toggleSession}
                    disabled={agentState === "connecting"}
                    aria-label={isSessionActive ? "Stop Gemini voice agent" : "Start Gemini voice agent"}
                    className="inline-flex items-center gap-2.5 rounded-full border border-cyan-400/40 bg-background/85 px-4 py-2 text-xs font-medium text-foreground shadow-lg backdrop-blur-md transition-all duration-200 hover:border-cyan-400 hover:bg-background disabled:opacity-70"
                  >
                    {agentState === "connecting" ? (
                      <Loader2 className="h-4 w-4 animate-spin text-cyan-400" />
                    ) : agentState === "speaking" ? (
                      <Volume2 className="h-4 w-4 animate-pulse text-cyan-400" />
                    ) : isSessionActive ? (
                      <MicOff className="h-4 w-4 text-rose-400" />
                    ) : (
                      <Mic className="h-4 w-4 text-cyan-400" />
                    )}
                    <span>{voiceLabel}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowQuestions((prev) => !prev)}
                    aria-label="Show prepared portfolio questions"
                    aria-expanded={showQuestions}
                    title="Prepared questions about Mishal"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-cyan-400/40 bg-background/85 text-cyan-400 shadow-lg backdrop-blur-md transition-all duration-200 hover:border-cyan-400 hover:bg-background"
                  >
                    <HelpCircle className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Tech stack queue */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-accent uppercase tracking-wider text-center" style={{ animation: "slideInRight 0.8s ease-out 0.2s both" }}>
                Tech Stack
              </h3>
              <div className="flex flex-wrap justify-center gap-3">
                {techStack.map((tech, idx) => (
                  <div
                    key={tech.name}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-card border border-border hover:border-accent hover:bg-accent/5 transition-all duration-300 cursor-default hover:shadow-lg hover:shadow-accent/20 hover:-translate-y-1 active:scale-95"
                    style={{
                      animation: `slideUp 0.6s ease-out ${0.3 + idx * 0.1}s both`,
                    }}
                  >
                    <span className="text-xl transition-transform duration-300 group-hover:scale-110">
                      {tech.icon}
                    </span>
                    <span className="text-sm font-medium text-foreground">
                      {tech.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Featured stat */}
            <div
              className="p-4 rounded-xl bg-card/50 backdrop-blur-sm border border-border hover:border-accent/50 hover:shadow-lg hover:shadow-accent/10 transition-all duration-300 hover:-translate-y-1 active:scale-95 text-center max-w-sm mx-auto"
              style={{ animation: "bounceIn 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55) 0.5s both" }}
            >
              <div className="text-2xl font-bold text-accent mb-1" style={{ animation: "pulseGlow 2s infinite" }}>
                3+
              </div>
              <p className="text-xs text-muted-foreground">
                AI-powered projects shipped in production
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes grid-move {
          0% {
            transform: translate(0, 0);
          }
          100% {
            transform: translate(50px, 50px);
          }
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-40px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(40px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes bounceIn {
          0% {
            opacity: 0;
            transform: scale(0.3) translateY(20px);
          }
          50% {
            opacity: 1;
          }
          70% {
            transform: scale(1.05);
          }
          100% {
            transform: scale(1) translateY(0);
          }
        }

        @keyframes pulseGlow {
          0%, 100% {
            text-shadow: 0 0 0 0 rgba(0, 217, 255, 0.7);
          }
          50% {
            text-shadow: 0 0 10px rgba(0, 217, 255, 0.4);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </section>
  );
}
