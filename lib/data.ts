export const personal = {
  name: "Rajvi Zala",
  location: "New York, NY",
  phone: "716-730-9620",
  email: "rajvisinhzala@gmail.com",
  linkedin: "https://linkedin.com/in/rajvizala7107",
  github: "https://github.com/rajvizala",
} as const;

export const hero = {
  tagline: "AI Engineer & Full-Stack Developer",
  subtitle: "Building intelligent systems that scale.",
  description:
    "I design and ship production-grade AI pipelines, distributed backends, and full-stack applications. From RAG systems serving thousands of users to real-time ML infrastructure -- I turn complex ideas into reliable, high-performance software.",
  stats: [
    { label: "Years of Experience", value: "3+" },
    { label: "Production Systems", value: "10+" },
    { label: "Master's GPA", value: "3.75" },
  ],
} as const;

export const education = [
  {
    institution: "University at Buffalo, NY",
    degree: "Masters in Artificial Intelligence",
    date: "Dec 2025",
    notes:
      "GPA 3.75 | Coursework: Distributed Systems, Algorithms, Database Systems, Big Data, Software Engineering",
    highlight: "AI Research Focus",
  },
  {
    institution: "Silver Oak University, India",
    degree: "Bachelor of Engineering in Computer Engineering",
    date: "May 2024",
    notes: "CGPA 9.99/10 | Rank 1 | Gold Medalist",
    highlight: "Gold Medalist - Rank 1",
  },
] as const;

export const experiences = [
  {
    company: "DTG",
    companyUrl: "https://dtg.com",
    role: "AI Engineering Intern",
    location: "Syracuse, NY",
    dateRange: "May 2025 -- Oct 2025",
    bullets: [
      "Engineered a distributed caching layer for high-throughput pipelines that reduced inference costs by 55-60% while handling thousands of concurrent queries, by generating/storing question-answer pairs and eliminating redundant backend calls.",
      "Designed and deployed a scalable user personalization microservice using Neo4J graph database to build dynamic knowledge graphs from user signals, achieving real-time recommendations with strong consistency and fault tolerance under production load.",
      "Architected an interoperable MCP server with Google ADK framework and A2A protocol, enabling seamless cross-platform integration while maintaining 99.9% uptime and high availability.",
      "Built a full observability pipeline with LangFuse and Grafana to monitor latency, token usage, and system health in real time, accelerating debugging cycles and iterative performance optimization.",
    ],
  },
  {
    company: "Human Behavior Modelling Lab, University at Buffalo",
    companyUrl: "https://buffalo.edu",
    role: "Research Assistant",
    location: "Buffalo, NY",
    dateRange: "Oct 2024 -- Dec 2025",
    bullets: [
      "Implemented end-to-end training and inference pipelines for diffusion-based and VQ-VAE generative architectures to produce interactive 3D agent assets for children's learning applications.",
      "Fine-tuned autoregressive models to generate motion tokens and integrated a trained VQ-VAE model as a tokenizer for efficient sequence encoding.",
      "Conducted comprehensive testing and validation across all pipeline stages, evaluating model performance on FID, Diversity, and MSE metrics to assess generation quality and robustness.",
    ],
  },
  {
    company: "Turabit LLC",
    companyUrl: "https://turabit.com",
    role: "Jr. Software Engineer",
    location: "Gujarat, India",
    dateRange: "Jan 2024 -- Jul 2024",
    bullets: [
      "Engineered a production-grade custom entity detection microservice based on DistilBERT that achieved 92%+ accuracy while scaling efficiently across large customer datasets.",
      "Optimized large language models (Mistral-7B, Mixtral-8x7B) with advanced quantization and vLLM Paged Attention techniques, reducing GPU requirements by 40%.",
      "Designed modular multi-step reasoning workflows with LangGraph and OpenAI APIs, creating reliable, fault-tolerant automation systems.",
    ],
  },
  {
    company: "Turabit LLC",
    companyUrl: "https://turabit.com",
    role: "Jr. Software Engineer (Intern)",
    location: "Gujarat, India",
    dateRange: "Sept 2023 -- Dec 2023",
    bullets: [
      "Introduced a hybrid RAG architecture with metadata filtering that improved retrieval accuracy by 60% and reduced lookup costs by 30%.",
      "Developed a robust web data scraping microservice with rate limiting and distributed ingestion that improved retrieval accuracy by 35%.",
      "Streamlined backend data processing pipelines by integrating Elasticsearch and Milvus vector database with optimized indexing and sharding strategies.",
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
      "Full-stack production RAG system that scraped and processed 800+ university web pages, implementing hybrid retrieval (FAISS + BM25) with reranking to improve answer precision from 68% to 82%.",
    highlights: [
      "Added intelligent in-memory caching and API optimizations, reducing average response time from 6s to 3s.",
      "Owned end-to-end delivery from data ingestion to monitoring, resulting in ~40% reduction in manual support tickets.",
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
      "Led backend development of a Django REST API with SQLite database, user authentication, and transaction logic for 500+ book records, ensuring reliable performance under multi-user load.",
    highlights: [
      "Built TF-IDF content-based recommendation engine and integrated natural language query understanding.",
      "Delivered full end-to-end system including voice features and deployment.",
    ],
    tech: ["Django", "Flutter", "Snips-NLU", "SQLite", "Python"],
    category: "full-stack",
    link: null,
    featured: true,
    status: "completed",
  },
  {
    id: "neural-code-reviewer",
    title: "Neural Code Reviewer",
    subtitle: "AI-Powered Code Analysis Platform",
    description:
      "An intelligent code review system that leverages fine-tuned LLMs to provide contextual feedback on pull requests. Integrates with GitHub webhooks for automated review pipelines with customizable rulesets.",
    highlights: [
      "Fine-tuned CodeLlama-13B on 50K+ annotated code review datasets for domain-specific feedback generation.",
      "Built streaming review pipeline with WebSocket delivery, reducing perceived latency by 70%.",
    ],
    tech: ["Next.js", "TypeScript", "FastAPI", "CodeLlama", "PostgreSQL", "Redis", "Docker"],
    category: "ai-ml",
    link: null,
    featured: true,
    status: "planned",
  },
  {
    id: "distributed-ml-trainer",
    title: "DistributeML",
    subtitle: "Distributed ML Training Framework",
    description:
      "A lightweight distributed training orchestrator that automates model parallelism and data sharding across GPU clusters. Supports fault-tolerant checkpointing and dynamic resource allocation.",
    highlights: [
      "Implemented gradient synchronization with ring-allreduce, achieving near-linear scaling up to 8 nodes.",
      "Built real-time training dashboard with Grafana integration for loss curves, GPU utilization, and throughput metrics.",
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
    subtitle: "Real-Time Retrieval-Augmented Generation",
    description:
      "A production-grade streaming RAG engine with live document ingestion, incremental index updates, and token-by-token response streaming. Designed for enterprise knowledge base applications.",
    highlights: [
      "Engineered incremental HNSW index updates supporting 100K+ document insertions per hour without downtime.",
      "Implemented semantic caching with embedding similarity, reducing redundant LLM calls by 45%.",
    ],
    tech: ["Next.js", "TypeScript", "LangChain", "Milvus", "Kafka", "FastAPI", "Docker"],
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
      "An AI research assistant that automatically constructs knowledge graphs from academic papers, enabling semantic search, citation analysis, and hypothesis generation through graph neural networks.",
    highlights: [
      "Processes PDFs with layout-aware parsing and builds entity-relation triples using fine-tuned NER models.",
      "Graph-based recommendation engine surfaces related papers with 85% relevance accuracy.",
    ],
    tech: ["Neo4J", "Python", "Transformers", "Next.js", "TypeScript", "D3.js"],
    category: "research",
    link: null,
    featured: false,
    status: "planned",
  },
  {
    id: "autoscale-api",
    title: "AutoScale API Gateway",
    subtitle: "Self-Scaling Microservices Platform",
    description:
      "A Kubernetes-native API gateway with automatic horizontal scaling based on real-time traffic patterns. Features circuit breakers, rate limiting, and distributed tracing out of the box.",
    highlights: [
      "Custom autoscaler using predictive load modeling, reducing cold-start latency by 60% vs. default HPA.",
      "Built comprehensive observability stack with distributed tracing across 15+ microservices.",
    ],
    tech: ["Go", "Kubernetes", "Envoy", "Prometheus", "Grafana", "PostgreSQL", "Redis"],
    category: "backend",
    link: null,
    featured: false,
    status: "planned",
  },
  {
    id: "visionflow",
    title: "VisionFlow",
    subtitle: "Computer Vision Pipeline Framework",
    description:
      "A modular, drag-and-drop computer vision pipeline builder that lets users compose detection, segmentation, and classification models into production workflows without writing code.",
    highlights: [
      "Visual DAG editor built with React Flow for composing multi-model inference pipelines.",
      "Optimized inference with TensorRT, achieving 3x throughput improvement on NVIDIA GPUs.",
    ],
    tech: ["Next.js", "TypeScript", "Python", "TensorRT", "FastAPI", "Redis", "Docker"],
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
      "PyTorch",
      "LangChain",
      "LangGraph",
      "Transformers",
      "FAISS",
      "RAG Pipelines",
      "Diffusion Models",
      "VQ-VAE",
    ],
  },
  {
    name: "Backend & Distributed",
    skills: [
      "Docker",
      "Kubernetes",
      "Apache Kafka",
      "Microservices",
      "FastAPI",
      "Spring Boot",
      "Django",
      "Flask",
      "gRPC",
    ],
  },
  {
    name: "Cloud & DevOps",
    skills: ["AWS", "Lambda", "DynamoDB", "S3", "EC2", "Linux", "Git", "CI/CD"],
  },
  {
    name: "Databases & Search",
    skills: [
      "MySQL",
      "PostgreSQL",
      "MongoDB",
      "Neo4J",
      "Elasticsearch",
      "Milvus",
      "Redis",
    ],
  },
  {
    name: "Observability & Tools",
    skills: ["LangFuse", "Grafana", "Prometheus", "OpenTelemetry"],
  },
] as const;

export const categoryLabels: Record<ProjectCategory, string> = {
  "ai-ml": "AI / ML",
  "full-stack": "Full Stack",
  "backend": "Backend / Infra",
  "research": "Research",
};

export const categoryColors: Record<ProjectCategory, string> = {
  "ai-ml": "from-indigo-500 to-purple-500",
  "full-stack": "from-emerald-500 to-teal-500",
  "backend": "from-orange-500 to-amber-500",
  "research": "from-pink-500 to-rose-500",
};
