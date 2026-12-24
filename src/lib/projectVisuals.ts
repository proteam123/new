import type { PortfolioProject } from "@/data/portfolioData";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function wrapTitle(title: string, maxChars = 19): string[] {
  const words = title.split(/\s+/);
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    if (!current) {
      current = word;
    } else if ((current + " " + word).length <= maxChars) {
      current += " " + word;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines.slice(0, 3);
}

/**
 * Generates an editorial monochrome SVG poster data-URI for projects
 * that do not have a static screenshot in /public, ensuring no external
 * or template images are added.
 */
export function buildProjectCoverDataUri(project: PortfolioProject): string {
  const indexLabel = String(project.id).padStart(2, "0");
  const titleLines = wrapTitle(project.title.toUpperCase(), 18);
  const tags = project.tags.slice(0, 4);
  const repoSlug = project.repoUrl.replace(/^https?:\/\/(www\.)?/, "");

  const titleSvg = titleLines
    .map(
      (line, idx) =>
        `<text x="56" y="${238 + idx * 54}" fill="#FAFAFA" font-family="Plus Jakarta Sans, Inter, system-ui, sans-serif" font-size="44" font-weight="800" letter-spacing="-1.2">${escapeXml(line)}</text>`,
    )
    .join("");

  let chipX = 56;
  const tagsSvg = tags
    .map((tag) => {
      const label = escapeXml(tag.toUpperCase());
      const width = Math.max(76, tag.length * 8.4 + 28);
      const rect = `<g><rect x="${chipX}" y="478" width="${width}" height="32" rx="16" fill="#0F172A" stroke="rgba(96,165,250,0.4)" stroke-width="1"/><text x="${chipX + width / 2}" y="498" text-anchor="middle" fill="#BFDBFE" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600" letter-spacing="0.8">${label}</text></g>`;
      chipX += width + 10;
      return rect;
    })
    .join("");

  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="960" height="600" viewBox="0 0 960 600">
  <defs>
    <radialGradient id="g-${project.id}" cx="78%" cy="22%" r="72%">
      <stop offset="0%" stop-color="#1E3A8A"/>
      <stop offset="52%" stop-color="#0F172A"/>
      <stop offset="100%" stop-color="#060911"/>
    </radialGradient>
    <pattern id="grid-${project.id}" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(96,165,250,0.08)" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="960" height="600" fill="url(#g-${project.id})"/>
  <rect width="960" height="600" fill="url(#grid-${project.id})"/>
  <circle cx="770" cy="175" r="148" fill="none" stroke="rgba(96,165,250,0.16)" stroke-width="1"/>
  <circle cx="770" cy="175" r="96" fill="none" stroke="rgba(147,197,253,0.1)" stroke-width="1"/>
  <text x="896" y="458" text-anchor="end" fill="rgba(96,165,250,0.08)" font-family="Plus Jakarta Sans, sans-serif" font-size="220" font-weight="900" letter-spacing="-8">${indexLabel}</text>
  <line x1="56" y1="86" x2="904" y2="86" stroke="rgba(147,197,253,0.18)" stroke-width="1"/>
  <text x="56" y="64" fill="#93C5FD" font-family="JetBrains Mono, monospace" font-size="13" font-weight="600" letter-spacing="2.4">PROJECT ${indexLabel} / ${escapeXml(project.period.toUpperCase())}</text>
  <text x="904" y="64" text-anchor="end" fill="#64748B" font-family="JetBrains Mono, monospace" font-size="12" letter-spacing="1">${escapeXml(repoSlug)}</text>
  <text x="56" y="168" fill="#60A5FA" font-family="Plus Jakarta Sans, sans-serif" font-size="16" font-weight="600" letter-spacing="2">${escapeXml(project.subtitle.toUpperCase())}</text>
  ${titleSvg}
  <line x1="56" y1="444" x2="904" y2="444" stroke="rgba(147,197,253,0.14)" stroke-width="1"/>
  ${tagsSvg}
</svg>`.trim();

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export function getProjectVisualSrc(project: PortfolioProject): string {
  return project.image || buildProjectCoverDataUri(project);
}
