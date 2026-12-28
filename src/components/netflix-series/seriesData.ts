export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: "Jaspreet Bhatia",
  displayName: "Jaspreet Bhatia",
  firstName: "JASPREET",
  seriesTag: "THE SERIES",
  originalLabel: "A JBSI ORIGINAL",
  role: "Full-Stack AI Developer & Cloud Engineer",
  tagline: ["Full-Stack AI Developer", "AI / ML & RAG", "Cloud & Linux"],
  intro:
    "A B.Tech Computer Science & Engineering (AI & ML) student at SBBSU (Sem 1–5 SGPAs: 8.49, 8.75, 9.4, 8.81, 9.3) and Part-Time Web Developer & Maintainer building autonomous AI agents, RAG pipelines, and full-stack web & CLI platforms.",
  location: "Punjab, India",
  email: "bhatiajaspreet161@gmail.com",
  links: {
    linkedin: "https://linkedin.com/in/jaspreet-bhatia-si",
    github: "https://github.com/Jaspreet-Bhatia-SI",
  },
  resumePdf: "/Jaspreet_Bhatia_Resume.pdf",
  portrait: {
    src: "/profile-series-nobg.png",
    srcSet: "/profile-series-nobg.png 720w",
    alt: "Portrait of Jaspreet Bhatia",
  },
  interests: ["Autonomous AI Agents", "RAG Systems", "Cloud & Linux Architecture"],
};

export const education = [
  {
    school: "Sant Baba Bhag Singh University (SBBSU)",
    place: "Punjab, India",
    degree: "Bachelor of Technology — Computer Science & Engineering (AI & ML)",
    period: "Ongoing (Sem 1–5)",
    score: "SGPAs: 8.49, 8.75, 9.4, 8.81, 9.3",
  },
];

export const experience = [
  {
    company: "Sant Baba Bhag Singh University (SBBSU)",
    role: "Web Developer & Website Maintainer (Part-Time)",
    place: "Punjab, India",
    period: "Present (Part-Time)",
    points: [
      "Develop, update, and maintain live university web portals—building PHP/MySQL PhD entrance registration, roll-number generation, and admit-card systems.",
      "Manage production databases, phpMyAdmin, server deployments, and responsive UI updates on Plesk Web Hosting.",
      "Core stack: PHP, MySQL, phpMyAdmin, HTML, CSS, JS, Plesk Web Hosting.",
    ],
  },
  {
    company: "O7 Services IT Company",
    role: "AI & Machine Learning Trainee",
    place: "Punjab, India",
    period: "Dec 2025 – May 2026",
    points: [
      "Completed intensive hands-on training in Python, Data Science, Machine Learning, and Generative AI.",
      "Architected autonomous models, RAG pipelines, and agentic frameworks.",
    ],
  },
  {
    company: "O7 Services IT Company",
    role: "Cloud Computing Trainee",
    place: "Punjab, India",
    period: "2026",
    points: [
      "Mastered end-to-end Linux cloud deployments using NGINX, Apache2, SSL/TLS certificates, and firewall hardening.",
      "Deployed the Foodzie platform as a production cloud case study.",
    ],
  },
];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  github?: string;
  live?: string;
  palette: Palette;
  motif: "shield" | "flow" | "tenants";
};

export const projects: Project[] = [
  {
    id: "curator-ai",
    title: "Curator AI Suite",
    year: "2026",
    genre: "AI • Agents • Web & CLI",
    logline:
      "Autonomous AI learning roadmap curator & media ecosystem across Web and Terminal CLI.",
    stack: ["FastAPI", "React", "Groq LLM", "Node.js", "FFmpeg"],
    build: [
      "Built an agentic AI ecosystem under JBSI that dynamically generates structured educational roadmaps and curated media playlists from natural language queries.",
      "Augmented by real-time web search (RAG) via FastAPI, React web graphs, and a companion Terminal CLI (curator-jbsi-cli) with FFmpeg media extraction.",
    ],
    features: [
      "Dual-platform Web & Terminal CLI",
      "Real-time search-augmented roadmap synthesis",
      "Anti-bot resilient FFmpeg media pipeline",
      "Interactive React roadmap graphs",
    ],
    metrics: [
      { value: "Web + CLI", label: "dual-platform suite" },
      { value: "RAG", label: "real-time web search" },
      { value: "Groq", label: "fast LLM inference" },
      { value: "FFmpeg", label: "media pipeline" },
    ],
    github: "https://github.com/Jaspreet-Bhatia-SI/CuratorAI",
    live: "https://curator-ai-jbsi.vercel.app",
    palette: { from: "#2a0610", via: "#7a0f24", to: "#0b0710", accent: "#ff3d5a" },
    motif: "shield",
  },
  {
    id: "foodzie",
    title: "Foodzie Platform",
    year: "2026",
    genre: "Full-Stack • Cloud • Marketplace",
    logline:
      "Full-stack campus food delivery marketplace & rider portal deployed on Linux & NGINX.",
    stack: ["Next.js", "Express.js", "PostgreSQL", "Supabase", "NGINX"],
    build: [
      "Engineered a multi-portal food ordering and delivery marketplace for campus scale with Customer, Vendor, and Rider workflows.",
      "Backed by Express.js REST API, PostgreSQL, Supabase Auth/Storage, and hardened Linux + NGINX reverse proxy with SSL/TLS.",
    ],
    features: [
      "Customer, Vendor & Rider portals",
      "Real-time order tracking",
      "PostgreSQL & Supabase Auth/Storage",
      "Linux + NGINX + SSL/TLS deployment",
    ],
    metrics: [
      { value: "3 Portals", label: "customer, vendor, rider" },
      { value: "SSL/TLS", label: "hardened NGINX" },
      { value: "Live", label: "foodzie.store" },
    ],
    github: "https://github.com/Jaspreet-Bhatia-SI/foodzie",
    live: "https://foodzie.store",
    palette: { from: "#1a0d02", via: "#8a4a07", to: "#0a0806", accent: "#ffb547" },
    motif: "flow",
  },
  {
    id: "pdf-rag-agent",
    title: "Chat with PDF — RAG Agent",
    year: "2026",
    genre: "AI • ChromaDB • Skill",
    logline:
      "Sub-second semantic PDF search, CLI & Streamlit QA packaged as a reusable Skill.",
    stack: ["Python", "LangChain", "ChromaDB", "Hugging Face", "Groq / Ollama"],
    build: [
      "Built an intelligent Retrieval-Augmented Generation (RAG) agent—packaged as a reusable Skill (chat-with-pdf-rag-agent)—that ingests PDFs via pypdf and builds local ChromaDB vector embeddings with all-MiniLM-L6-v2.",
      "Supports both interactive terminal CLI (main.py) and Streamlit Web UI (app.py), powered by Groq API or local Ollama (llama3.2).",
    ],
    features: [
      "Sub-second semantic search over PDFs",
      "Overlapping chunking (800/120) with pypdf",
      "Cloud (Groq) or offline (Ollama) inference",
      "Packaged as reusable Agent Skill",
    ],
    metrics: [
      { value: "ChromaDB", label: "vector embeddings" },
      { value: "CLI + UI", label: "terminal & Streamlit" },
      { value: "Skill", label: "reusable agent module" },
    ],
    github: "https://github.com/Jaspreet-Bhatia-SI/chat-with-pdf-rag-agent",
    palette: { from: "#04121f", via: "#0f4c6e", to: "#05080d", accent: "#4cc9ff" },
    motif: "tenants",
  },
  {
    id: "file-compressor",
    title: "JBSI File Compressor",
    year: "2026",
    genre: "CLI • WebAssembly • Tooling",
    logline:
      "Multi-codec compression & format converter across 8+ media and document categories.",
    stack: ["Python CLI", "FFmpeg", "WebAssembly", "ImageMagick", "HTML5/JS"],
    build: [
      "Engineered a modular compression suite supporting PDF, Images (AVIF/HEIC/GIF), Video, Audio, SVG, Office docs, Fonts, and Archives.",
      "Available as an interactive target-size Python CLI and a 100% client-side, zero-upload browser Web Studio.",
    ],
    features: [
      "8+ media & document categories",
      "Zero-upload client-side Web Studio",
      "FFmpeg, Ghostscript & Pillow pipeline",
    ],
    metrics: [
      { value: "8+", label: "file categories" },
      { value: "0 Uploads", label: "client-side Web Studio" },
      { value: "CLI + Web", label: "dual distribution" },
    ],
    github: "https://github.com/Jaspreet-Bhatia-SI/compressor",
    palette: { from: "#051a14", via: "#0f5e45", to: "#050908", accent: "#46e3a8" },
    motif: "flow",
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    id: "sbbsu-sgpa",
    title: "9.40 Peak SGPA",
    org: "B.Tech CSE (AI & ML) • SBBSU",
    detail: "Consistent academic performance across Sem 1–5: 8.49, 8.75, 9.4, 8.81, 9.3.",
    laurel: "Academic Record",
  },
  {
    id: "sbbsu-portal",
    title: "Live University Portals",
    org: "Sant Baba Bhag Singh University",
    detail: "Part-Time Web Developer & Maintainer shipping PHP/MySQL PhD entrance & admit-card systems.",
    laurel: "Production Web",
  },
  {
    id: "curator-ai",
    title: "Curator AI Suite",
    org: "JBSI Original",
    detail: "Autonomous AI learning roadmap & media ecosystem deployed live on Vercel & CLI.",
    laurel: "Live AI Platform",
    link: "https://curator-ai-jbsi.vercel.app",
  },
  {
    id: "foodzie-cloud",
    title: "Foodzie.store",
    org: "Campus Marketplace",
    detail: "Multi-portal food ordering platform deployed on Linux & NGINX with SSL/TLS.",
    laurel: "Cloud Case Study",
    link: "https://foodzie.store",
  },
  {
    id: "pdf-rag-skill",
    title: "PDF RAG Agent + Skill",
    org: "Open Source & Agent Skill",
    detail: "ChromaDB & LangChain RAG agent packaged for terminal CLI, Streamlit, and AI Agents.",
    laurel: "AI Skill",
    link: "https://github.com/Jaspreet-Bhatia-SI/chat-with-pdf-rag-agent",
  },
];

export type Certification = { issuer: string; name: string; link: string };

export const certifications: Certification[] = [
  {
    issuer: "O7 Services",
    name: "AI, Machine Learning & Generative AI (Dec 2025 – May 2026)",
    link: "https://github.com/Jaspreet-Bhatia-SI",
  },
  {
    issuer: "O7 Services",
    name: "Cloud Computing & Linux Server Deployment (2026)",
    link: "https://github.com/Jaspreet-Bhatia-SI",
  },
  {
    issuer: "JBSI",
    name: "Full-Stack AI & RAG Systems Portfolio — Verified Repositories",
    link: "https://github.com/Jaspreet-Bhatia-SI",
  },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = {
  id: string;
  title: string;
  subtitle: string;
  skills: Skill[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "ai-ml",
    title: "AI & ML",
    subtitle: "Python, LangChain & RAG",
    skills: [
      { name: "Python", mono: "Py", note: "Primary" },
      { name: "LangChain", mono: "Lc" },
      { name: "ChromaDB", mono: "Cd" },
      { name: "PyTorch", mono: "Pt" },
      { name: "Hugging Face", mono: "Hf" },
      { name: "RAG Pipelines", mono: "Rg" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    subtitle: "Interfaces & the web platform",
    skills: [
      { name: "Next.js", mono: "Nx" },
      { name: "React", mono: "Re" },
      { name: "TypeScript", mono: "Ts" },
      { name: "Tailwind CSS", mono: "Tw" },
      { name: "HTML / CSS / JS", mono: "Js" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    subtitle: "APIs & university portals",
    skills: [
      { name: "FastAPI", mono: "Fa" },
      { name: "Express.js", mono: "Ex" },
      { name: "Node.js", mono: "No" },
      { name: "PHP", mono: "Ph" },
    ],
  },
  {
    id: "infra",
    title: "Cloud & DevOps",
    subtitle: "Linux, NGINX & Hosting",
    skills: [
      { name: "Linux", mono: "Lx" },
      { name: "NGINX", mono: "Nx" },
      { name: "Docker", mono: "Dk" },
      { name: "Plesk Hosting", mono: "Pl" },
      { name: "AWS / Azure", mono: "Aw" },
      { name: "Vercel", mono: "Vc" },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    subtitle: "SQL & Vector Stores",
    skills: [
      { name: "PostgreSQL", mono: "Pg" },
      { name: "MySQL", mono: "My" },
      { name: "phpMyAdmin", mono: "Pm" },
      { name: "Supabase", mono: "Sb" },
    ],
  },
  {
    id: "languages",
    title: "Languages & CLI",
    subtitle: "Systems & Tooling",
    skills: [
      { name: "C++", mono: "C+" },
      { name: "C", mono: "C" },
      { name: "Java", mono: "Jv" },
      { name: "Bash", mono: "Sh" },
      { name: "FFmpeg", mono: "Ff" },
    ],
  },
];

export const skillEvidence: Record<string, string[]> = {
  Python: ["Chat with PDF RAG Agent", "JBSI File Compressor", "O7 Services AI & ML"],
  LangChain: ["Chat with PDF RAG Agent"],
  ChromaDB: ["Chat with PDF RAG Agent"],
  "Hugging Face": ["Chat with PDF RAG Agent"],
  "RAG Pipelines": ["Curator AI Suite", "Chat with PDF RAG Agent"],
  "Next.js": ["Foodzie Platform", "JBSI Portfolio"],
  React: ["Curator AI Suite"],
  TypeScript: ["JBSI Portfolio"],
  "Tailwind CSS": ["JBSI Prints", "JBSI Portfolio"],
  "HTML / CSS / JS": ["SBBSU Live Portals", "JBSI File Compressor"],
  FastAPI: ["Curator AI Suite"],
  "Express.js": ["Foodzie Platform"],
  "Node.js": ["Curator AI Suite"],
  PHP: ["SBBSU Live Portals (Part-Time)"],
  Linux: ["Foodzie Platform", "O7 Services Cloud (2026)"],
  NGINX: ["Foodzie Platform", "O7 Services Cloud (2026)"],
  "Plesk Hosting": ["SBBSU Live Portals"],
  PostgreSQL: ["Foodzie Platform"],
  MySQL: ["SBBSU Live Portals"],
  phpMyAdmin: ["SBBSU Live Portals"],
  Supabase: ["Foodzie Platform"],
  FFmpeg: ["Curator AI Suite", "JBSI File Compressor"],
};

const crimson: Palette = { from: "#2a0610", via: "#7a0f24", to: "#0b0710", accent: "#ff3d5a" };
const amber: Palette = { from: "#1a0d02", via: "#8a4a07", to: "#0a0806", accent: "#ffb547" };
const ocean: Palette = { from: "#04121f", via: "#0f4c6e", to: "#05080d", accent: "#4cc9ff" };
const violet: Palette = { from: "#150626", via: "#4c1d95", to: "#07060d", accent: "#a855f7" };
const jade: Palette = { from: "#051a14", via: "#0f5e45", to: "#050908", accent: "#46e3a8" };

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

export const seasons: Season[] = [
  {
    number: 1,
    title: "Origin — B.Tech CSE (AI & ML)",
    period: "SBBSU • Sem 1–5",
    synopsis: "Building strong CS & AI foundations at Sant Baba Bhag Singh University.",
    episodes: [
      {
        code: "S01 E01",
        title: "The Pilot",
        description:
          "Enrolled in B.Tech CSE (AI & ML) at SBBSU, achieving SGPAs of 8.49, 8.75, 9.4, 8.81, and 9.3 across Semesters 1–5.",
        tags: ["SBBSU", "AI & ML", "9.4 Peak SGPA"],
        runtime: "Sem 1–5",
        palette: violet,
      },
    ],
  },
  {
    number: 2,
    title: "Production Web — SBBSU",
    period: "Present (Part-Time)",
    synopsis: "Maintaining live university infrastructure and shipping PHP/MySQL portals.",
    episodes: [
      {
        code: "S02 E01",
        title: "The Live Portal",
        description:
          "Part-Time Web Developer & Website Maintainer at SBBSU—building PhD entrance registration, roll-number generation, and admit-card systems.",
        tags: ["PHP", "MySQL", "phpMyAdmin", "Plesk"],
        runtime: "Part-Time",
        palette: amber,
      },
    ],
  },
  {
    number: 3,
    title: "The Training Arc",
    period: "Dec 2025 – 2026",
    synopsis: "Intensive AI/ML and Cloud Computing industrial training at O7 Services.",
    episodes: [
      {
        code: "S03 E01",
        title: "AI & Generative AI",
        description:
          "AI & ML Trainee at O7 Services IT Company (Dec 2025 – May 2026)—Python, Data Science, ML, and Generative AI pipelines.",
        tags: ["Python", "ML", "GenAI", "RAG"],
        runtime: "Dec 2025 – May 2026",
        palette: crimson,
      },
      {
        code: "S03 E02",
        title: "Cloud & Linux Hardening",
        description:
          "Cloud Computing Trainee at O7 Services (2026)—NGINX, Apache2, SSL/TLS, and deploying Foodzie.store.",
        tags: ["Linux", "NGINX", "SSL/TLS"],
        runtime: "2026",
        palette: ocean,
      },
    ],
  },
  {
    number: 4,
    title: "The Originals",
    period: "2026",
    synopsis: "Shipping autonomous AI agents, marketplaces, and developer CLI tools.",
    episodes: [
      {
        code: "S04 E01",
        title: "Curator AI & PDF RAG",
        description:
          "Launched Curator AI Suite (Web + CLI) and Chat with PDF RAG Agent + Skill.",
        tags: ["FastAPI", "Groq", "ChromaDB"],
        runtime: "Live",
        palette: jade,
      },
      {
        code: "S04 E02",
        title: "Foodzie & JBSI Tools",
        description:
          "Built Foodzie.store, JBSI File Compressor, JBSI Prints, and ML Algorithm Universe.",
        tags: ["Next.js", "PostgreSQL", "Python CLI"],
        runtime: "Shipped",
        palette: crimson,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: "AI Original", title: "Curator AI", detail: "Web & CLI • Groq LLM + RAG", palette: crimson },
  { label: "Live Marketplace", title: "Foodzie.store", detail: "Next.js + Linux/NGINX", palette: amber },
  { label: "Agent Skill", title: "PDF RAG Agent", detail: "ChromaDB + LangChain", palette: ocean },
  { label: "Academic High", title: "9.40 SGPA", detail: "Sem 1–5: 8.49, 8.75, 9.4, 8.81, 9.3", palette: jade },
  { label: "Live Experience", title: "SBBSU Web Dev", detail: "Part-Time • PHP, MySQL, Plesk", palette: violet },
  { label: "AI Training", title: "O7 Services", detail: "AI & ML • Dec 2025 – May 2026", palette: crimson },
  { label: "Cloud Training", title: "O7 Services", detail: "Cloud Computing • 2026", palette: ocean },
  { label: "Utility Suite", title: "Compressor", detail: "8+ Codecs • CLI & WebAssembly", palette: amber },
];

export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: "Education",
    title: "B.Tech · AI & ML",
    lines: ["Sant Baba Bhag Singh University (SBBSU)", "Sem 1–5 SGPAs: 8.49, 8.75, 9.4, 8.81, 9.3"],
    chips: ["9.4 Peak SGPA", "8.95 Avg CGPA"],
  },
  {
    kicker: "Experience",
    title: "Production Web",
    lines: ["Web Developer & Maintainer (Part-Time) @ SBBSU", "PHP, MySQL, phpMyAdmin, HTML, CSS, JS, Plesk"],
    chips: ["Live University Portals"],
  },
  {
    kicker: "Training",
    title: "O7 Services Arc",
    lines: ["AI & ML Trainee (Dec 2025 – May 2026)", "Cloud Computing Trainee (2026)"],
  },
  {
    kicker: "Originals",
    title: "Shipped Systems",
    lines: ["Curator AI Suite — Web & Terminal CLI", "Foodzie.store — Campus Marketplace", "Chat with PDF — RAG Agent + Skill"],
  },
  {
    kicker: "Current Mission",
    title: "Now Building",
    lines: ["Autonomous AI Agents • RAG Systems • Full-Stack Cloud Platforms"],
  },
];

export type ProfileId = "jaspreet" | "recruiter" | "developer" | "creative";
export type SectionId = "about" | "journey" | "originals" | "picks" | "skills" | "moments" | "story";

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: "jaspreet",
    name: "Jaspreet",
    blurb: "The full series, in order",
    color: "#e5132b",
    order: ["about", "journey", "originals", "picks", "skills", "moments", "story"],
  },
  {
    id: "recruiter",
    name: "Recruiter",
    blurb: "Resume, achievements & skills first",
    color: "#4cc9ff",
    order: ["story", "moments", "skills", "originals", "about", "journey", "picks"],
  },
  {
    id: "developer",
    name: "Developer",
    blurb: "Projects, stack & GitHub first",
    color: "#46e3a8",
    order: ["originals", "skills", "journey", "moments", "about", "picks", "story"],
  },
  {
    id: "creative",
    name: "Creative",
    blurb: "The story arc & highlights first",
    color: "#ffb547",
    order: ["journey", "picks", "originals", "moments", "about", "skills", "story"],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: "About", card: "About Me", meta: "The Pilot • Education & training", palette: violet },
  journey: { nav: "Journey", card: "My Journey", meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: "Originals", card: "My Projects", meta: `${projects.length} Originals • 2026`, palette: crimson },
  picks: { nav: "Top Picks", card: "Top Picks", meta: "Highlights from the portfolio", palette: jade },
  skills: { nav: "Skills", card: "My Skills", meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: "Moments", card: "Achievements", meta: `${achievements.length} Moments • ${certifications.length} Certs`, palette: crimson },
  story: { nav: "Resume", card: "The Full Story", meta: "Resume • View & download", palette: violet },
};
