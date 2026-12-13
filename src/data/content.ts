/* ==========================================================================
   All portfolio content lives here. Edit text, links and media in one place.
   In bullet strings, wrap words in **double asterisks** to highlight them.
   ========================================================================== */

export const profile = {
  name: 'Fahim Shahryer',
  firstName: 'Fahim',
  lastName: 'Shahryer',
  role: 'AI/ML Engineer · MLOps',
  tagline: 'Building production LLM systems',
  email: 'fhmshahryer@gmail.com',
  phone: '+880-1755-235354',
  phoneHref: 'tel:+8801755235354',
  location: 'Dhaka, Bangladesh',
  timeZone: 'Asia/Dhaka',
  github: 'https://github.com/fahimshahryer',
  githubLabel: 'github.com/fahimshahryer',
  linkedin: 'https://www.linkedin.com/in/fahim-shahryer/',
  cv: '/assets/fahim_shahryer_2026.pdf',
  photo: '/assets/profile.webp',
  available: true,
  currentlyShipping: 'Actionboard · Cloudscockpit',
}

export const nav = [
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Stack' },
  { id: 'awards', label: 'Awards' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
] as const

export const stats = [
  { value: 2.5, suffix: '+', label: 'Years in production AI' },
  { value: 1000, suffix: '+', label: 'Users served' },
  { value: 4, suffix: '', label: 'LLM providers orchestrated' },
  { value: 20, suffix: '+', label: 'MCP tools integrated' },
]

export const marquee = [
  'LangGraph', 'FastAPI', 'RAG', 'pgvector', 'Agentic AI', 'MCP', 'AWS',
  'LangChain', 'Neo4j', 'vLLM', 'PyTorch', 'Multi-LLM', 'Redis', 'Docker',
]

export type Experience = {
  role: string
  company: string
  date: string
  current?: boolean
  bullets: string[]
  tags: string[]
}

export const experience: Experience[] = [
  {
    role: 'MLOps Engineer',
    company: 'Cloudscockpit',
    date: 'Sept 2025 — Present',
    current: true,
    bullets: [
      'Architected the agentic backend of **Actionboard**, a multi-tenant project management platform where AI agents autonomously generate goals, action lists, and project plans from natural conversation — serving **5+ enterprise tenants** with isolated knowledge bases.',
      'Built a **RAG pipeline** with hybrid global/tenant retrieval — automated PDF/DOCX ingestion via AWS S3, chunking, embedding, and semantic search on PostgreSQL pgvector.',
      'Orchestrated **4 LLM providers** with a custom multi-step reasoning framework (RAOARA) for cost-aware routing and structured agent decomposition.',
      'Designed an extensible **MCP ecosystem** — integrated 7 internal MCP servers (20+ tools) and enabled tenants to connect their own servers, expanding agent tool capabilities **3× at runtime**.',
      'Deployed scalable infrastructure with **FastAPI, LangGraph, Neo4j, Redis**, and AWS (ECS, RDS, Cognito, ElastiCache) — real-time SSE streaming and per-tenant token usage analytics.',
    ],
    tags: ['LangGraph', 'FastAPI', 'pgvector', 'MCP', 'Neo4j', 'Redis', 'AWS'],
  },
  {
    role: 'AI/ML Engineer',
    company: 'Periscope Labs, Dhaka',
    date: 'Jan 2025 — Sept 2025',
    bullets: [
      'Built an **Agentic AI** framework for document validation using RAG and multi-LLM routing (OpenAI, Mistral) to auto-validate invoices and policy documents — **reduced manual review effort by 70%**.',
      'Engineered an admin dashboard with an annotation pipeline that programmatically marks policy violations directly in source documents, improving auditor turnaround time.',
      'Designed a loan default prediction pipeline using time-series feature engineering — an early-warning system flagging at-risk customers **30 days in advance with 75% accuracy**.',
    ],
    tags: ['Agentic AI', 'RAG', 'OpenAI', 'Mistral', 'Time-series'],
  },
  {
    role: 'Research Assistant',
    company: 'Quantum Robotics & Automation Research Group, MIST',
    date: 'Jan 2024 — Dec 2024',
    bullets: [
      'Developed an end-to-end **AutoML** platform (AKI) used by **100+ researchers** — data upload, preprocessing, visualization, model training, and deployment via a no-code interface.',
      'Built an AI-based assistive interface achieving **92% accuracy** in eye-movement tracking — enabling voice- and hand-free communication for paralyzed and post-surgery patients.',
      'Led 3 AI research projects contributing to publications and mentored 7+ teams in ML/DL and computer vision.',
    ],
    tags: ['AutoML', 'Computer Vision', 'Research', 'Mentoring'],
  },
]

export const education = {
  degree: 'BSc in Computer Science & Engineering',
  school: 'Military Institute of Science and Technology (MIST), Dhaka',
  date: 'Feb 2019 — Dec 2023',
  thesis: 'Development of an intelligent system for eye motion tracking and action prediction.',
}

export type Media =
  | { kind: 'youtube'; id: string }
  | { kind: 'drive'; id: string }

export type Project = {
  title: string
  tag: string
  description: string
  tech: string[]
  media?: Media
  thumb?: string
  thumbFallback?: string
  link?: { label: string; href: string }
}

export const featuredProject = {
  title: 'Bizz — Business Intelligence Agent',
  tag: 'Agentic · Multi-tenant',
  description:
    "Multi-tenant agentic BI platform where teams chat in plain English to query their databases (text-to-SQL), search documents (agentic RAG), and generate charts, PDF reports, and PowerPoint decks — strictly data-driven, so figures are never hallucinated. An OAuth connector framework (Slack first) lets the agent act inside users' own tools: reading channels, posting updates, and delivering reports. Built as a LangGraph agent orchestrating a fleet of MCP microservices, with per-user permissions and a Fernet-encrypted credential vault.",
  highlights: ['Text-to-SQL', 'Agentic RAG', 'Charts · PDF · PPTX', 'Slack OAuth'],
  tech: [
    'LangChain · LangGraph', 'MCP microservices', 'OpenAI · Anthropic', 'FastAPI',
    'PostgreSQL · pgvector', 'BM25 + Vector (RRF)', 'MinIO', 'Next.js · TypeScript',
    'SSE Streaming', 'OAuth 2.0 · Slack', 'Docker Compose', 'Caddy · VPS',
  ],
  demo: 'https://drive.google.com/drive/folders/1IXaABruefc1v1OxgWhZlGfuNSgKPQFB2?usp=sharing',
  screenshots: Array.from({ length: 10 }, (_, i) => ({
    full: `/assets/bizz/${i + 1}.webp`,
    thumb: `/assets/bizz/${i + 1}-thumb.webp`,
  })),
}

export const projects: Project[] = [
  {
    title: 'Interactive AI Tutor',
    tag: 'EdTech · Agent',
    description:
      'AI-powered learning platform where students learn through interactive simulations with an integrated AI agent — supports real-time visualization, simulation control, and conversational Q&A.',
    tech: ['LangChain', 'FastAPI', 'Agentic AI', 'Real-Time Streaming'],
    media: { kind: 'drive', id: '17k9TOuqUL8xznRJLdAZch9qriW-joXpH' },
    thumb: 'https://drive.google.com/thumbnail?id=17k9TOuqUL8xznRJLdAZch9qriW-joXpH&sz=w1280',
    link: { label: 'Open on Drive', href: 'https://drive.google.com/file/d/17k9TOuqUL8xznRJLdAZch9qriW-joXpH/view?usp=sharing' },
  },
  {
    title: 'Eye Motion Tracking Assistive System',
    tag: 'Computer Vision',
    description:
      'Computer-vision system enabling paralyzed users to operate a computer hands-free with **92% gaze-tracking accuracy** — no voice or hand controls required.',
    tech: ['Scikit-Learn', 'TensorFlow', 'Computer Vision', 'Python'],
    media: { kind: 'youtube', id: 'x9VaKQbCiv4' },
    thumb: 'https://i.ytimg.com/vi/x9VaKQbCiv4/maxresdefault.jpg',
    thumbFallback: 'https://i.ytimg.com/vi/x9VaKQbCiv4/hqdefault.jpg',
    link: { label: 'YouTube', href: 'https://youtube.com/watch?v=x9VaKQbCiv4' },
  },
  {
    title: 'Remote-Controlled Robotic Hand',
    tag: 'Robotics',
    description:
      'Gesture-controlled robotic hand using computer vision for remote teleoperation — real-time gesture recognition driving an actuated hand from a distance.',
    tech: ['Computer Vision', 'Arduino', 'Robotics', 'Python'],
    media: { kind: 'youtube', id: 'zFxJ8xNH6yM' },
    thumb: 'https://i.ytimg.com/vi/zFxJ8xNH6yM/maxresdefault.jpg',
    thumbFallback: 'https://i.ytimg.com/vi/zFxJ8xNH6yM/hqdefault.jpg',
    link: { label: 'YouTube', href: 'https://youtube.com/watch?v=zFxJ8xNH6yM' },
  },
  {
    title: 'Child Companion AI Robot',
    tag: 'IoT · Vision',
    description:
      'IoT companion robot with vision-based child interaction and a Flutter parental monitoring app — combining neural networks, computer vision, and edge hardware.',
    tech: ['Neural Networks', 'Computer Vision', 'Flutter', 'IoT', 'Raspberry Pi'],
    media: { kind: 'youtube', id: 'tHxzrk2d1Vw' },
    thumb: 'https://i.ytimg.com/vi/tHxzrk2d1Vw/hqdefault.jpg',
    link: { label: 'YouTube', href: 'https://youtube.com/watch?v=tHxzrk2d1Vw' },
  },
]

export type SkillGroup = { title: string; icon: 'brain' | 'boxes' | 'cloud' | 'database' | 'terminal'; blurb: string; items: string[] }

export const skills: SkillGroup[] = [
  {
    title: 'AI & LLM Systems',
    icon: 'brain',
    blurb: 'Agents, retrieval and orchestration built for production.',
    items: ['Agentic AI', 'RAG Pipelines', 'Multi-LLM Orchestration', 'Custom MCP Servers', 'Fine-Tuning (LoRA/QLoRA)', 'Vector Search & Embeddings', 'Multi-Tenant Architecture'],
  },
  {
    title: 'Frameworks & APIs',
    icon: 'boxes',
    blurb: 'The building blocks behind every service I ship.',
    items: ['LangChain', 'LangGraph', 'LlamaIndex', 'FastAPI', 'REST & GraphQL', 'SSE / WebSocket', 'PyTorch', 'TensorFlow', 'Scikit-Learn', 'OpenCV'],
  },
  {
    title: 'MLOps & Cloud',
    icon: 'cloud',
    blurb: 'Deploy, observe and scale.',
    items: ['AWS ECS / EC2', 'RDS · S3', 'Cognito', 'ElastiCache', 'Docker', 'CI/CD (GitHub Actions)', 'Self-Hosted LLMs (vLLM)', 'LangSmith'],
  },
  {
    title: 'Databases',
    icon: 'database',
    blurb: 'Relational, vector and graph.',
    items: ['PostgreSQL · pgvector', 'Neo4j (Graph DB)', 'Redis', 'MongoDB', 'Weaviate'],
  },
  {
    title: 'Languages',
    icon: 'terminal',
    blurb: 'Daily drivers.',
    items: ['Python', 'C / C++', 'SQL', 'Bash', 'Git'],
  },
]

export type Award = { year: string; title: string; org: string; description: string; certificate?: string }

export const awards: Award[] = [
  {
    year: '2025',
    title: 'Champion — AI Hackathon (Healthcare)',
    org: 'Bangladesh Innovation Conclave',
    description: 'Led a team of 3 to design an AI healthcare application.',
    certificate: 'https://drive.google.com/file/d/1sVeLJ8Zpie8gxOW7krSu9ef_Pc80voIA/view?usp=sharing',
  },
  {
    year: '2025',
    title: '1st Runner-Up — BEAR Summit (AI Demo)',
    org: 'Bangladesh National Semiconductor Symposium',
    description: 'Submission code AI-047.',
    certificate: 'https://drive.google.com/file/d/1HKxTWSGQmkEBbRNWffMFzW2rEyZNQW-2/view?usp=sharing',
  },
  {
    year: '2024',
    title: 'Global Champion — University Rover Challenge',
    org: 'The Mars Society',
    description: 'Competed against 20+ international teams worldwide.',
  },
  {
    year: '2023',
    title: 'EDGE-AI Certification — Top 5%',
    org: 'World Bank-funded · Bangladesh Computer Council',
    description: '160-hour enterprise AI specialization program.',
    certificate: 'https://drive.google.com/file/d/1QCDdYeHA88LXqTvJmktVh7juUbHuvG8u/view?usp=sharing',
  },
]

export const about = {
  lede: 'I focus on robust system design, cost-aware inference, and real-world deployment — not experimental prototypes.',
  bio: [
    "I'm **Fahim Shahryer**, an MLOps / AI Engineer with 2.5+ years designing and deploying production-grade LLM systems, agentic AI architectures, and Retrieval-Augmented Generation (RAG) pipelines.",
    'I build **multi-tenant SaaS** platforms, multi-LLM orchestration layers, and scalable backends with **FastAPI, LangGraph, and AWS**. My work ships to **1000+ users** across enterprise teams, research, and document automation — with isolated knowledge bases and per-tenant analytics.',
    'Beyond the build, I think hard about **system design**, cost-aware routing, and the end-to-end ML lifecycle — because the interesting problem is rarely the model.',
  ],
  capabilities: [
    { icon: 'network', title: 'LLM Systems & RAG', description: 'Production RAG with hybrid retrieval, embedding workflows, semantic search, multi-LLM orchestration.' },
    { icon: 'bot', title: 'Agentic Architecture', description: 'Multi-step reasoning frameworks, tool use, custom MCP ecosystems, agent orchestration.' },
    { icon: 'server', title: 'Multi-tenant SaaS Backends', description: 'FastAPI, LangGraph, SSE streaming, tenant isolation, role-based access, usage analytics.' },
    { icon: 'cloud', title: 'Cloud & MLOps', description: 'AWS ECS/EC2/RDS/S3, Cognito, ElastiCache, Docker, CI/CD, self-hosted LLMs (vLLM), LangSmith.' },
  ] as const,
}
