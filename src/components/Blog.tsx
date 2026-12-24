import { useEffect, useRef, useState } from "react";
import { EDUCATION_INFO, PROFESSIONAL_EXPERIENCES } from "@/data/portfolioData";

type TimelineChapter = {
  id: string;
  jumpLabel: string;
  phaseLabel: string;
  period: string;
  dateWatermark: string;
  organization: string;
  badge: string;
  titleLines: [string, string];
  summary: string;
  tags: string[];
  specs: Array<{ label: string; value: string }>;
};

const TIMELINE_CHAPTERS: TimelineChapter[] = [
  {
    id: "guido",
    jumpLabel: "GUIDO R&D",
    phaseLabel: "01 // RESEARCH & DEVELOPMENT",
    period: PROFESSIONAL_EXPERIENCES[0].period,
    dateWatermark: "DEC 2025 — OCT 2026",
    organization: PROFESSIONAL_EXPERIENCES[0].organization,
    badge: "ENGINEERING",
    titleLines: ["RESEARCH &", "DEVELOPMENT"],
    summary:
      PROFESSIONAL_EXPERIENCES[0].summary ||
      "Backend services, RESTful APIs, debugging, and system optimization.",
    tags: PROFESSIONAL_EXPERIENCES[0].tags,
    specs: [
      {
        label: "BACKEND & APIS",
        value: PROFESSIONAL_EXPERIENCES[0].highlights[0],
      },
      {
        label: "INTEGRATION",
        value: PROFESSIONAL_EXPERIENCES[0].highlights[1],
      },
      {
        label: "RELIABILITY",
        value: PROFESSIONAL_EXPERIENCES[0].highlights[2],
      },
    ],
  },
  {
    id: "ediglobe",
    jumpLabel: "EDIGLOBE AI/ML",
    phaseLabel: "02 // AI & ML INTERNSHIP",
    period: PROFESSIONAL_EXPERIENCES[1].period,
    dateWatermark: "JUL 2026 — OCT 2026",
    organization: PROFESSIONAL_EXPERIENCES[1].organization,
    badge: "MACHINE LEARNING",
    titleLines: ["AI & ML", "INTERNSHIP"],
    summary:
      "Data preprocessing, exploratory analysis, classical ML modeling, and NLP classification evaluation in Python.",
    tags: PROFESSIONAL_EXPERIENCES[1].tags,
    specs: [
      {
        label: "DATA PIPELINES",
        value: PROFESSIONAL_EXPERIENCES[1].highlights[0],
      },
      {
        label: "EDA & INSIGHTS",
        value: PROFESSIONAL_EXPERIENCES[1].highlights[1],
      },
      {
        label: "ML & NLP MODELS",
        value: PROFESSIONAL_EXPERIENCES[1].highlights[2],
      },
    ],
  },
  {
    id: "education-chapter",
    jumpLabel: "EDUCATION",
    phaseLabel: "03 // ACADEMIC FOUNDATION",
    period: EDUCATION_INFO.period,
    dateWatermark: "2022 — 2026",
    organization: EDUCATION_INFO.institution,
    badge: "B.TECH DEGREE",
    titleLines: ["AI & DATA", "SCIENCE"],
    summary: `${EDUCATION_INFO.degree} at ${EDUCATION_INFO.institution}, building foundations across computer vision, NLP, and software systems.`,
    tags: ["Artificial Intelligence", "Data Science", "Computer Vision", "NLP"],
    specs: [
      { label: "DEGREE", value: EDUCATION_INFO.degree },
      { label: "INSTITUTION", value: EDUCATION_INFO.institution },
      { label: "PERIOD", value: EDUCATION_INFO.period },
    ],
  },
];

export default function Blog() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const tickerTopRef = useRef<HTMLDivElement>(null);
  const tickerBottomRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const phaseRef = useRef<HTMLSpanElement>(null);
  const dateBgRefs = useRef<Array<HTMLDivElement | null>>([]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isStaticStack, setIsStaticStack] = useState(false);

  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const targetTranslateRef = useRef(0);
  const currentTranslateRef = useRef(0);
  const activeIdxRef = useRef(0);

  useEffect(() => {
    const checkStatic = () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setIsStaticStack(reduced || window.innerWidth < 768);
    };
    checkStatic();
    window.addEventListener("resize", checkStatic, { passive: true });
    return () => window.removeEventListener("resize", checkStatic);
  }, []);

  useEffect(() => {
    if (isStaticStack) {
      if (stageRef.current) stageRef.current.style.transform = "none";

      const panels = TIMELINE_CHAPTERS.map((_, idx) =>
        document.getElementById(`exp-panel-${idx}`),
      ).filter((el): el is HTMLElement => Boolean(el));

      if (!panels.length) return;

      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              const idx = panels.indexOf(entry.target as HTMLElement);
              if (idx >= 0) {
                setActiveIndex(idx);
                if (progressBarRef.current) {
                  progressBarRef.current.style.width = `${(((idx + 1) / panels.length) * 100).toFixed(0)}%`;
                }
              }
            }
          }
        },
        { rootMargin: "-35% 0px -45% 0px" },
      );

      panels.forEach((panel) => observer.observe(panel));
      return () => observer.disconnect();
    }

    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    let rafId = 0;

    const getGeometry = () => {
      const totalDist = section.offsetHeight - window.innerHeight;
      const maxTranslate = Math.max(0, stage.scrollWidth - window.innerWidth);
      return { totalDist, maxTranslate };
    };

    const renderFrame = () => {
      rafId = 0;

      const nextProgress =
        currentProgressRef.current +
        (targetProgressRef.current - currentProgressRef.current) * 0.09;
      const nextTranslate =
        currentTranslateRef.current +
        (targetTranslateRef.current - currentTranslateRef.current) * 0.09;

      currentProgressRef.current = nextProgress;
      currentTranslateRef.current = nextTranslate;

      stage.style.transform = `translate3d(${nextTranslate.toFixed(2)}px, 0, 0)`;

      dateBgRefs.current.forEach((el) => {
        if (!el) return;
        const offset = -nextTranslate * 0.14;
        el.style.transform = `translate3d(${offset.toFixed(2)}px, 0, 0)`;
      });

      if (tickerTopRef.current) {
        tickerTopRef.current.style.transform = `translate3d(${(nextTranslate * 0.35).toFixed(2)}px, 0, 0)`;
      }
      if (tickerBottomRef.current) {
        tickerBottomRef.current.style.transform = `translate3d(${(-nextTranslate * 0.25).toFixed(2)}px, 0, 0)`;
      }
      if (progressBarRef.current) {
        progressBarRef.current.style.width = `${(nextProgress * 100).toFixed(1)}%`;
      }

      const idx =
        nextProgress < 0.34 ? 0 : nextProgress < 0.68 ? 1 : 2;
      if (phaseRef.current) {
        phaseRef.current.textContent = TIMELINE_CHAPTERS[idx].phaseLabel;
      }
      if (activeIdxRef.current !== idx) {
        activeIdxRef.current = idx;
        setActiveIndex(idx);
      }

      if (
        Math.abs(targetProgressRef.current - currentProgressRef.current) > 0.0005 ||
        Math.abs(targetTranslateRef.current - currentTranslateRef.current) > 0.4
      ) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const onScroll = () => {
      const { totalDist, maxTranslate } = getGeometry();
      if (totalDist <= 0) return;

      const rect = section.getBoundingClientRect();
      const scrolled = -rect.top;
      const progress = Math.min(Math.max(scrolled / totalDist, 0), 1);

      targetProgressRef.current = progress;
      targetTranslateRef.current = -progress * maxTranslate;

      if (!rafId) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    onScroll();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isStaticStack]);

  const jumpToChapter = (index: number) => {
    if (isStaticStack) {
      setActiveIndex(index);
      const el = document.getElementById(`exp-panel-${index}`);
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    const section = sectionRef.current;
    if (!section) return;
    const totalDist = section.offsetHeight - window.innerHeight;
    const sectionTop = section.getBoundingClientRect().top + window.scrollY;
    const targetP = index === 0 ? 0.05 : index === 1 ? 0.5 : 0.96;
    window.scrollTo({
      top: sectionTop + targetP * totalDist,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="experience"
      data-purpose="experience-section"
      ref={sectionRef}
      className="relative w-full overflow-visible bg-[#060911] text-white"
      style={{ height: isStaticStack ? "auto" : "260vh" }}
    >
      <div
        id="exp-sticky-viewport"
        className={`${
          isStaticStack ? "relative" : "sticky top-0 h-[100dvh]"
        } flex w-full flex-col justify-between overflow-hidden bg-[#060911] select-none`}
      >
        {/* Atmospheric Blueprint Grid */}
        <div className="pointer-events-none absolute inset-0 opacity-25">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(rgba(96, 165, 250, 0.14) 1px, transparent 1px)",
              backgroundSize: "38px 38px",
            }}
          />
        </div>

        {/* Counter-drifting Ambient Running Tickers */}
        {!isStaticStack && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex flex-col justify-around overflow-hidden opacity-[0.035]"
          >
            <div
              ref={tickerTopRef}
              className="whitespace-nowrap text-[14vw] font-black uppercase leading-none tracking-tighter"
            >
              AI &amp; DATA SCIENCE &nbsp;&nbsp; FULL STACK SYSTEMS &nbsp;&nbsp; AI &amp; DATA SCIENCE &nbsp;&nbsp; FULL STACK SYSTEMS
            </div>
            <div
              ref={tickerBottomRef}
              className="whitespace-nowrap text-[14vw] font-black uppercase leading-none tracking-tighter"
            >
              2022 &nbsp;&nbsp; MES COLLEGE &nbsp;&nbsp; GUIDO R&amp;D &nbsp;&nbsp; EDIGLOBE AI/ML &nbsp;&nbsp; 2026
            </div>
          </div>
        )}

        {/* Top Minimalist HUD Bar */}
        <div className="relative z-30 flex w-full items-center justify-between border-b border-white/[0.08] bg-[#060911]/85 px-6 py-4 backdrop-blur-md md:px-14">
          <div className="flex items-center gap-4">
            <span
              ref={phaseRef}
              className="font-mono text-[11px] font-semibold uppercase tracking-widest text-blue-300"
            >
              {TIMELINE_CHAPTERS[activeIndex].phaseLabel}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="h-[3px] w-24 overflow-hidden rounded-full bg-white/10 sm:w-36">
              <div
                ref={progressBarRef}
                className="h-full bg-blue-500 transition-[width] duration-75"
                style={{ width: isStaticStack ? "100%" : "0%" }}
              />
            </div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
              {String(activeIndex + 1).padStart(2, "0")} / 03
            </span>
          </div>
        </div>

        {/* Horizontal Spatial Stage (Vertical on mobile / reduced motion) */}
        <div className="relative z-20 flex flex-1 items-center overflow-hidden">
          <div
            ref={stageRef}
            className={`flex ${
              isStaticStack ? "w-full flex-col divide-y divide-white/10" : "h-full flex-row items-center"
            }`}
            style={{ willChange: isStaticStack ? "auto" : "transform" }}
          >
            {TIMELINE_CHAPTERS.map((chapter, idx) => (
              <div
                key={chapter.id}
                id={`exp-panel-${idx}`}
                className={`relative flex flex-col justify-center ${
                  isStaticStack
                    ? "w-full px-6 py-10 sm:px-10"
                    : "w-[100vw] flex-shrink-0 px-8 md:px-16 lg:px-24"
                }`}
              >
                {/* Parallax Date Watermark */}
                <div
                  ref={(el) => {
                    dateBgRefs.current[idx] = el;
                  }}
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-8 right-10 hidden select-none text-[10vw] font-black uppercase tracking-tighter text-white/[0.04] md:block lg:right-24"
                >
                  {chapter.dateWatermark}
                </div>

                <div className="relative z-10 max-w-4xl">
                  <div className="mb-4 flex flex-wrap items-center gap-3 sm:gap-4">
                    <span className="text-xs font-semibold uppercase tracking-widest text-neutral-400">
                      {chapter.period}
                    </span>
                    <span className="h-[1px] w-10 bg-white/20" />
                    <span className="text-xs font-bold uppercase tracking-widest text-white">
                      {chapter.organization}
                    </span>
                    <span className="hidden items-center rounded-full border border-white/20 px-2.5 py-0.5 text-[10px] font-semibold uppercase text-neutral-300 sm:inline-flex">
                      {chapter.badge}
                    </span>
                  </div>

                  <h3 className="mb-6 text-4xl font-black uppercase leading-[0.92] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl">
                    {chapter.titleLines[0]}
                    <br />
                    {chapter.titleLines[1]}
                  </h3>

                  <p className="mb-8 max-w-2xl text-sm leading-relaxed text-neutral-300 sm:text-base md:text-lg">
                    {chapter.summary}
                  </p>

                  <div className="grid max-w-3xl grid-cols-1 gap-6 border-t border-white/10 pt-6 sm:grid-cols-3">
                    {chapter.specs.map((spec) => (
                      <div key={spec.label}>
                        <div className="mb-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-blue-300">
                          {spec.label}
                        </div>
                        <div className="text-xs font-medium leading-snug text-slate-200 sm:text-sm">
                          {spec.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {chapter.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-blue-400/25 bg-blue-500/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-blue-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Editorial Jump Bar */}
        <div className="relative z-30 flex w-full items-center justify-between border-t border-white/[0.08] bg-[#060911]/85 px-6 py-4 backdrop-blur-md md:px-14">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {TIMELINE_CHAPTERS.map((chapter, idx) => {
              const active = activeIndex === idx;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => jumpToChapter(idx)}
                  className={`rounded-md border px-3 py-1 text-[11px] font-bold uppercase tracking-widest transition-all ${
                    active
                      ? "border-blue-400/60 bg-blue-600/25 text-white"
                      : "border-white/10 text-slate-400 hover:border-blue-400/35 hover:text-white"
                  }`}
                >
                  {chapter.jumpLabel}
                </button>
              );
            })}
          </div>

          <span className="hidden font-mono text-[10px] uppercase tracking-widest text-neutral-500 sm:inline">
            {isStaticStack ? "EXPERIENCE LOG" : "SCROLL TO NAVIGATE"}
          </span>
        </div>
      </div>
    </section>
  );
}
