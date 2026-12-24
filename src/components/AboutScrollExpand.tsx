import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import {
  EDUCATION_INFO,
  KEY_ACHIEVEMENTS,
  PORTFOLIO_OWNER,
  SPOKEN_LANGUAGES,
} from "@/data/portfolioData";

export default function AboutScrollExpand() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const blurLayerRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const titleFirstRef = useRef<HTMLHeadingElement>(null);
  const titleRestRef = useRef<HTMLHeadingElement>(null);
  const dateRef = useRef<HTMLParagraphElement>(null);
  const promptRef = useRef<HTMLParagraphElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [isStaticLayout, setIsStaticLayout] = useState(false);

  useEffect(() => {
    const checkLayout = () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setIsStaticLayout(reduced || window.innerWidth < 768);
    };
    checkLayout();
    window.addEventListener("resize", checkLayout, { passive: true });
    return () => window.removeEventListener("resize", checkLayout);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (isStaticLayout) {
      if (containerRef.current) {
        containerRef.current.style.width = "100%";
        containerRef.current.style.height = "auto";
        containerRef.current.style.borderColor = "rgba(147, 197, 253, 0.2)";
      }
      if (contentRef.current) {
        contentRef.current.style.opacity = "1";
        contentRef.current.style.pointerEvents = "auto";
        contentRef.current.style.transform = "none";
      }
      if (blurLayerRef.current) {
        blurLayerRef.current.style.opacity = "0";
        blurLayerRef.current.style.visibility = "hidden";
      }
      if (bgRef.current) {
        bgRef.current.style.opacity = "1";
      }
      return;
    }

    const ASPECT_RATIO = 16 / 9;
    let rafId = 0;

    const applyFrame = (progress: number) => {
      const startW = 320;
      const startH = 410;

      const maxWByViewport = window.innerWidth * 0.94;
      const maxWByHeight = window.innerHeight * 0.84 * ASPECT_RATIO;
      const endW = Math.max(startW, Math.min(maxWByViewport, maxWByHeight));
      const endH = Math.max(startH, endW / ASPECT_RATIO);

      const currentW = startW + progress * (endW - startW);
      const currentH = startH + progress * (endH - startH);
      const textTranslateX = (progress * 140).toFixed(1);

      if (blurLayerRef.current) {
        if (progress < 0.45) {
          blurLayerRef.current.style.visibility = "visible";
          blurLayerRef.current.style.opacity = Math.max(0, 1 - progress * 2.3).toFixed(3);
        } else {
          blurLayerRef.current.style.opacity = "0";
          blurLayerRef.current.style.visibility = "hidden";
        }
      }

      if (containerRef.current) {
        containerRef.current.style.width = `${currentW.toFixed(1)}px`;
        containerRef.current.style.height = `${currentH.toFixed(1)}px`;
        const borderOpacity = (0.14 + (1 - progress) * 0.24).toFixed(2);
        containerRef.current.style.borderColor = `rgba(255, 255, 255, ${borderOpacity})`;
      }

      if (bgRef.current) {
        bgRef.current.style.opacity = Math.max(0.15, 1 - progress * 0.85).toFixed(3);
      }

      if (overlayRef.current) {
        overlayRef.current.style.opacity = Math.max(0.35, 0.8 - progress * 0.35).toFixed(3);
      }

      const titleOpacity = Math.max(0, 1 - progress * 1.6).toFixed(3);
      if (titleFirstRef.current) {
        titleFirstRef.current.style.transform = `translateX(-${textTranslateX}vw) translateZ(0)`;
        titleFirstRef.current.style.opacity = titleOpacity;
      }
      if (titleRestRef.current) {
        titleRestRef.current.style.transform = `translateX(${textTranslateX}vw) translateZ(0)`;
        titleRestRef.current.style.opacity = titleOpacity;
      }

      const subOpacity = Math.max(0, 1 - progress * 2.8).toFixed(3);
      if (dateRef.current) {
        dateRef.current.style.transform = `translateX(-${textTranslateX}vw)`;
        dateRef.current.style.opacity = subOpacity;
      }
      if (promptRef.current) {
        promptRef.current.style.transform = `translateX(${textTranslateX}vw)`;
        promptRef.current.style.opacity = subOpacity;
      }

      if (contentRef.current) {
        if (progress >= 0.82) {
          const fade = Math.min(1, (progress - 0.82) / 0.18);
          contentRef.current.style.opacity = fade.toFixed(3);
          contentRef.current.style.pointerEvents = fade > 0.5 ? "auto" : "none";
          contentRef.current.style.transform = `translateY(${((1 - fade) * 12).toFixed(1)}px)`;
        } else {
          contentRef.current.style.opacity = "0";
          contentRef.current.style.pointerEvents = "none";
          contentRef.current.style.transform = "translateY(14px)";
        }
      }
    };

    const renderFrame = () => {
      rafId = 0;
      const rect = section.getBoundingClientRect();
      const totalDist = section.offsetHeight - window.innerHeight;
      if (totalDist <= 0) return;

      const scrolled = -rect.top;
      const target = scrolled > 0 ? Math.min(Math.max(scrolled / totalDist / 0.88, 0), 1) : 0;
      applyFrame(target);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    renderFrame();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isStaticLayout]);

  return (
    <section
      id="about"
      data-purpose="about-scroll-expand"
      ref={sectionRef}
      className="relative w-full bg-[#080B14] text-white"
      style={{ minHeight: isStaticLayout ? "auto" : "195vh" }}
    >
      <div
        className={`${
          isStaticLayout ? "relative py-14" : "sticky top-0 h-[100dvh]"
        } z-10 flex w-full flex-col items-center justify-center overflow-hidden`}
      >
        {/* Procedural Carbon-Indigo Backdrop */}
        <div
          ref={bgRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 h-full w-full"
          style={{
            background:
              "radial-gradient(circle at 50% 35%, rgba(37,99,235,0.22) 0%, rgba(15,23,42,0.75) 45%, #060911 100%)",
          }}
        >
          <div
            className="absolute inset-0 opacity-25"
            style={{
              backgroundImage:
                "linear-gradient(rgba(147,197,253,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(147,197,253,0.07) 1px, transparent 1px)",
              backgroundSize: "56px 56px",
            }}
          />
        </div>

        <div className="relative z-10 mx-auto flex h-full w-full max-w-[1400px] flex-col items-center justify-center px-5 md:px-4">
          {isStaticLayout && (
            <div className="mb-6 w-full text-left">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-blue-400">
                ABOUT ME
              </span>
              <h2 className="mt-1 text-3xl font-black uppercase tracking-tight text-white">
                BACKGROUND &amp; VISION
              </h2>
            </div>
          )}

          {/* Expanding Monochrome Media Stage */}
          <div
            ref={containerRef}
            className="relative overflow-hidden rounded-2xl bg-[#070709] shadow-2xl"
            style={{
              width: isStaticLayout ? "100%" : "320px",
              height: isStaticLayout ? "auto" : "410px",
              maxWidth: isStaticLayout ? "100%" : "95vw",
              maxHeight: isStaticLayout ? "none" : "86vh",
              border: "1px solid rgba(255,255,255,0.25)",
              boxShadow: "0 25px 60px -15px rgba(0, 0, 0, 0.9)",
              willChange: isStaticLayout ? "auto" : "width, height",
            }}
          >
            {/* Procedural Geometric Spotlight Artwork */}
            <div
              aria-hidden="true"
              className="absolute inset-0 overflow-hidden rounded-xl bg-[#070B16]"
            >
              <svg
                viewBox="0 0 1200 675"
                preserveAspectRatio="xMidYMid slice"
                className="h-full w-full opacity-95"
              >
                <defs>
                  <radialGradient id="sem-spotlight" cx="50%" cy="42%" r="58%">
                    <stop offset="0%" stopColor="rgba(59,130,246,0.34)" />
                    <stop offset="48%" stopColor="rgba(37,99,235,0.09)" />
                    <stop offset="100%" stopColor="rgba(7,11,22,0)" />
                  </radialGradient>
                </defs>
                <rect width="1200" height="675" fill="#070B16" />
                <rect width="1200" height="675" fill="url(#sem-spotlight)" />
                <circle cx="600" cy="338" r="245" fill="none" stroke="rgba(147,197,253,0.14)" strokeWidth="1" />
                <circle cx="600" cy="338" r="165" fill="none" stroke="rgba(96,165,250,0.22)" strokeWidth="1" strokeDasharray="6 8" />
                <circle cx="600" cy="338" r="92" fill="none" stroke="rgba(147,197,253,0.3)" strokeWidth="1" />
                <line x1="0" y1="338" x2="1200" y2="338" stroke="rgba(147,197,253,0.08)" strokeWidth="1" />
                <line x1="600" y1="0" x2="600" y2="675" stroke="rgba(147,197,253,0.08)" strokeWidth="1" />
              </svg>
            </div>

            {/* Pre-blurred layer that fades out smoothly on scroll */}
            <div
              ref={blurLayerRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-xl bg-black/40 backdrop-blur-xl"
              style={{ opacity: isStaticLayout ? 0 : 1, willChange: "opacity" }}
            />

            {/* Gradient overlay */}
            <div
              ref={overlayRef}
              className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-b from-black/75 via-transparent to-black/85"
            />

            {/* Perimeter Editorial Content */}
            <div
              ref={contentRef}
              className={`${
                isStaticLayout ? "relative opacity-100" : "absolute inset-0 opacity-0"
              } z-20 flex flex-col justify-between gap-6 p-6 transition-all duration-300 sm:p-8 md:p-10`}
              style={{
                pointerEvents: isStaticLayout ? "auto" : "none",
                transform: isStaticLayout ? "none" : "translateY(14px)",
              }}
            >
              {/* Top Perimeter */}
              <div className="flex flex-col justify-between gap-2 border-b border-white/15 pb-4 sm:flex-row sm:items-baseline">
                <h3 className="max-w-2xl text-xs font-extrabold uppercase tracking-tight text-white sm:text-sm md:text-base">
                  STRUCTURED, USER-FOCUSED AI SYSTEMS BUILT ON ENGINEERING &amp; RESEARCH
                </h3>
                <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                  {PORTFOLIO_OWNER.statusBadge}
                </span>
              </div>

              {/* Center Zone: Key Achievements */}
              <div className="my-auto grid grid-cols-1 gap-3.5 py-2 sm:grid-cols-3 md:gap-4 md:py-6">
                {KEY_ACHIEVEMENTS.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-white/12 bg-white/[0.04] p-4 backdrop-blur-sm md:p-5"
                  >
                    <div className="text-2xl font-black tracking-tight text-white sm:text-3xl md:text-4xl">
                      {item.value}
                    </div>
                    <div className="mt-1 text-xs font-bold uppercase tracking-wider text-neutral-200">
                      {item.title}
                    </div>
                    <p className="mt-1 text-[11px] text-neutral-400">{item.subtitle}</p>
                  </div>
                ))}
              </div>

              {/* Bottom Perimeter */}
              <div className="flex flex-col justify-between gap-5 border-t border-white/15 pt-4 md:flex-row md:items-end">
                <div className="max-w-2xl space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-blue-300">
                      {EDUCATION_INFO.degree}
                    </span>
                    <span className="text-white/25">•</span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                      {SPOKEN_LANGUAGES.map((l) => `${l.lang} (${l.level})`).join(" • ")}
                    </span>
                  </div>
                  <p className="text-xs font-medium leading-relaxed text-neutral-300">
                    {PORTFOLIO_OWNER.professionalSummary}
                  </p>
                </div>

                <div className="flex flex-wrap shrink-0 items-center gap-3">
                  <a
                    href="#contact"
                    className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-blue-500"
                  >
                    <span>GET IN TOUCH</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href="#skills"
                    className="pointer-events-auto rounded-full border border-blue-400/40 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:border-blue-300"
                  >
                    SKILLS
                  </a>
                </div>
              </div>
            </div>

            {/* Closed Card Subtitle Labels (Desktop Scroll Stage Only) */}
            {!isStaticLayout && (
              <div className="pointer-events-none absolute inset-x-0 bottom-6 z-10 flex flex-col items-center text-center">
                <p
                  ref={dateRef}
                  className="text-sm font-semibold uppercase tracking-[0.2em] text-neutral-200 md:text-base"
                >
                  BACKGROUND &amp; VISION
                </p>
                <p
                  ref={promptRef}
                  className="mt-1 font-mono text-[10px] font-medium uppercase tracking-[0.24em] text-neutral-400"
                >
                  SCROLL TO EXPAND
                </p>
              </div>
            )}
          </div>

          {/* Splitting Title Overlay (Desktop Scroll Stage Only) */}
          {!isStaticLayout && (
            <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 text-center">
              <h2
                ref={titleFirstRef}
                className="text-5xl font-black uppercase tracking-tight text-white drop-shadow-2xl sm:text-6xl md:text-7xl lg:text-8xl"
                style={{ willChange: "transform, opacity" }}
              >
                ABOUT
              </h2>
              <h2
                ref={titleRestRef}
                className="text-5xl font-black uppercase tracking-tight text-white drop-shadow-2xl sm:text-6xl md:text-7xl lg:text-8xl"
                style={{ willChange: "transform, opacity" }}
              >
                ME
              </h2>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
