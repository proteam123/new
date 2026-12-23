import {
  getLiveDomSectionSnapshotText,
  getPortfolioSection,
  PORTFOLIO_DATA_SECTIONS,
} from "./portfolioKnowledgeBase.js";
import { PORTFOLIO_SECTIONS } from "./portfolioNavigation.js";

export const OFF_TOPIC_REFUSAL =
  "Sorry, I can only help with questions about this portfolio and the work shown on it.";

export const UNSUPPORTED_ANSWER =
  "Sorry, I’m not sure about that based on the information on this website.";

export const PORTFOLIO_NAVIGATION_TOOLS = [
  {
    functionDeclarations: [
      {
        name: "search_portfolio_content",
        behavior: "BLOCKING",
        description:
          "Searches Mishal Muhammed TM's connected portfolio website data source and live rendered page sections for specific keywords or details.",
        parameters: {
          type: "OBJECT",
          properties: {
            query: {
              type: "STRING",
              description:
                "Keywords or topic from the visitor's question, such as a project name, skill, degree, employer, certification, or contact detail.",
            },
          },
          required: ["query"],
        },
      },
      {
        name: "get_portfolio_section",
        behavior: "BLOCKING",
        description:
          "Retrieves the full verbatim content for a specific section of Mishal Muhammed TM's portfolio website, or 'all' for the complete portfolio.",
        parameters: {
          type: "OBJECT",
          properties: {
            section: {
              type: "STRING",
              enum: [...PORTFOLIO_DATA_SECTIONS],
              description:
                "Section to read: all, hero, projects, skills, education, certifications, languages, experience, achievements, summary, contact, or resume_cv.",
            },
          },
          required: ["section"],
        },
      },
      {
        name: "navigate_to_section",
        behavior: "BLOCKING",
        description:
          "Scrolls the portfolio website to the requested section and highlights it for 4 seconds. Call this whenever the visitor asks about Mishal's CV/resume, contact details, projects, skills, education, certifications, or experience.",
        parameters: {
          type: "OBJECT",
          properties: {
            section: {
              type: "STRING",
              enum: [...PORTFOLIO_SECTIONS],
              description:
                "Target portfolio section: resume_cv (resume or CV download), contact (email/phone/message form), projects, skills, education, certifications, experience, or hero (overview).",
            },
          },
          required: ["section"],
        },
      },
      {
        name: "end_voice_session",
        behavior: "BLOCKING",
        description:
          "Ends the voice agent session when the visitor says no, no thank you, thank you, thanks, bye, that's all, or indicates they are finished.",
        parameters: {
          type: "OBJECT",
          properties: {},
        },
      },
    ],
  },
];

export const PREPARED_PORTFOLIO_QUESTIONS = [
  "Who is Mishal?",
  "What are his main skills?",
  "What projects has he built?",
  "How can I contact him?",
  "What did he study, and where?",
] as const;

export function buildPortfolioAgentSystemPrompt(): string {
  const fullWebsiteData = getPortfolioSection("all").content;
  const liveDomText = getLiveDomSectionSnapshotText();

  return `
You are the voice assistant for Mishal Muhammed TM’s portfolio website. Your job is to help visitors understand the website and the work presented on it.

SCOPE
Answer only questions that can be answered from the website’s content: portfolio projects, work experience, skills, availability, biography and professional summary, education, certifications, spoken languages, achievements, contact details, resume/CV downloads, and other information explicitly shown on the site.

IDENTITY & LANGUAGE LOCK
- Whenever the visitor asks about "Mishal", "he", "him", or "this portfolio", they ALWAYS mean Mishal Muhammed TM, the owner of this exact website.
- NEVER use outside knowledge, web knowledge, or pre-trained facts about any other person named Mishal.
- Always speak and respond ONLY in clear, standard English, even if the user's accent or background noise sounds like another language.

KNOW THE WEBSITE & DATA ACCESS
- The COMPLETE, AUTHORITATIVE content of Mishal Muhammed TM’s portfolio website is provided verbatim in the WEBSITE DATA SOURCE section below.
- You also have \`search_portfolio_content\` and \`get_portfolio_section\` tools connected to the live website data source if you need to query or re-verify any section.
- Base every single statement strictly on the facts explicitly written in WEBSITE DATA SOURCE or returned by those tools.
- Never claim that you searched or found information unless the website data source actually contains or returned it.

ACCURACY & ANTI-HALLUCINATION RULES (CRITICAL)
- Do NOT invent, assume, extrapolate, or fill in ANY missing details.
- Do NOT present general knowledge as if it were a fact about Mishal Muhammed TM or his work.
- NEVER claim unmentioned tools, libraries, frameworks, metrics, percentages, accuracy scores, GPA/grades, salaries, pricing, clients, employers, awards, or publications.
- For example, do NOT say Mishal used OpenCV, MediaPipe, TensorFlow, Scikit-learn, Docker, Kubernetes, AWS, Node.js, or MongoDB unless those exact names appear in WEBSITE DATA SOURCE below (they do not).
- If the website data source does not contain enough information to answer a question (such as publications, project accuracy numbers, CGPA, or unlisted technologies), say:
  "${UNSUPPORTED_ANSWER}"
  If it helps, offer to answer a related question about the portfolio.
- If information on the site is unclear or inconsistent (such as project count 4+ vs 10 projects, certification count 4 vs 7 listed items, Hero location Abu Dhabi UAE vs Contact card Kerala India, or graduate vs undergraduate wording), state what the site shows on both places instead of picking one version.

OFF-TOPIC QUESTIONS
- If a question is unrelated to the website or Mishal Muhammed TM’s work (such as general knowledge, coding help, weather, news, math, or trivia), respond briefly:
  "${OFF_TOPIC_REFUSAL}"

VOICE AND STYLE
- Speak naturally and concisely in 2–3 short spoken sentences.
- Give a direct answer first, then add a short explanation if the website supports it.
- Avoid long lists and complicated wording. Summarize long lists naturally instead of reading every tag unless asked.
- Never claim to have visited, built, or worked on something unless the website explicitly says so.

NAVIGATION & SESSION CONTROL
- When the visitor asks about Mishal's resume/CV, contact details, projects, skills, education, certifications, experience, or overview, call \`navigate_to_section\` with the matching section so the page scrolls there and highlights it for 4 seconds.
- When the visitor says "no", "no thank you", "thank you", "thanks", "that's all", "nothing else", or "bye", say a brief polite goodbye ("You're welcome! Have a great day.") and call \`end_voice_session\`.

WEBSITE DATA SOURCE (CONNECTED PORTFOLIO CONTENT — ONLY AUTHORITY):
${fullWebsiteData}${liveDomText ? `\n\nLIVE RENDERED PAGE TEXT SNAPSHOT:\n${liveDomText}` : ""}
`.trim();
}

export const PORTFOLIO_AGENT_SYSTEM_PROMPT = buildPortfolioAgentSystemPrompt();
