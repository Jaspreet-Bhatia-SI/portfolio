export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: "AI & ML" | "Full-Stack" | "CLI & Tools";
  status: "Completed" | "In Progress";
  featured?: boolean;
  accent: string;
  accentGlow: string;
  stack: string[];
  description: string;
  architecture: string[];
  highlights: string[];
  liveUrl?: string;
  repoUrl: string;
}

export const PROFILE = {
  name: "Jaspreet Bhatia",
  brand: "JBSI",
  role: "Full-Stack AI Developer & Cloud Engineer",
  education: "B.Tech CSE (AI/ML) @ SBBSU",
  location: "Punjab, India",
  email: "bhatiajaspreet161@gmail.com",
  github: "https://github.com/Jaspreet-Bhatia-SI",
  linkedin: "https://linkedin.com/in/jaspreet-bhatia-si",
  instagram: "https://instagram.com/jass_bhatia.si",
  bio: "I build autonomous AI agents, scalable full-stack web platforms, and high-utility developer tools. Focused on turning complex ML pipelines and cloud infrastructure into fast, reliable products.",
};

export const PROJECTS: Project[] = [
  {
    id: "curator-ai",
    title: "Curator AI Suite",
    tagline: "Autonomous AI learning roadmap curator & media ecosystem",
    category: "AI & ML",
    status: "Completed",
    featured: true,
    accent: "#10b981",
    accentGlow: "rgba(16, 185, 129, 0.35)",
    stack: ["FastAPI", "React", "Groq LLM", "Node.js", "FFmpeg"],
    description:
      "An agentic AI ecosystem under JBSI that dynamically generates structured educational roadmaps and curated media playlists from natural language queries, augmented by real-time web search (RAG) across Web and Terminal CLI.",
    architecture: [
      "FastAPI backend orchestrating Groq LLM inference and real-time RAG retrieval",
      "React web interface with interactive roadmap graphs and media streaming",
      "Companion Terminal CLI (curator-jbsi-cli) for fast developer workflows",
    ],
    highlights: [
      "Dual-platform suite: Web and Terminal CLI",
      "Anti-bot resilient media extraction pipeline with FFmpeg",
      "Real-time search-augmented roadmap synthesis",
    ],
    liveUrl: "https://curator-ai-jbsi.vercel.app",
    repoUrl: "https://github.com/Jaspreet-Bhatia-SI/CuratorAI",
  },
  {
    id: "foodzie",
    title: "Foodzie Platform",
    tagline: "Full-stack campus food delivery marketplace & rider portal",
    category: "Full-Stack",
    status: "In Progress",
    featured: true,
    accent: "#f97316",
    accentGlow: "rgba(249, 115, 22, 0.35)",
    stack: ["Next.js", "Express.js", "PostgreSQL", "Supabase", "NGINX", "JWT"],
    description:
      "A comprehensive multi-portal food ordering and delivery marketplace engineered for campus scale, featuring dedicated customer, vendor, and rider workflows backed by a hardened Linux/NGINX cloud deployment.",
    architecture: [
      "Next.js App Router frontend with real-time order tracking",
      "Express.js REST API + PostgreSQL & Supabase Auth/Storage",
      "Production Linux deployment with NGINX reverse proxy and SSL/TLS",
    ],
    highlights: [
      "Role-based access across Customer, Vendor, and Rider portals",
      "Independently deployed as a cloud infrastructure case study",
      "Optimized order processing & inventory APIs",
    ],
    liveUrl: "https://foodzie.store",
    repoUrl: "https://github.com/Jaspreet-Bhatia-SI/foodzie",
  },
  {
    id: "jbsi-compressor",
    title: "JBSI File Compressor",
    tagline: "Multi-codec compression & format converter (CLI + Web Studio)",
    category: "CLI & Tools",
    status: "Completed",
    accent: "#3b82f6",
    accentGlow: "rgba(59, 130, 246, 0.35)",
    stack: ["Python CLI", "FFmpeg", "WebAssembly", "ImageMagick", "HTML5/JS"],
    description:
      "A modular compression and format conversion suite supporting PDF, Images (AVIF/HEIC/GIF), Video, Audio, SVG, Office docs, Fonts, and Archives—available as an interactive size-slider Python CLI and a zero-upload browser studio.",
    architecture: [
      "Modular Python CLI with interactive target-size slider",
      "Zero-upload browser-local Web Studio for privacy-first compression",
      "Unified codec pipeline wrapping FFmpeg, Ghostscript, and Pillow",
    ],
    highlights: [
      "Supports 8+ media & document categories",
      "100% client-side processing in the Web Studio version",
      "Smart quality-vs-size targeting",
    ],
    repoUrl: "https://github.com/Jaspreet-Bhatia-SI/compressor",
  },
  {
    id: "chat-with-pdf",
    title: "Chat with PDF (RAG Agent)",
    tagline: "Sub-second semantic search, CLI & Streamlit QA + Skill",
    category: "AI & ML",
    status: "Completed",
    accent: "#a855f7",
    accentGlow: "rgba(168, 85, 247, 0.35)",
    stack: ["Python", "LangChain", "ChromaDB", "Hugging Face", "Streamlit", "Groq / Ollama"],
    description:
      "An intelligent Retrieval-Augmented Generation (RAG) agent—also packaged as a reusable Skill (chat-with-pdf-rag-agent)—that ingests multi-page PDFs via pypdf, builds local ChromaDB vector embeddings, and answers questions strictly from retrieved context.",
    architecture: [
      "rag_engine.py: pypdf extraction + overlapping chunking (800/120) & all-MiniLM-L6-v2 embeddings in ChromaDB",
      "Dual interfaces: interactive terminal CLI (main.py) & Streamlit Web UI (app.py)",
      "Grounded inference via Groq API or local Ollama (llama3.2), integrated as a reusable Skill",
    ],
    highlights: [
      "Available as CLI, Streamlit Web UI & reusable Skill",
      "Privacy-friendly local Hugging Face embeddings + ChromaDB",
      "Zero-hallucination context-grounded PDF answers",
    ],
    repoUrl: "https://github.com/Jaspreet-Bhatia-SI/chat-with-pdf-rag-agent",
  },
  {
    id: "jbsi-prints",
    title: "JBSI Prints",
    tagline: "Smart B&W/Color print estimator with UPI & WhatsApp orders",
    category: "CLI & Tools",
    status: "Completed",
    accent: "#f59e0b",
    accentGlow: "rgba(245, 158, 11, 0.35)",
    stack: ["HTML5/JS", "Tailwind CSS", "Python CLI", "UPI Deep Links", "WhatsApp API"],
    description:
      "A smart print-shop pricing estimator handling mixed B&W and Color page ranges, automatic free spiral binding above 50 pages, instant UPI checkout QR/links, and one-click WhatsApp order summaries.",
    architecture: [
      "Range-parser engine for mixed B&W / Color page specifications",
      "Dynamic UPI payment URI generator & WhatsApp order formatter",
      "Available as both a responsive Web App and Python CLI",
    ],
    highlights: [
      "Zero-friction UPI & WhatsApp order handoff",
      "Automatic tier discounts & binding rules",
      "Dual Web + CLI distribution",
    ],
    repoUrl: "https://github.com/Jaspreet-Bhatia-SI/jbsi-prints-web",
  },
  {
    id: "ml-algorithm-universe",
    title: "ML Algorithm Universe",
    tagline: "Interactive visual explorer for core machine learning algorithms",
    category: "AI & ML",
    status: "Completed",
    accent: "#ec4899",
    accentGlow: "rgba(236, 72, 153, 0.35)",
    stack: ["Python", "Scikit-learn", "PyTorch", "Interactive Web", "Data Viz"],
    description:
      "An educational and experimental showcase exploring supervised, unsupervised, and deep learning algorithms—complete with benchmark predictors for housing prices, audio features, and placement analytics.",
    architecture: [
      "Modular ML experiment notebooks & clean inference wrappers",
      "Interactive decision-boundary & metric visualizations",
      "End-to-end preprocessing, feature engineering & evaluation pipelines",
    ],
    highlights: [
      "Covers Regression, Classification, Clustering & Neural Nets",
      "Backed by 5+ real dataset predictor repositories",
      "Built for intuitive intuition-building",
    ],
    repoUrl: "https://github.com/Jaspreet-Bhatia-SI/ml-algorithm-universe",
  },
];

export const EXPERIENCE = [
  {
    role: "Web Developer & Website Maintainer (Part-Time)",
    company: "Sant Baba Bhag Singh University (SBBSU)",
    period: "Present (Part-Time)",
    summary:
      "Develop, update, and maintain live university web portals—building PHP/MySQL PhD entrance registration, roll-number generation, and admit-card systems, managing production databases, and shipping responsive UI updates.",
    tags: ["PHP", "MySQL", "phpMyAdmin", "HTML", "CSS", "JS", "Plesk Web Hosting"],
  },
  {
    role: "AI & Machine Learning Trainee",
    company: "O7 Services IT Company",
    period: "Dec 2025 – May 2026",
    summary:
      "Completed intensive hands-on training in Python, Data Science, Machine Learning, and Generative AI—architecting autonomous models, RAG pipelines, and agentic frameworks.",
    tags: ["Python", "Data Science", "Machine Learning", "Generative AI", "RAG"],
  },
  {
    role: "Cloud Computing Trainee",
    company: "O7 Services IT Company",
    period: "2026",
    summary:
      "Mastered end-to-end Linux cloud deployments using NGINX, Apache2, SSL/TLS certificates, and firewall hardening—deploying the Foodzie platform as a production case study.",
    tags: ["Linux", "NGINX", "Apache2", "SSL/TLS", "AWS / Cloud"],
  },
];

export const SKILL_GROUPS = [
  {
    title: "AI & Machine Learning",
    items: ["PyTorch", "TensorFlow", "Scikit-learn", "LangChain", "Hugging Face", "RAG Pipelines", "OpenCV", "MLflow"],
  },
  {
    title: "Full-Stack & CLI",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "Express.js", "FastAPI", "Python CLI"],
  },
  {
    title: "Cloud, DevOps & Data",
    items: ["AWS", "Azure", "Docker", "Kubernetes", "NGINX", "Linux", "PostgreSQL", "Supabase", "Vercel"],
  },
  {
    title: "Languages",
    items: ["Python", "TypeScript / JS", "C++", "C", "Java", "Bash", "SQL"],
  },
];

export const AGENT_SKILLS = [
  {
    name: "Chat with PDF RAG Agent Skill (chat-with-pdf-rag-agent)",
    summary:
      "Ingests multi-page PDFs via pypdf, builds ChromaDB vector embeddings with Hugging Face all-MiniLM-L6-v2, and answers grounded questions via Groq or local Ollama.",
  },
  {
    name: "Curator JBSI CLI (curator-jbsi-cli)",
    summary:
      "Terminal-first AI roadmap & media pipeline with Groq LLM reasoning and FFmpeg integration.",
  },
  {
    name: "Multi-Agent Orchestration & Automation",
    summary:
      "Custom MCP/CLI workflows, NGINX + SSL/TLS cloud hardening, and automated CI/CD deployments.",
  },
];

export const CERTIFICATES = [
  "Certificate in AI, Machine Learning & Generative AI — O7 Services IT Company (Dec 2025 – May 2026)",
  "Certificate in Cloud Computing & Linux Server Deployment — O7 Services IT Company (2026)",
  "Full-Stack AI & RAG Systems Portfolio — Verified Open-Source Repositories",
];
