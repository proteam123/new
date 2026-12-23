export const PORTFOLIO_SECTIONS = [
  "hero",
  "resume_cv",
  "projects",
  "skills",
  "education",
  "certifications",
  "experience",
  "contact",
] as const;

export type PortfolioSection = (typeof PORTFOLIO_SECTIONS)[number];

const SECTION_ELEMENT_IDS: Record<PortfolioSection, string> = {
  hero: "hero",
  resume_cv: "resume-cv",
  projects: "projects",
  skills: "skills",
  education: "education",
  certifications: "certifications",
  experience: "experience",
  contact: "contact",
};

const HIGHLIGHT_CLASS = "portfolio-voice-highlight";
const HIGHLIGHT_DURATION_MS = 4000;

let activeElement: HTMLElement | null = null;
let clearHighlightTimer: number | null = null;

export function isPortfolioSection(value: unknown): value is PortfolioSection {
  return typeof value === "string" && (PORTFOLIO_SECTIONS as readonly string[]).includes(value);
}

const SECTION_KEYWORDS: Array<{ section: PortfolioSection; pattern: RegExp }> = [
  { section: "resume_cv", pattern: /\b(cv|resume|curriculum vitae|download)\b/i },
  { section: "contact", pattern: /\b(contact|email|phone|reach|message|hire|linkedin|github)\b/i },
  { section: "education", pattern: /\b(education|study|studied|college|degree|b\.?tech|university|mes)\b/i },
  { section: "certifications", pattern: /\b(certif\w*|course\w*|forage|ibm|prompters|outrix|techmaghi)\b/i },
  { section: "experience", pattern: /\b(experience|work|intern\w*|job|guido|ediglobe|career)\b/i },
  { section: "projects", pattern: /\b(project\w*|mentora|pose|curl|clickbait|rag|news-agent|ai daily|local ocr|docling|multimodal|graphrag|neo4j|text-to-sql|expense tracker|built)\b/i },
  { section: "skills", pattern: /\b(skill\w*|tech\s*stack|python|react|fastapi|ml|machine learning|ai)\b/i },
  { section: "hero", pattern: /\b(who is mishal|about mishal|introduce|overview)\b/i },
];

export function detectPortfolioSectionFromText(text: string): PortfolioSection | null {
  const normalized = text.trim();
  if (!normalized) return null;

  for (const entry of SECTION_KEYWORDS) {
    if (entry.pattern.test(normalized)) {
      return entry.section;
    }
  }
  return null;
}

const STOP_INTENT_PATTERN =
  /\b(no\s+thank\s*you|no\s+thanks|thank\s*you|thanks|goodbye|bye|see\s+you|that'?s\s+all|nothing\s+else|i'?m\s+good|i'?m\s+done|all\s+good|stop(\s+listening|\s+voice|\s+agent)?|exit|quit|cancel)\b/i;

export function isStopIntentText(text: string): boolean {
  const normalized = text.trim();
  if (!normalized) return false;
  if (/^no[.!?\s]*$/i.test(normalized)) return true;
  return STOP_INTENT_PATTERN.test(normalized);
}

/**
 * Smooth-scrolls to the requested portfolio section and highlights it for 4 seconds.
 */
export function focusPortfolioSection(section: PortfolioSection): boolean {
  const elementId = SECTION_ELEMENT_IDS[section];
  const target = document.getElementById(elementId);
  if (!target) return false;

  if (clearHighlightTimer !== null) {
    window.clearTimeout(clearHighlightTimer);
    clearHighlightTimer = null;
  }

  if (activeElement) {
    activeElement.classList.remove(HIGHLIGHT_CLASS);
    activeElement = null;
  }

  target.scrollIntoView({
    behavior: "smooth",
    block: section === "resume_cv" || section === "education" || section === "certifications" ? "center" : "start",
  });

  // Force reflow so re-triggering the same section restarts the 4s pulse cleanly
  void target.offsetWidth;
  target.classList.add(HIGHLIGHT_CLASS);
  activeElement = target;

  clearHighlightTimer = window.setTimeout(() => {
    target.classList.remove(HIGHLIGHT_CLASS);
    if (activeElement === target) {
      activeElement = null;
    }
    clearHighlightTimer = null;
  }, HIGHLIGHT_DURATION_MS);

  return true;
}
