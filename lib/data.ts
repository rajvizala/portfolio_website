export const personal = {
  name: "Rajvi Zala",
  location: "New York, NY",
  phone: "716-730-9620",
  email: "rajvisinhzala@gmail.com",
  linkedin: "https://linkedin.com/in/rajvizala7107",
  github: "https://github.com/rajvizala",
} as const;

export const hero = {
  role: "AI Engineer & Full-Stack Developer",
  intro:
    "I build production-grade AI systems, distributed backends, and full-stack applications that handle real traffic and solve real problems.",
} as const;

export const education = [
  {
    institution: "University at Buffalo",
    location: "New York",
    degree: "Masters in Artificial Intelligence",
    date: "Dec 2025",
    gpa: "3.75",
    notes:
      "Distributed Systems, Algorithms, Database Systems, Big Data, Software Engineering",
    highlight: "AI Research Focus",
  },
  {
    institution: "Silver Oak University",
    location: "India",
    degree: "B.Eng in Computer Engineering",
    date: "May 2024",
    gpa: "9.99/10",
    notes: "Rank 1 out of entire department",
    highlight: "Gold Medalist",
  },
] as const;

export const experiences = [
  {
    company: "DTG",
    companyUrl: "https://dtg.com",
    role: "AI Engineering Intern",
    location: "Syracuse, NY",
    dateRange: "May 2025 - Oct 2025",
    bullets: [
      "Engineered a distributed caching layer that reduced inference costs by 55-60% while handling thousands of concurrent queries.",
      "Deployed a personalization microservice using Neo4J graph database for dynamic knowledge graphs with real-time recommendations.",
      "Architected an MCP server with Google ADK framework and A2A protocol, maintaining 99.9% uptime.",
      "Built observability pipeline with LangFuse and Grafana for real-time latency, token usage, and system health monitoring.",
    ],
  },
  {
    company: "UB Human Behavior Lab",
    companyUrl: "https://buffalo.edu",
    role: "Research Assistant",
    location: "Buffalo, NY",
    dateRange: "Oct 2024 - Dec 2025",
    bullets: [
      "Built end-to-end training and inference pipelines for diffusion-based and VQ-VAE generative architectures.",
      "Fine-tuned autoregressive models for motion token generation with VQ-VAE tokenizer integration.",
      "Evaluated model performance across FID, Diversity, and MSE metrics for generation quality assessment.",
    ],
  },
  {
    company: "Turabit LLC",
    companyUrl: "https://turabit.com",
    role: "Jr. Software Engineer",
    location: "Gujarat, India",
    dateRange: "Jan 2024 - Jul 2024",
    bullets: [
      "Built production-grade entity detection microservice on DistilBERT achieving 92%+ accuracy at scale.",
      "Optimized Mistral-7B and Mixtral-8x7B with quantization and vLLM Paged Attention, cutting GPU costs by 40%.",
      "Designed multi-step reasoning workflows with LangGraph and OpenAI APIs for fault-tolerant automation.",
    ],
  },
  {
    company: "Turabit LLC",
    companyUrl: "https://turabit.com",
    role: "Software Engineer Intern",
    location: "Gujarat, India",
    dateRange: "Sept 2023 - Dec 2023",
    bullets: [
      "Introduced hybrid RAG architecture with metadata filtering: +60% retrieval accuracy, -30% lookup costs.",
      "Built web scraping microservice with rate limiting and distributed ingestion for high-volume RAG pipelines.",
      "Integrated Elasticsearch and Milvus with optimized indexing, achieving 20% reduction in retrieval latency.",
    ],
  },
] as const;

export type ProjectCategory = "ai-ml" | "full-stack" | "backend" | "research";

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  tech: string[];
  category: ProjectCategory;
  link: string | null;
  featured: boolean;
  status: "completed" | "in-progress" | "planned";
}

export const projects: Project[] = [
  {
    id: "collegebot",
    title: "CollegeBot",
    subtitle: "Production RAG Pipeline",
    description:
      "Full-stack RAG system processing 800+ university web pages with hybrid retrieval (FAISS + BM25) and reranking. Improved answer precision from 68% to 82%.",
    highlights: [
      "In-memory caching reduced response time from 6s to 3s.",
      "End-to-end ownership resulted in ~40% fewer support tickets.",
    ],
    tech: ["LangChain", "Zephyr-7B", "FAISS", "Flask", "Python"],
    category: "ai-ml",
    link: null,
    featured: true,
    status: "completed",
  },
  {
    id: "smart-library",
    title: "Smart Library Assistant",
    subtitle: "Full-Stack Mobile Backend",
    description:
      "Django REST API with auth, transactions, and TF-IDF recommendation engine serving 500+ book records with natural language query understanding.",
    highlights: [
      "Content-based recommendations with 70% user satisfaction.",
      "Full system delivery including voice features and deployment.",
    ],
    tech: ["Django", "Flutter", "Snips-NLU", "SQLite"],
    category: "full-stack",
    link: null,
    featured: true,
    status: "completed",
  },
  {
    id: "neural-code-reviewer",
    title: "Neural Code Reviewer",
    subtitle: "AI-Powered Code Analysis",
    description:
      "Intelligent code review system using fine-tuned LLMs for contextual PR feedback. GitHub webhook integration with automated review pipelines and customizable rulesets.",
    highlights: [
      "Fine-tuned CodeLlama-13B on 50K+ annotated code review datasets.",
      "Streaming review pipeline with WebSocket delivery, -70% perceived latency.",
    ],
    tech: ["Next.js", "TypeScript", "FastAPI", "CodeLlama", "PostgreSQL", "Redis"],
    category: "ai-ml",
    link: null,
    featured: true,
    status: "planned",
  },
  {
    id: "distributed-ml-trainer",
    title: "DistributeML",
    subtitle: "Distributed Training Framework",
    description:
      "Lightweight distributed training orchestrator automating model parallelism and data sharding across GPU clusters with fault-tolerant checkpointing.",
    highlights: [
      "Ring-allreduce gradient sync with near-linear scaling to 8 nodes.",
      "Real-time Grafana dashboard for loss curves and GPU utilization.",
    ],
    tech: ["Python", "PyTorch", "gRPC", "Kubernetes", "Prometheus", "Go"],
    category: "backend",
    link: null,
    featured: true,
    status: "planned",
  },
  {
    id: "realtime-rag-engine",
    title: "StreamRAG",
    subtitle: "Real-Time RAG Engine",
    description:
      "Production streaming RAG with live document ingestion, incremental HNSW index updates, and token-by-token response streaming for enterprise knowledge bases.",
    highlights: [
      "100K+ document insertions/hour without downtime.",
      "Semantic caching reduced redundant LLM calls by 45%.",
    ],
    tech: ["Next.js", "TypeScript", "LangChain", "Milvus", "Kafka", "FastAPI"],
    category: "ai-ml",
    link: null,
    featured: true,
    status: "planned",
  },
  {
    id: "graphmind",
    title: "GraphMind",
    subtitle: "Knowledge Graph Research Assistant",
    description:
      "AI research assistant that constructs knowledge graphs from academic papers for semantic search, citation analysis, and hypothesis generation via GNNs.",
    highlights: [
      "Layout-aware PDF parsing with fine-tuned NER for entity-relation triples.",
      "Graph recommendation engine with 85% relevance accuracy.",
    ],
    tech: ["Neo4J", "Python", "Transformers", "Next.js", "D3.js"],
    category: "research",
    link: null,
    featured: false,
    status: "planned",
  },
  {
    id: "autoscale-api",
    title: "AutoScale Gateway",
    subtitle: "Self-Scaling API Platform",
    description:
      "Kubernetes-native API gateway with automatic horizontal scaling, circuit breakers, rate limiting, and distributed tracing across 15+ microservices.",
    highlights: [
      "Predictive autoscaler cut cold-start latency by 60% vs default HPA.",
      "Full observability stack with distributed tracing.",
    ],
    tech: ["Go", "Kubernetes", "Envoy", "Prometheus", "Grafana", "Redis"],
    category: "backend",
    link: null,
    featured: false,
    status: "planned",
  },
  {
    id: "visionflow",
    title: "VisionFlow",
    subtitle: "CV Pipeline Framework",
    description:
      "Drag-and-drop computer vision pipeline builder for composing detection, segmentation, and classification models into production workflows.",
    highlights: [
      "Visual DAG editor with React Flow for multi-model inference.",
      "TensorRT optimization achieving 3x throughput on NVIDIA GPUs.",
    ],
    tech: ["Next.js", "TypeScript", "Python", "TensorRT", "FastAPI", "Docker"],
    category: "ai-ml",
    link: null,
    featured: false,
    status: "planned",
  },
];

export const skillCategories = [
  {
    name: "Languages",
    skills: ["Python", "C++", "C", "Java", "SQL", "TypeScript", "Go", "Rust"],
  },
  {
    name: "AI / ML",
    skills: [
      "PyTorch", "LangChain", "LangGraph", "Transformers",
      "FAISS", "RAG Pipelines", "Diffusion Models", "VQ-VAE",
    ],
  },
  {
    name: "Backend & Distributed",
    skills: [
      "Docker", "Kubernetes", "Apache Kafka", "Microservices",
      "FastAPI", "Spring Boot", "Django", "Flask", "gRPC",
    ],
  },
  {
    name: "Cloud & DevOps",
    skills: ["AWS", "Lambda", "DynamoDB", "S3", "EC2", "Linux", "Git", "CI/CD"],
  },
  {
    name: "Databases & Search",
    skills: ["PostgreSQL", "MongoDB", "Neo4J", "Elasticsearch", "Milvus", "Redis", "MySQL"],
  },
  {
    name: "Observability",
    skills: ["LangFuse", "Grafana", "Prometheus", "OpenTelemetry"],
  },
] as const;

export const marqueeItems = [
  "PYTHON", "TYPESCRIPT", "GO", "RUST", "PYTORCH", "LANGCHAIN",
  "KUBERNETES", "DOCKER", "AWS", "FASTAPI", "NEO4J", "POSTGRESQL",
  "REDIS", "KAFKA", "NEXT.JS", "RAG PIPELINES", "DISTRIBUTED SYSTEMS",
  "MICROSERVICES", "GRAFANA", "ELASTICSEARCH",
];

export const categoryLabels: Record<ProjectCategory, string> = {
  "ai-ml": "AI / ML",
  "full-stack": "Full Stack",
  "backend": "Backend",
  "research": "Research",
};
