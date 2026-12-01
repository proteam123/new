import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail, Eye, Download, Mic, MicOff, Loader2, Volume2, HelpCircle } from "lucide-react";
import { toast } from "sonner";
import AnimatedGlobe from "./AnimatedGlobe";
import { useGeminiVoiceAgent } from "@/hooks/useGeminiVoiceAgent";
import { PREPARED_PORTFOLIO_QUESTIONS } from "@/lib/portfolioAgentPrompt";

const techStack = [
  "Python",
  "TypeScript",
  "React",
  "FastAPI",
  "Computer Vision",
  "RAG & LLMs",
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
    <section id="hero" className="relative pt-14 pb-16 md:pt-24 md:pb-24 overflow-hidden">
      {/* Content */}
      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left: Name and intro */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="lg:col-span-6 space-y-8"
          >
            <div className="inline-flex items-center gap-2.5 rounded-full border border-border bg-card/80 px-3.5 py-1.5 text-xs font-medium text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span>Working as an AI Engineer &amp; Full-Stack Developer · Abu Dhabi, UAE</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl md:text-[3.5rem] font-bold tracking-[-0.035em] leading-[1.05] text-foreground">
                Mishal Muhammed TM
              </h1>
              <p className="text-lg md:text-xl font-normal text-muted-foreground tracking-tight">
                AI &amp; Data Science Engineer building computer vision, RAG, and production web systems.
              </p>
            </div>

            <p className="text-[15px] text-muted-foreground/90 max-w-lg leading-relaxed">
              Artificial Intelligence and Data Science graduate focused on structured, user-centered AI applications—spanning multimodal retrieval, explainable NLP, and real-time computer vision.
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

          {/* Right: Interactive Globe & Capabilities */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-6 space-y-5"
          >
            {/* Interactive globe */}
            <div
              className="relative mx-auto w-full h-[400px] md:h-[460px] overflow-hidden rounded-2xl border border-border bg-card/70 backdrop-blur-sm transition-colors duration-300 hover:border-foreground/20"
            >
              <AnimatedGlobe agentState={agentState} audioLevel={audioLevel} />
              <div className="pointer-events-none absolute inset-x-0 bottom-4 flex flex-col items-center gap-2 px-4">
                {showQuestions && (
                  <div className="pointer-events-auto w-full max-w-xs rounded-xl border border-border bg-card/95 p-2 shadow-2xl backdrop-blur-md">
                    <p className="px-2.5 pb-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                      Ask about Mishal
                    </p>
                    <div className="flex flex-col gap-0.5">
                      {PREPARED_PORTFOLIO_QUESTIONS.map((question) => (
                        <button
                          key={question}
                          type="button"
                          onClick={() => {
                            setShowQuestions(false);
                            askQuestion(question);
                          }}
                          className="rounded-lg px-2.5 py-1.5 text-left text-xs text-foreground transition-colors hover:bg-secondary"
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
                    className="inline-flex items-center gap-2.5 rounded-full border border-border bg-background/90 px-4 py-2 text-xs font-medium text-foreground shadow-lg backdrop-blur-md transition-colors duration-200 hover:border-foreground/30 hover:bg-background disabled:opacity-70"
                  >
                    {agentState === "connecting" ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin text-accent" />
                    ) : agentState === "speaking" ? (
                      <Volume2 className="h-3.5 w-3.5 animate-pulse text-accent" />
                    ) : isSessionActive ? (
                      <MicOff className="h-3.5 w-3.5 text-rose-500" />
                    ) : (
                      <Mic className="h-3.5 w-3.5 text-accent" />
                    )}
                    <span>{voiceLabel}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowQuestions((prev) => !prev)}
                    aria-label="Show prepared portfolio questions"
                    aria-expanded={showQuestions}
                    title="Prepared questions about Mishal"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-background/90 text-muted-foreground shadow-lg backdrop-blur-md transition-colors duration-200 hover:border-foreground/30 hover:text-foreground"
                  >
                    <HelpCircle className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Core Capabilities */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              {techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-border bg-card/70 px-3 py-1.5 font-mono text-xs text-muted-foreground transition-colors hover:border-foreground/25 hover:text-foreground"
                >
                  {tech}
                </span>
              ))}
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
