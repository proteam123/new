import { useEffect, useState } from "react";
import { ArrowDownRight, Download, Eye, HelpCircle, Loader2, Mic, MicOff, Volume2 } from "lucide-react";
import { toast } from "sonner";
import AnimatedGlobe from "./AnimatedGlobe";
import { useGeminiVoiceAgent } from "@/hooks/useGeminiVoiceAgent";
import { PREPARED_PORTFOLIO_QUESTIONS } from "@/lib/portfolioAgentPrompt";
import { CONTACT_INFO, HERO_TECH_STACK, PORTFOLIO_OWNER } from "@/data/portfolioData";

type HeroProps = {
  titleActive: boolean;
};

export default function Hero({ titleActive }: HeroProps) {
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
            ? "Retry Voice AI"
            : "Talk to Portfolio AI";

  const isSessionActive =
    agentState === "connecting" || agentState === "listening" || agentState === "speaking";

  return (
    <main
      id="hero"
      data-purpose="hero-section"
      className="relative mx-auto max-w-[1400px] overflow-hidden px-6 pt-6 pb-16 md:px-14 md:pt-8 md:pb-20"
    >
      {/* Subtle Ambient Background Blueprint Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 42%, rgba(37,99,235,0.08), transparent 55%), linear-gradient(to right, rgba(148,163,184,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.12) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 72px 72px, 72px 72px",
        }}
      />

      {/* Top Split Status Bar */}
      <div className="relative z-10 mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-border/70 pb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
        <div className="inline-flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          <span className="text-foreground">{PORTFOLIO_OWNER.statusBadge}</span>
        </div>
        <span className="hidden font-mono text-[10px] tracking-[0.2em] text-accent sm:inline">
          AVAILABLE FOR AI &amp; FULL-STACK ROLES
        </span>
      </div>

      {/* Editorial Display Headline */}
      <div className="relative z-0 mb-2 w-full select-none text-center md:mb-0">
        <h1
          id="hero-title"
          className={`hero-title-reveal text-[7.2vw] font-extrabold uppercase leading-[0.9] tracking-tight sm:text-[6.8vw] md:text-[5.2rem] lg:text-[6.8rem] ${
            titleActive ? "hero-title-active" : ""
          }`}
        >
          <span className="block text-foreground">MISHAL MUHAMMED</span>
          <span className="block">
            <span className="metallic-title">AI &amp; DATA SCIENCE</span>
          </span>
        </h1>
      </div>

      {/* Symmetrical 12-Column Centerpiece Grid (Seamless Transparent Globe) */}
      <div className="relative z-10 mt-2 grid grid-cols-1 items-center gap-8 md:-mt-2 md:grid-cols-12 md:gap-4">
        {/* Left Column: Academic Tag, Scroll Trigger & Resume/CV */}
        <div className="order-2 flex flex-col items-start pl-1 md:order-1 md:col-span-3 md:pl-2">
          <span className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">
            01 / PROFILE
          </span>
          <span className="mb-5 text-xs font-bold uppercase tracking-wider text-foreground">
            B.TECH AI &amp; DS · 2022–2026
          </span>

          <a
            href="#about"
            aria-label="Scroll to About Section"
            className="circle-btn mb-7 h-14 w-14 border-border bg-card/70 text-foreground backdrop-blur-sm hover:border-accent hover:bg-accent hover:text-accent-foreground md:h-16 md:w-16"
          >
            <ArrowDownRight className="h-5 w-5" />
          </a>

          <div className="flex flex-wrap gap-2">
            <a
              href={CONTACT_INFO.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-foreground shadow-sm transition hover:border-accent hover:text-accent"
            >
              <Eye className="h-3.5 w-3.5" />
              Resume
            </a>
            <a
              href={CONTACT_INFO.cvPath}
              download={CONTACT_INFO.cvFileName}
              className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-background shadow-sm transition hover:bg-accent hover:text-accent-foreground"
            >
              <Download className="h-3.5 w-3.5" />
              UAE CV
            </a>
          </div>
        </div>

        {/* Center Column: Seamless Floating 3D Globe (Zero Box / Blends Directly) */}
        <div
          id="voice-stage"
          className="order-1 relative z-10 flex flex-col items-center justify-center md:order-2 md:col-span-6"
        >
          <div className="relative flex w-full max-w-[380px] flex-col items-center">
            <div className="relative h-[250px] w-full sm:h-[295px] md:h-[330px]">
              <AnimatedGlobe agentState={agentState} audioLevel={audioLevel} />
            </div>

            {/* Floating Voice Control Pill Directly Below Globe */}
            <div className="relative z-20 -mt-2 flex w-full flex-col items-center gap-2 px-4">
              {showQuestions && (
                <div className="pointer-events-auto absolute bottom-12 z-30 w-full max-w-xs rounded-2xl border border-border bg-card/95 p-2.5 shadow-2xl backdrop-blur-md">
                  <p className="px-2.5 pb-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-accent">
                    Ask About Mishal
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
                        className="rounded-xl px-2.5 py-1.5 text-left text-xs font-medium text-foreground transition-colors hover:bg-secondary hover:text-accent"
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
                  className="inline-flex items-center gap-2.5 rounded-full border border-border bg-card/95 px-4 py-2 text-xs font-semibold tracking-wide text-foreground shadow-lg backdrop-blur-md transition-all hover:border-accent hover:text-accent disabled:opacity-70"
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
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card/95 text-muted-foreground shadow-lg backdrop-blur-md transition-colors hover:border-accent hover:text-accent"
                >
                  <HelpCircle className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Engineering Pitch & Core Stack */}
        <div className="order-3 flex flex-col items-start space-y-6 pr-1 text-left md:col-span-3 md:items-end md:pr-2 md:text-right">
          <p className="max-w-[260px] text-xs font-medium leading-relaxed text-muted-foreground">
            {PORTFOLIO_OWNER.heroBio}
          </p>

          <div className="flex flex-col space-y-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-muted-foreground md:items-end">
            {HERO_TECH_STACK.map((tech, idx) => (
              <a
                key={tech}
                href="#skills"
                className={`group inline-flex items-center gap-2 transition-all hover:translate-x-1 hover:text-accent md:hover:-translate-x-1 ${
                  idx === HERO_TECH_STACK.length - 1 ? "font-bold text-foreground" : ""
                }`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-border transition-colors group-hover:bg-accent md:order-2" />
                <span>{tech}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
