import {
  CERTIFICATIONS_LIST,
  CONTACT_INFO,
  EDUCATION_INFO,
  HERO_TECH_STACK,
  KEY_ACHIEVEMENTS,
  PORTFOLIO_OWNER,
  PORTFOLIO_PROJECTS,
  PROFESSIONAL_EXPERIENCES,
  SITE_INCONSISTENCIES,
  SKILL_CATEGORIES,
  SPOKEN_LANGUAGES,
} from "../data/portfolioData.js";

export const PORTFOLIO_DATA_SECTIONS = [
  "all",
  "hero",
  "projects",
  "skills",
  "education",
  "certifications",
  "languages",
  "experience",
  "achievements",
  "summary",
  "contact",
  "resume_cv",
] as const;

export type PortfolioDataSection = (typeof PORTFOLIO_DATA_SECTIONS)[number];

type PortfolioDocument = {
  id: string;
  section: Exclude<PortfolioDataSection, "all">;
  title: string;
  keywords: string[];
  content: string;
};

const QUERY_SYNONYMS: Record<string, string[]> = {
  cv: ["resume", "curriculum", "vitae", "docx", "download", "uae"],
  resume: ["cv", "docx", "download", "view"],
  job: ["experience", "work", "internship", "intern", "guido", "ediglobe", "career", "engineer"],
  work: ["experience", "job", "internship", "projects", "guido", "ediglobe"],
  intern: ["internship", "ediglobe", "outrix", "techmaghi", "experience"],
  study: ["education", "college", "degree", "btech", "mes", "university"],
  college: ["education", "mes", "engineering", "malappuram", "kerala", "degree"],
  degree: ["education", "btech", "artificial", "intelligence", "data", "science"],
  tech: ["skills", "stack", "tools", "frameworks", "languages", "python", "react", "fastapi"],
  stack: ["skills", "tech", "tools", "frameworks", "languages"],
  hire: ["contact", "email", "phone", "availability", "relocation", "full-time", "freelance"],
  reach: ["contact", "email", "phone", "linkedin", "github"],
  mail: ["email", "contact", "gmail"],
  number: ["phone", "contact", "mobile"],
  bio: ["hero", "summary", "about", "mishal", "graduate", "undergraduate"],
  about: ["hero", "summary", "bio", "mishal", "education", "experience"],
  who: ["mishal", "hero", "summary", "education"],
  course: ["certifications", "courses", "forage", "ibm", "simplilearn", "prompters"],
  certificate: ["certifications", "courses"],
  count: ["achievements", "projects", "certifications", "inconsistency"],
  many: ["achievements", "projects", "certifications", "count"],
  language: ["languages", "spoken", "english", "malayalam", "hindi", "programming"],
  services: ["availability", "freelance", "collaborations"],
  publication: ["publications", "papers", "journal", "conference"],
  location: ["abu dhabi", "uae", "kerala", "india", "relocation", "contact", "hero"],
  uae: ["abu dhabi", "location", "cv", "hero"],
  dubai: ["abu dhabi", "uae", "prompters", "future"],
  ocr: ["local ocr", "docling", "markdown"],
  sql: ["text-to-sql", "mysql", "database"],
  graph: ["graphrag", "neo4j", "knowledge"],
  news: ["ai daily", "news-agent"],
  expense: ["personal expense tracker", "streamlit"],
};

function buildPortfolioDocuments(): PortfolioDocument[] {
  return [
    {
      id: "hero-overview",
      section: "hero",
      title: "Hero Overview & Core Capabilities",
      keywords: [
        "name",
        "mishal",
        "title",
        "bio",
        "hero",
        "abu dhabi",
        "uae",
        "engineer",
        "full-stack",
        "tech stack",
        "overview",
      ],
      content: [
        `Name: ${PORTFOLIO_OWNER.name}`,
        `Status Badge: ${PORTFOLIO_OWNER.statusBadge}`,
        `Headline: ${PORTFOLIO_OWNER.heroTitle}`,
        `Bio: ${PORTFOLIO_OWNER.heroBio}`,
        `Hero Core Capabilities: ${HERO_TECH_STACK.join(", ")}`,
      ].join("\n"),
    },
    ...PORTFOLIO_PROJECTS.map((project) => ({
      id: `project-${project.id}`,
      section: "projects" as const,
      title: `Project: ${project.title}`,
      keywords: [
        "project",
        "projects",
        "built",
        project.title.toLowerCase(),
        project.subtitle.toLowerCase(),
        ...project.tags.map((t) => t.toLowerCase()),
      ],
      content: [
        `Title: ${project.title}`,
        `Subtitle: ${project.subtitle}`,
        `Period: ${project.period}`,
        `Description: ${project.description}`,
        `Technologies/Tags: ${project.tags.join(", ")}`,
        project.demoUrl ? `Demo URL: ${project.demoUrl}` : null,
        project.audioUrl ? `Demo Audio URL: ${project.audioUrl}` : null,
        `Repository URL: ${project.repoUrl}`,
      ]
        .filter(Boolean)
        .join("\n"),
    })),
    ...SKILL_CATEGORIES.map((category, idx) => ({
      id: `skills-${idx}`,
      section: "skills" as const,
      title: `Skills — ${category.category}`,
      keywords: [
        "skill",
        "skills",
        "expertise",
        category.category.toLowerCase(),
        ...category.skills.map((s) => s.toLowerCase()),
      ],
      content: `Category: ${category.category}\nSkills: ${category.skills.join(", ")}`,
    })),
    {
      id: "education",
      section: "education",
      title: "Education",
      keywords: ["education", "degree", "college", "b.tech", "btech", "mes", "malappuram", "kerala", "2022", "2026"],
      content: [
        `Degree: ${EDUCATION_INFO.degree}`,
        `Institution: ${EDUCATION_INFO.institution}`,
        `Period: ${EDUCATION_INFO.period}`,
      ].join("\n"),
    },
    {
      id: "certifications",
      section: "certifications",
      title: "Certifications & Courses",
      keywords: [
        "certifications",
        "courses",
        "forage",
        "deloitte",
        "datacom",
        "ibm",
        "hive",
        "hadoop",
        "r programming",
        "simplilearn",
        "techmaghi",
        "outrix",
        "dubai",
        "prompters",
      ],
      content: `Certifications & Courses (${CERTIFICATIONS_LIST.length} listed):\n${CERTIFICATIONS_LIST.map((item, idx) => `${idx + 1}. ${item}`).join("\n")}`,
    },
    {
      id: "spoken-languages",
      section: "languages",
      title: "Spoken Languages",
      keywords: ["languages", "spoken", "english", "malayalam", "hindi", "fluent", "advanced", "beginner"],
      content: `Spoken Languages:\n${SPOKEN_LANGUAGES.map((item) => `- ${item.lang}: ${item.level}`).join("\n")}`,
    },
    ...PROFESSIONAL_EXPERIENCES.map((exp, idx) => ({
      id: `experience-${idx}`,
      section: "experience" as const,
      title: `Experience — ${exp.role} at ${exp.organization}`,
      keywords: [
        "experience",
        "work",
        "internship",
        exp.role.toLowerCase(),
        exp.organization.toLowerCase(),
        ...exp.tags.map((t) => t.toLowerCase()),
      ],
      content: [
        `Role: ${exp.role}`,
        `Organization: ${exp.organization}`,
        `Period: ${exp.period}`,
        exp.summary ? `Summary: ${exp.summary}` : null,
        `Key Responsibilities:\n${exp.highlights.map((h) => `- ${h}`).join("\n")}`,
        `Tags: ${exp.tags.join(", ")}`,
      ]
        .filter(Boolean)
        .join("\n"),
    })),
    {
      id: "achievements",
      section: "achievements",
      title: "Key Achievements",
      keywords: ["achievements", "highlights", "stats", "shipped", "certifications", "tech stack"],
      content: KEY_ACHIEVEMENTS.map((a) => `${a.value} ${a.title} — ${a.subtitle}`).join("\n"),
    },
    {
      id: "summary",
      section: "summary",
      title: "Professional Summary & Availability",
      keywords: ["summary", "availability", "relocation", "freelance", "full-time", "collaborations", "undergraduate"],
      content: PORTFOLIO_OWNER.professionalSummary,
    },
    {
      id: "contact",
      section: "contact",
      title: "Contact Information & Social Links",
      keywords: ["contact", "email", "phone", "location", "kerala", "github", "linkedin", "availability", "relocation"],
      content: [
        `Email: ${CONTACT_INFO.email}`,
        `Phone: ${CONTACT_INFO.phone}`,
        `Contact Card Location: ${CONTACT_INFO.location}`,
        `GitHub: ${CONTACT_INFO.githubUrl}`,
        `LinkedIn: ${CONTACT_INFO.linkedinUrl}`,
        `Availability: ${CONTACT_INFO.availabilityBadge}`,
      ].join("\n"),
    },
    {
      id: "resume-cv",
      section: "resume_cv",
      title: "Resume & CV Downloads",
      keywords: ["resume", "cv", "download", "view", "docx", "uae"],
      content: [
        `Resume File: ${CONTACT_INFO.resumeFileName} (viewable online and downloadable from Hero and Contact sections at ${CONTACT_INFO.resumePath})`,
        `CV File: ${CONTACT_INFO.cvFileName} (downloadable from Hero and Contact sections at ${CONTACT_INFO.cvPath})`,
      ].join("\n"),
    },
    {
      id: "site-discrepancies",
      section: "achievements",
      title: "Site Consistency Notes",
      keywords: ["count", "projects", "certifications", "location", "graduate", "undergraduate", "inconsistent", "discrepancy"],
      content: `Known wording differences shown on the site:\n${SITE_INCONSISTENCIES.map((note) => `- ${note}`).join("\n")}`,
    },
  ];
}

const PORTFOLIO_DOCUMENTS = buildPortfolioDocuments();

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9+.#\s-]/g, " ")
    .split(/\s+/)
    .map((t) => t.trim())
    .filter((t) => t.length >= 2);
}

function expandTokens(tokens: string[]): string[] {
  const expanded = new Set<string>(tokens);
  for (const token of tokens) {
    const synonyms = QUERY_SYNONYMS[token];
    if (synonyms) {
      for (const synonym of synonyms) {
        expanded.add(synonym);
      }
    }
  }
  return Array.from(expanded);
}

function readLiveDomSections(): Array<{ id: string; text: string }> {
  if (typeof document === "undefined") {
    return [];
  }

  const sections = Array.from(
    document.querySelectorAll(
      "#hero, section[id], footer[id], #education, #certifications, #resume-cv",
    ),
  );
  const seen = new Set<string>();
  const snapshots: Array<{ id: string; text: string }> = [];

  for (const el of sections) {
    const id = el.id;
    if (!id || seen.has(id)) continue;
    seen.add(id);
    const text = (el.textContent || "").replace(/\s+/g, " ").trim();
    if (text) {
      snapshots.push({ id, text });
    }
  }

  return snapshots;
}

export function getLiveDomSectionSnapshotText(): string {
  const snapshots = readLiveDomSections();
  if (snapshots.length === 0) return "";
  return snapshots.map((s) => `[#${s.id}] ${s.text}`).join("\n");
}

export function isPortfolioDataSection(value: unknown): value is PortfolioDataSection {
  return typeof value === "string" && (PORTFOLIO_DATA_SECTIONS as readonly string[]).includes(value);
}

export function searchPortfolioContent(rawQuery: string) {
  const query = rawQuery.trim();
  const baseTokens = tokenize(query);
  const expandedTokens = expandTokens(baseTokens);
  const normalizedQuery = query.toLowerCase();

  const scoredDocs = PORTFOLIO_DOCUMENTS.map((doc) => {
    const haystack = `${doc.title}\n${doc.keywords.join(" ")}\n${doc.content}`.toLowerCase();
    let score = 0;

    if (normalizedQuery.length >= 3 && haystack.includes(normalizedQuery)) {
      score += 8;
    }

    for (const token of baseTokens) {
      if (doc.title.toLowerCase().includes(token)) score += 4;
      if (doc.keywords.some((k) => k.includes(token))) score += 3;
      if (haystack.includes(token)) score += 2;
    }

    for (const token of expandedTokens) {
      if (!baseTokens.includes(token) && haystack.includes(token)) {
        score += 1;
      }
    }

    return { doc, score };
  })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 12);

  const liveDomSnapshots = readLiveDomSections();
  const liveDomMatches =
    baseTokens.length > 0
      ? liveDomSnapshots
          .filter((snap) => {
            const lower = snap.text.toLowerCase();
            return baseTokens.some((token) => lower.includes(token));
          })
          .map((snap) => ({
            sectionId: snap.id,
            excerpt: snap.text.slice(0, 500),
          }))
      : [];

  const matched = scoredDocs.length > 0 || liveDomMatches.length > 0;

  return {
    matched,
    query,
    results: scoredDocs.map(({ doc, score }) => ({
      section: doc.section,
      title: doc.title,
      content: doc.content,
      score,
    })),
    liveDomSectionsScanned: liveDomSnapshots.map((s) => s.id),
    liveDomMatches: scoredDocs.length === 0 ? liveDomMatches : undefined,
    availableSections: PORTFOLIO_DATA_SECTIONS.filter((s) => s !== "all"),
    note: matched
      ? "Grounded from Mishal Muhammed TM's portfolio data source and live page sections."
      : "No matching information was found on this website for that query.",
  };
}

export function getPortfolioSection(section: PortfolioDataSection) {
  const liveDomSnapshots = readLiveDomSections();

  if (section === "all") {
    return {
      found: true,
      section: "all",
      content: PORTFOLIO_DOCUMENTS.map((doc) => `## ${doc.title}\n${doc.content}`).join("\n\n"),
      liveDomSectionsScanned: liveDomSnapshots.map((s) => s.id),
    };
  }

  const docs = PORTFOLIO_DOCUMENTS.filter((doc) => doc.section === section);
  if (docs.length === 0) {
    return {
      found: false,
      section,
      content: "",
      availableSections: PORTFOLIO_DATA_SECTIONS.filter((s) => s !== "all"),
    };
  }

  return {
    found: true,
    section,
    content: docs.map((doc) => `## ${doc.title}\n${doc.content}`).join("\n\n"),
    liveDomSectionsScanned: liveDomSnapshots.map((s) => s.id),
  };
}
