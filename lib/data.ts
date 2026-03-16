export const personal = {
  name: "Rajvi Zala",
  location: "New York, NY",
  phone: "716-730-9620",
  email: "rajvisinhzala@gmail.com",
  linkedin: "https://linkedin.com/in/rajvizala7107",
  github: "https://github.com/rajvizala",
  availability: "Open to AI platform, backend, and full-stack engineering roles",
} as const;

export const hero = {
  eyebrow: "AI systems, backend platforms, and polished product experiences",
  tagline: "AI Engineer and Full-Stack Software Engineer building systems that scale, reason, and feel exceptional to use.",
  intro:
    "I design and ship production-minded software across retrieval systems, distributed backend services, and modern web interfaces. My work blends deep ML infrastructure with strong product thinking so the end result is both technically solid and visually refined.",
  valueProps: [
    "Build retrieval, agent, and model-serving pipelines with strong observability and measurable business impact.",
    "Design resilient backend foundations using microservices, caching layers, graph/search databases, and cloud infrastructure.",
    "Translate complex technical systems into fast, elegant product experiences with Next.js, TypeScript, and thoughtful UX.",
  ],
  metrics: [
    { value: "55-60%", label: "inference cost reduction delivered in production" },
    { value: "99.9%", label: "uptime for interoperable AI platform tooling" },
    { value: "800+", label: "knowledge-base pages processed for RAG search" },
    { value: "40%", label: "infrastructure and GPU savings through optimization" },
  ],
  signatureStack: [
    "Next.js",
    "TypeScript",
    "Python",
    "RAG",
    "LangGraph",
    "FastAPI",
    "PostgreSQL",
    "Observability",
  ],
} as const;

export const education = [
  {
    institution: "University at Buffalo, NY",
    degree: "Masters in Artificial Intelligence",
    date: "Dec 2025",
    notes: "GPA 3.75 | Coursework: Distributed Systems, Algorithms, Database Systems, Big Data, Software Engineering",
  },
  {
    institution: "Silver Oak University, India",
    degree: "Bachelor of Engineering in Computer Engineering",
    date: "May 2024",
    notes: "CGPA 9.99/10 | Rank 1 | Gold Medalist",
  },
] as const;

export const experiences = [
  {
    company: "DTG",
    companyUrl: "https://dtg.com",
    role: "AI Engineering Intern",
    location: "Syracuse, NY",
    dateRange: "May 2025 — Oct 2025",
    bullets: [
      "Engineered a distributed caching layer for high-throughput pipelines that reduced inference costs by 55–60% while handling thousands of concurrent queries.",
      "Designed and deployed a scalable user personalization microservice using Neo4J graph database to build dynamic knowledge graphs from user signals.",
      "Architected an interoperable MCP server with Google ADK framework and A2A protocol, maintaining 99.9% uptime.",
      "Built a full observability pipeline with LangFuse and Grafana to monitor latency, token usage, and system health in real time.",
    ],
  },
  {
    company: "Human Behavior Modelling Lab, University at Buffalo",
    companyUrl: "https://buffalo.edu",
    role: "Research Assistant",
    location: "Buffalo, NY",
    dateRange: "Oct 2024 — Dec 2025",
    bullets: [
      "Implemented end-to-end training and inference pipelines for diffusion-based and VQ-VAE generative architectures for 3D agent assets.",
      "Fine-tuned autoregressive models to generate motion tokens and integrated a trained VQ-VAE model as a tokenizer.",
      "Conducted testing and validation with FID, Diversity, and MSE metrics to assess generation quality.",
    ],
  },
  {
    company: "Turabit LLC",
    companyUrl: "https://turabit.com",
    role: "Jr. Software Engineer (NLP)",
    location: "Gujarat, India",
    dateRange: "Jan 2024 — Jul 2024",
    bullets: [
      "Engineered a production-grade custom entity detection microservice based on DistilBERT that achieved 92%+ accuracy and scaled across large customer datasets.",
      "Optimized Mistral-7B and Mixtral-8x7B deployments with quantization and vLLM paged attention, reducing GPU requirements by 40% for high-throughput inference.",
      "Designed modular multi-step reasoning workflows with LangGraph and OpenAI APIs, improving reliability for production automation use cases.",
    ],
  },
  {
    company: "Turabit LLC",
    companyUrl: "https://turabit.com",
    role: "Jr. Software Engineer (Intern)",
    location: "Gujarat, India",
    dateRange: "Sept 2023 — Dec 2023",
    bullets: [
      "Introduced a hybrid RAG architecture with metadata filtering that improved retrieval accuracy by 60% while reducing lookup costs by 30%.",
      "Developed a robust web scraping and ingestion microservice with rate limiting and distributed processing for high-volume knowledge pipelines.",
      "Integrated Elasticsearch and Milvus with optimized indexing and sharding strategies, reducing retrieval latency by 20% under real production load.",
    ],
  },
] as const;

export const focusAreas = [
  {
    title: "Production AI Systems",
    description:
      "I build retrieval, evaluation, and agentic workflows that can operate under real traffic, real latency budgets, and real business constraints.",
    chips: ["RAG", "LangGraph", "Model serving", "Evaluation", "Observability"],
  },
  {
    title: "Backend and Platform Engineering",
    description:
      "I enjoy designing the infrastructure behind products: APIs, microservices, caching layers, message flows, and data models that remain dependable as usage grows.",
    chips: ["FastAPI", "Flask", "Docker", "Kubernetes", "PostgreSQL"],
  },
  {
    title: "Modern Full-Stack Product Work",
    description:
      "I pair backend depth with product-minded frontend delivery, using Next.js and TypeScript to turn complex systems into experiences that feel intuitive.",
    chips: ["Next.js", "TypeScript", "React", "Tailwind", "Framer Motion"],
  },
] as const;

export const projects = [
  {
    id: "collegebot",
    title: "CollegeBot",
    subtitle: "Production RAG Assistant",
    description:
      "A university knowledge assistant built as a production-minded RAG system, scraping and processing 800+ web pages with hybrid retrieval and reranking.",
    highlights: [
      "Improved answer precision from 68% to 82% using FAISS, BM25, and reranking.",
      "Cut average response time from 6s to 3s with caching and backend tuning.",
      "Owned the full stack from ingestion and retrieval to monitoring and deployment.",
    ],
    tech: ["LangChain", "FAISS", "BM25", "Flask", "Python", "Ubuntu"],
    category: "AI / Backend",
    status: "Built",
    year: "2025",
    featured: true,
    link: null,
  },
  {
    id: "smart-library",
    title: "Smart Library Assistant",
    subtitle: "Full-Stack Mobile Backend",
    description:
      "A full-stack library experience with backend APIs, authentication, recommendations, and voice-aware interactions for catalog discovery.",
    highlights: [
      "Built a Django REST backend for 500+ book records with reliable multi-user performance.",
      "Added TF-IDF recommendations and natural-language query understanding for faster discovery.",
      "Delivered the end-to-end product including voice features and deployment.",
    ],
    tech: ["Django", "Flutter", "SQLite", "Snips-NLU", "REST API"],
    category: "Full-Stack / Mobile",
    status: "Built",
    year: "2024",
    featured: true,
    link: null,
  },
  {
    id: "agentops-studio",
    title: "AgentOps Studio",
    subtitle: "AI workflow control plane",
    description:
      "A future flagship project: a polished Next.js platform for tracing agent runs, comparing prompt versions, monitoring evaluation drift, and rolling out model changes safely.",
    highlights: [
      "Planned as a full-stack showcase combining beautiful product UX with deep AI infrastructure concepts.",
      "Would include live traces, dataset-backed eval dashboards, prompt versioning, and incident-aware rollback flows.",
      "Designed to demonstrate senior-level product engineering in Next.js, TypeScript, and backend services.",
    ],
    tech: [
      "Next.js",
      "TypeScript",
      "FastAPI",
      "PostgreSQL",
      "Redis",
      "OpenTelemetry",
    ],
    category: "Full-Stack / AI Infra",
    status: "Planned",
    year: "Concept",
    featured: true,
    link: null,
  },
  {
    id: "graphshield",
    title: "GraphShield",
    subtitle: "Real-time fraud intelligence platform",
    description:
      "A graph-powered event processing system for spotting risky transaction patterns in real time, with a decision dashboard tailored for analysts and engineering teams.",
    highlights: [
      "Would combine event streaming, graph relationships, and risk scoring to surface anomalies before manual review.",
      "Frontend concept includes operator timelines, incident clusters, and explainable risk signals built in Next.js.",
      "Strong fit for showcasing Kafka, Neo4j, TypeScript dashboards, and production backend architecture.",
    ],
    tech: ["Next.js", "TypeScript", "Kafka", "Neo4J", "FastAPI", "Redis"],
    category: "Backend / Full-Stack",
    status: "Planned",
    year: "Concept",
    featured: false,
    link: null,
  },
  {
    id: "multimodal-research-workbench",
    title: "Multimodal Research Workbench",
    subtitle: "Research copilot for papers, code, and experiments",
    description:
      "A collaborative workspace for ingesting papers, code repos, experiment logs, and notes into one searchable system with grounded summaries and reusable experiment memory.",
    highlights: [
      "Would use RAG and multimodal indexing to connect PDFs, notebooks, GitHub references, and benchmark outputs.",
      "Ideal for demonstrating productized AI workflows instead of one-off demos.",
      "Could include experiment comparison views, citation-aware chat, and exportable technical briefs.",
    ],
    tech: [
      "Next.js",
      "TypeScript",
      "Python",
      "Vector Search",
      "PostgreSQL",
      "LangGraph",
    ],
    category: "AI / Full-Stack",
    status: "Planned",
    year: "Concept",
    featured: false,
    link: null,
  },
  {
    id: "ops-copilot",
    title: "Ops Copilot",
    subtitle: "Incident-aware runbook and support assistant",
    description:
      "A support engineering platform that converts internal docs, tickets, metrics, and deployment history into guided runbooks for faster operational response.",
    highlights: [
      "Would connect observability signals and knowledge retrieval to produce context-rich troubleshooting flows.",
      "Strong product case study for AI UX, backend systems integration, and practical enterprise automation.",
      "Planned with role-based access, feedback loops, and measurable support deflection analytics.",
    ],
    tech: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "OpenSearch",
      "Grafana",
    ],
    category: "AI / Platform",
    status: "Planned",
    year: "Concept",
    featured: false,
    link: null,
  },
] as const;

export const skillCategories = [
  {
    name: "Languages",
    skills: ["Python", "TypeScript", "SQL", "Go", "Rust", "Java", "C++", "C"],
  },
  {
    name: "Frontend & Product",
    skills: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Responsive UI"],
  },
  {
    name: "Backend & Distributed",
    skills: [
      "FastAPI",
      "Django",
      "Flask",
      "Node.js",
      "REST APIs",
      "Microservices",
      "Docker",
      "Kubernetes",
      "Apache Kafka",
    ],
  },
  {
    name: "AI & ML Systems",
    skills: [
      "RAG",
      "LangChain",
      "LangGraph",
      "vLLM",
      "DistilBERT",
      "Mistral",
      "Mixtral",
      "Evaluation",
    ],
  },
  {
    name: "Databases & Search",
    skills: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Neo4J",
      "Elasticsearch",
      "Milvus",
      "FAISS",
    ],
  },
  {
    name: "Cloud & Observability",
    skills: ["AWS", "Lambda", "DynamoDB", "S3", "EC2", "Linux", "LangFuse", "Grafana", "CI/CD"],
  },
] as const;
