import { useState } from "react";
import {
  Brain,
  ChevronRight,
  Code,
  Database,
  Globe,
  Layers,
  Lightbulb,
  MessageSquare,
  Wrench,
} from "lucide-react";
import {
  CERTIFICATIONS_LIST,
  EDUCATION_INFO,
  SKILL_CATEGORIES,
  SPOKEN_LANGUAGES,
  type SkillIconName,
} from "@/data/portfolioData";

const SKILL_ICONS: Record<SkillIconName, typeof Code> = {
  Code,
  Globe,
  Brain,
  Wrench,
  Database,
  Layers,
  Lightbulb,
  MessageSquare,
};

export default function Skills() {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const activeCategory = SKILL_CATEGORIES[activeIdx];
  const ActiveIcon = SKILL_ICONS[activeCategory.iconName];

  return (
    <section
      id="skills"
      data-purpose="services-section"
      className="mx-auto max-w-[1400px] border-t border-border px-6 py-20 md:px-14"
    >
      {/* Header */}
      <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <span className="mb-2 block font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
            03 / CAPABILITY MATRIX
          </span>
          <h2 className="text-3xl font-black uppercase tracking-tight text-foreground md:text-5xl">
            SKILLS &amp; CREDENTIALS
          </h2>
        </div>
        <p className="max-w-md text-xs font-medium uppercase leading-relaxed tracking-wider text-muted-foreground">
          SELECT ANY DOMAIN TO INSPECT CORE LANGUAGES, FRAMEWORKS, AND ENGINEERING PRACTICES.
        </p>
      </div>

      {/* Split 2-Column Capability Matrix */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Numbered Domain Selector */}
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = SKILL_ICONS[category.iconName];
            const isActive = activeIdx === idx;
            return (
              <button
                key={category.category}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`flex items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left transition-all ${
                  isActive
                    ? "border-accent bg-accent text-accent-foreground shadow-md"
                    : "border-border bg-card text-foreground hover:border-accent/50"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`font-mono text-[11px] font-bold ${
                      isActive ? "text-accent-foreground/80" : "text-muted-foreground"
                    }`}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="truncate text-xs font-bold uppercase tracking-wider">
                    {category.category}
                  </span>
                </div>
                <ChevronRight
                  className={`h-4 w-4 shrink-0 transition-transform ${
                    isActive ? "translate-x-0.5" : "opacity-45"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Right: Active Capability Inspector Panel */}
        <div className="flex flex-col justify-between rounded-[28px] border border-border bg-card p-7 shadow-sm lg:col-span-7 md:p-9">
          <div className="space-y-6">
            <div className="flex items-start justify-between gap-4 border-b border-border pb-5">
              <div>
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-accent">
                  DOMAIN {String(activeIdx + 1).padStart(2, "0")} / {String(SKILL_CATEGORIES.length).padStart(2, "0")}
                </span>
                <h3 className="mt-1 text-2xl font-black uppercase tracking-tight text-foreground md:text-3xl">
                  {activeCategory.category}
                </h3>
              </div>
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-accent/25 bg-accent/10 text-accent">
                <ActiveIcon className="h-6 w-6" />
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {activeCategory.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-border bg-secondary/70 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-foreground transition hover:border-accent hover:text-accent"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
            <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              {activeCategory.skills.length} VERIFIED CAPABILITIES IN THIS STACK
            </span>
            <a
              href="#projects"
              className="text-xs font-bold uppercase tracking-wider text-accent hover:underline"
            >
              See Applied Projects →
            </a>
          </div>
        </div>
      </div>

      {/* Education, Spoken Languages & Certifications */}
      <div className="mt-16 space-y-12 border-t border-border pt-14">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* Education */}
          <div id="education" className="space-y-4 md:col-span-7">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
              ACADEMIC DEGREE
            </span>
            <h3 className="text-2xl font-black uppercase tracking-tight text-foreground">
              EDUCATION
            </h3>
            <div className="rounded-3xl border border-border bg-card p-6 transition-colors hover:border-accent/50">
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                {EDUCATION_INFO.period}
              </p>
              <p className="mt-2 text-lg font-bold text-foreground">
                {EDUCATION_INFO.degree}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                {EDUCATION_INFO.institution}
              </p>
            </div>
          </div>

          {/* Spoken Languages */}
          <div className="space-y-4 md:col-span-5">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
              SPOKEN FLUENCY
            </span>
            <h3 className="text-2xl font-black uppercase tracking-tight text-foreground">
              LANGUAGES
            </h3>
            <div className="flex flex-col gap-3">
              {SPOKEN_LANGUAGES.map((item) => (
                <div
                  key={item.lang}
                  className="flex items-center justify-between rounded-2xl border border-border bg-card px-5 py-3.5 transition-colors hover:border-accent/50"
                >
                  <span className="text-sm font-bold uppercase tracking-wider text-foreground">
                    {item.lang}
                  </span>
                  <span className="rounded-full border border-border bg-secondary px-3 py-0.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    {item.level}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Certifications */}
        <div id="certifications" className="space-y-4">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
                CREDENTIALS &amp; TRAINING
              </span>
              <h3 className="text-2xl font-black uppercase tracking-tight text-foreground">
                CERTIFICATIONS &amp; COURSES
              </h3>
            </div>
            <span className="font-mono text-xs text-muted-foreground">
              {String(CERTIFICATIONS_LIST.length).padStart(2, "0")} ITEMS
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {CERTIFICATIONS_LIST.map((cert, idx) => (
              <div
                key={cert}
                className="flex items-center gap-4 rounded-2xl border border-border bg-card px-5 py-4 transition-all hover:border-accent/50"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-accent/30 bg-accent/10 font-mono text-[11px] font-bold text-accent">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <p className="text-sm font-medium text-foreground">{cert}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
