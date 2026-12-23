export type PortfolioProject = {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  image?: string;
  tags: string[];
  demoUrl?: string;
  audioUrl?: string;
  repoUrl: string;
  period: string;
};

export type SkillIconName =
  | "Code"
  | "Globe"
  | "Brain"
  | "Wrench"
  | "Database"
  | "Layers"
  | "Lightbulb"
  | "MessageSquare";

export type SkillCategory = {
  category: string;
  iconName: SkillIconName;
  skills: string[];
};

export type ExperienceItem = {
  role: string;
  organization: string;
  period: string;
  summary?: string;
  highlights: string[];
  tags: string[];
};

export type KeyAchievement = {
  value: string;
  title: string;
  subtitle: string;
};

export const PORTFOLIO_OWNER = {
  name: "Mishal Muhammed TM",
  statusBadge: "Working as an AI Engineer & Full-Stack Developer · Abu Dhabi, UAE",
  heroTitle:
    "AI & Data Science Engineer building computer vision, RAG, and production web systems.",
  heroBio:
    "Artificial Intelligence and Data Science graduate focused on structured, user-centered AI applications—spanning multimodal retrieval, explainable NLP, and real-time computer vision.",
  professionalSummary:
    "Artificial Intelligence and Data Science undergraduate with practical exposure to AI-driven academic and fitness applications. Experienced in applying computer vision, machine learning concepts, and web technologies to solve real-world problems. Interested in developing structured, user-focused AI systems with strong academic foundations. Available for full-time roles, freelance projects, and collaborations. Open to relocation.",
  availability:
    "Available for full-time roles, freelance projects, and collaborations. Open to relocation.",
} as const;

export const HERO_TECH_STACK = [
  "Python",
  "TypeScript",
  "React",
  "FastAPI",
  "Computer Vision",
  "RAG & LLMs",
] as const;

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 1,
    title: "AI Daily (NEWS-AGENT)",
    subtitle: "Self-Running AI News Agent",
    description:
      "An autonomous AI news agent that reads 7 AI news feeds in parallel every morning (OpenAI, Google DeepMind, Google AI, Hugging Face, TechCrunch, MIT Tech Review, The Verge), summarizes each story as What / How / Why, and publishes a searchable web page via GitHub Actions and GitHub Pages.",
    tags: ["Python", "AI Agents", "GitHub Actions", "GitHub Pages", "Automation"],
    repoUrl: "https://github.com/proteam123/NEWS-AGENT",
    period: "Nov 2026",
  },
  {
    id: 2,
    title: "Local OCR",
    subtitle: "Offline Image-to-Markdown Converter",
    description:
      "A local optical character recognition tool powered by Python and Docling that converts images containing text into clean, structured Markdown documents with local GPU support and zero cloud dependency.",
    tags: ["Python", "Docling", "OCR", "Document AI", "Local AI"],
    repoUrl: "https://github.com/proteam123/LOCAL-OCR",
    period: "Nov 2026",
  },
  {
    id: 3,
    title: "Multimodal Document Assistant",
    subtitle: "Multimodal RAG Application",
    description:
      "A Multimodal Retrieval-Augmented Generation system that lets users query PDF documents in natural language. Extracts text, tables, and images, processes visual content with vision LLMs, and delivers interactive Q&A through a Streamlit interface.",
    tags: ["Python", "Multimodal RAG", "Vision LLM", "Streamlit", "PDF Processing"],
    repoUrl: "https://github.com/proteam123/MULTI-MODEL-RAG",
    period: "Nov 2026",
  },
  {
    id: 4,
    title: "GraphRAG with Neo4j",
    subtitle: "Knowledge-Graph Retrieval System",
    description:
      "A Graph-based Retrieval-Augmented Generation application combining LLMs and Neo4j. Extracts entities and relationships from text into a knowledge graph and uses graph traversal to answer complex natural-language queries.",
    tags: ["Python", "GraphRAG", "Neo4j", "Knowledge Graph", "LLM"],
    repoUrl: "https://github.com/proteam123/GRAPH-RAG",
    period: "Nov 2026",
  },
  {
    id: 5,
    title: "Text-to-SQL Agent",
    subtitle: "Natural Language Database Query Agent",
    description:
      "A Natural Language to SQL agent enabling users to query databases in plain English. Includes schema indexing, SQL safety guardrails, query caching, token tracking, an evaluation harness, and a web/API interface.",
    tags: ["Python", "Text-to-SQL", "AI Agent", "SQL Guard", "LLM"],
    repoUrl: "https://github.com/proteam123/TEXT-TO-SQL",
    period: "Nov 2026",
  },
  {
    id: 6,
    title: "Personal Expense Tracker",
    subtitle: "Streamlit Analytics & Expense Manager",
    description:
      "A personal finance and expense tracking application featuring a modular Python backend, CSV storage, category grouping, automated report generation, expense chart visualizations, and a Streamlit web frontend.",
    tags: ["Python", "Streamlit", "Data Visualization", "CSV", "Testing"],
    repoUrl: "https://github.com/proteam123/expense-tracker",
    period: "Sep 2026",
  },
  {
    id: 7,
    title: "Mentora-AI",
    subtitle: "AI Mentor and Tutor System",
    description:
      "An AI-powered academic mentor platform designed to support students, teachers, and parents in the learning process. Features automated attendance tracking, performance monitoring, and NLP-based personalized learning guidance to enhance educational effectiveness and accessibility.",
    image: "/mentora-ai.png",
    tags: ["Python", "NLP", "FastAPI", "React", "AI"],
    demoUrl: "/mentora demo.mp4",
    audioUrl: "/mentora audio.mp4",
    repoUrl: "https://github.com/proteam123/mentor",
    period: "Nov 2025 – May 2026",
  },
  {
    id: 8,
    title: "AI Pose Estimation and Curl Tracker",
    subtitle: "Fitness Monitoring Application",
    description:
      "An AI-based fitness monitoring application focused on real-time posture and exercise tracking. Uses pose estimation and computer vision techniques to analyze body movements, count exercise repetitions accurately, and provide visual feedback to support proper exercise form.",
    image: "/ai pose estimation.png",
    tags: ["Computer Vision", "Python", "Pose Estimation", "Real-time Processing"],
    demoUrl: "/ai pose.mp4",
    repoUrl: "https://github.com/proteam123/ai-pose-",
    period: "Jan 2025 - Mar 2025",
  },
  {
    id: 9,
    title: "Explainable Clickbait Detection System",
    subtitle: "AI-Powered Fake News Analysis Platform",
    description:
      "An explainable AI application that detects clickbait headlines using NLP and Transformer models while providing word-level explanations through LIME. Features a FastAPI backend, interactive web dashboard with Chart.js visualizations, and a Chrome extension for real-time clickbait detection across websites.",
    image: "/clickbait-detection.png",
    tags: ["Python", "DistilBERT", "FastAPI", "PyTorch", "LIME", "Chart.js", "Chrome Extension"],
    demoUrl: "/click bait detection.mp4",
    repoUrl: "https://github.com/proteam123",
    period: "Jan 2026 – May 2026",
  },
  {
    id: 10,
    title: "RAG-Based Document Q&A Application",
    subtitle: "AI-Powered RAG System",
    description:
      "Built a full-stack Retrieval-Augmented Generation system that lets users upload PDF, DOCX, and TXT documents and ask natural-language questions against them. The system retrieves the most relevant content using vector similarity search and generates accurate, context-grounded answers with source citations via Google Gemini 2.5 Flash.",
    image: "/rag image.png",
    tags: [
      "Python",
      "FastAPI",
      "React",
      "TypeScript",
      "Gemini AI",
      "ChromaDB",
      "Sentence Transformers",
      "RAG",
      "PyMuPDF",
      "Tailwind CSS",
    ],
    demoUrl: "/rag image.png",
    repoUrl: "https://github.com/proteam123/rag-app",
    period: "Jun 2026 - Jul 2026",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Programming Languages",
    iconName: "Code",
    skills: ["Python", "Java", "JavaScript", "SQL", "HTML", "CSS"],
  },
  {
    category: "Web Development",
    iconName: "Globe",
    skills: ["Frontend Development", "Backend Development", "REST APIs", "FastAPI", "Responsive Web Design"],
  },
  {
    category: "AI & Machine Learning",
    iconName: "Brain",
    skills: [
      "Machine Learning",
      "Deep Learning",
      "Computer Vision",
      "Natural Language Processing",
      "Explainable AI (XAI)",
    ],
  },
  {
    category: "Tools & Technologies",
    iconName: "Wrench",
    skills: ["Git", "GitHub", "Chrome Extensions", "Chart.js", "VS Code", "Linux"],
  },
  {
    category: "Database & Data",
    iconName: "Database",
    skills: ["MySQL", "Database Design", "Data Processing", "Data Analysis"],
  },
  {
    category: "Software Development",
    iconName: "Layers",
    skills: ["Object-Oriented Programming", "API Integration", "System Design", "Testing & Debugging"],
  },
  {
    category: "Professional Skills",
    iconName: "Lightbulb",
    skills: [
      "Problem Solving",
      "Analytical Thinking",
      "Team Collaboration",
      "Leadership",
      "Time Management",
      "Adaptability",
    ],
  },
  {
    category: "Communication",
    iconName: "MessageSquare",
    skills: ["Technical Documentation", "Presentation Skills", "Public Speaking", "Active Listening"],
  },
];

export const EDUCATION_INFO = {
  degree: "B.Tech in Artificial Intelligence and Data Science",
  institution: "MES College of Engineering, Malappuram, Kerala",
  period: "October 2022 – May 2026",
} as const;

export const CERTIFICATIONS_LIST = [
  "1 Million Prompters – Dubai Future Foundation (2026)",
  "Deloitte Data Analytics Job Simulation – Forage",
  "DATACOM Partnering with AI in the Workplace Job Simulation – Forage",
  "Accessing Hadoop Data Using Hive – IBM Cognitive Class",
  "R Programming for Beginners – Simplilearn SkillUp (2024)",
  "Cyber Security and Ethical Hacking Internship - TECHMAGHI",
  "AI/ML Internship – OutriX",
] as const;

export const SPOKEN_LANGUAGES = [
  { lang: "English", level: "Advanced" },
  { lang: "Malayalam", level: "Advanced" },
  { lang: "Hindi", level: "Beginner" },
] as const;

export const PROFESSIONAL_EXPERIENCES: ExperienceItem[] = [
  {
    role: "Research and Development",
    organization: "Guido Freelance Project Centre, Kerala",
    period: "December 2025 – October 2026",
    summary:
      "Worked on identifying, documenting, and resolving software bugs to improve system stability and user experience. Researched and proposed development tools, frameworks, and automation solutions to streamline workflows.",
    highlights: [
      "Designed and developed backend services using modern programming practices and database management techniques",
      "Built and integrated RESTful APIs to enable seamless communication between frontend and backend systems",
      "Performed system testing, debugging, and performance optimization to ensure reliable application functionality",
      "Collaborated with cross-functional teams to deliver scalable, efficient, and maintainable software solutions",
    ],
    tags: ["Python", "FastAPI", "Backend", "REST APIs", "Database", "Testing"],
  },
  {
    role: "AI & ML Internship",
    organization: "Ediglobe, Bangalore",
    period: "July 2026 – October 2026",
    highlights: [
      "Engineered data preprocessing and feature engineering pipelines using Python, NumPy, and Pandas",
      "Performed EDA, statistical analysis, and data visualization to extract meaningful insights",
      "Built and evaluated Machine Learning models using regression, decision trees, and random forests",
      "Implemented NLP preprocessing and evaluated models using standard classification metrics",
    ],
    tags: ["Python", "NumPy", "Pandas", "Machine Learning", "NLP", "EDA", "Data Visualization"],
  },
];

export const KEY_ACHIEVEMENTS: KeyAchievement[] = [
  {
    value: "4+",
    title: "AI Projects Shipped",
    subtitle: "Production-ready applications in AI and ML",
  },
  {
    value: "4",
    title: "Certifications",
    subtitle: "Specialized training in AI, ML, and Security",
  },
  {
    value: "8+",
    title: "Tech Stack",
    subtitle: "Programming languages and frameworks",
  },
];

export const CONTACT_INFO = {
  email: "mishalmuhammed77104.8@gmail.com",
  phone: "+91 90722 75932",
  phoneHref: "tel:+919072275932",
  location: "Kerala, India",
  githubUrl: "https://github.com/proteam123",
  linkedinUrl: "https://linkedin.com/in/mishal-muhammed-a50797353",
  resumePath: "/Mishal_Muhammed_Resume.docx",
  resumeFileName: "Mishal_Muhammed_Resume.docx",
  cvPath: "/Mishal_UAE_CV.docx",
  cvFileName: "Mishal_UAE_CV.docx",
  availabilityBadge:
    "Open to opportunities – Available for full-time roles, freelance projects, and collaborations. Relocation: Yes",
} as const;

export const SITE_INCONSISTENCIES = [
  "Project count: Key Achievements shows '4+ AI Projects Shipped', while the Featured Projects section lists 10 projects.",
  "Certification count: Key Achievements shows '4 Certifications', while Certifications & Courses lists 7 items (including courses, job simulations, and internships).",
  "Location wording: The Hero status badge states 'Working as an AI Engineer & Full-Stack Developer · Abu Dhabi, UAE', while the Contact Information card lists Location as 'Kerala, India'.",
  "Academic status wording: The Hero bio describes Mishal as an 'Artificial Intelligence and Data Science graduate', while the Professional Summary describes him as an 'Artificial Intelligence and Data Science undergraduate' and Education lists October 2022 – May 2026.",
] as const;
