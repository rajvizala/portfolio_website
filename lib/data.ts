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
  description:
    "Building scalable distributed systems and production-grade AI applications. Specializing in RAG pipelines, LLM inference optimization, and end-to-end ML systems that ship.",
  valueProps: [
    "Building scalable systems and intelligent applications.",
    "Specializing in Distributed Systems, RAG Pipelines, and Production ML.",
    "Creating data-driven products that scale, reason, and deliver impact.",
  ],
  stats: [
    { value: "3.75", label: "Masters GPA", sub: "Univ. at Buffalo" },
    { value: "9.99", label: "Undergrad CGPA", sub: "Gold Medalist" },
    { value: "55%", label: "Cost Reduction", sub: "Inference Caching" },
    { value: "6+", label: "Projects Shipped", sub: "End-to-End" },
  ],
} as const;

export const education = [
  {
    institution: "University at Buffalo, NY",
    degree: "Masters in Artificial Intelligence",
    date: "Dec 2025",
    notes: "GPA 3.75",
    highlights: ["Distributed Systems", "Algorithms", "Database Systems", "Big Data", "Software Engineering"],
  },
  {
    institution: "Silver Oak University, India",
    degree: "Bachelor of Engineering in Computer Engineering",
    date: "May 2024",
    notes: "CGPA 9.99/10",
    highlights: ["Rank 1", "Gold Medalist"],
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
      "Engineered a distributed caching layer for high-throughput pipelines that reduced inference costs by 55–60% while handling thousands of concurrent queries, by generating/storing question-answer pairs and eliminating redundant backend calls.",
      "Designed and deployed a scalable user personalization microservice using Neo4J graph database to build dynamic knowledge graphs from user signals, achieving real-time recommendations with strong consistency.",
      "Architected an interoperable MCP server with Google ADK framework and A2A protocol, enabling seamless cross-platform integration while maintaining 99.9% uptime and high availability.",
      "Built a full observability pipeline with LangFuse and Grafana to monitor latency, token usage, and system health in real time, accelerating debugging cycles and iterative performance optimization.",
    ],
  },
  {
    company: "Human Behavior Modelling Lab, UB",
    companyUrl: "https://buffalo.edu",
    role: "Research Assistant",
    location: "Buffalo, NY",
    dateRange: "Oct 2024 — Dec 2025",
    bullets: [
      "Implemented end-to-end training and inference pipelines for diffusion-based and VQ-VAE generative architectures to produce interactive 3D agent assets for children's learning applications.",
      "Fine-tuned autoregressive models to generate motion tokens and integrated a trained VQ-VAE model as a tokenizer for efficient sequence encoding.",
      "Conducted comprehensive testing and validation across all pipeline stages, evaluating model performance on FID, Diversity, and MSE metrics.",
    ],
  },
  {
    company: "Turabit LLC",
    companyUrl: "https://turabit.com",
    role: "Jr. Software Engineer (NLP)",
    location: "Gujarat, India",
    dateRange: "Jan 2024 — Jul 2024",
    bullets: [
      "Engineered a production-grade custom entity detection microservice based on DistilBERT that achieved 92%+ accuracy while scaling efficiently across large customer datasets.",
      "Optimized large language models (Mistral-7B, Mixtral-8x7B) with advanced quantization and vLLM Paged Attention techniques, reducing GPU requirements by 40%.",
      "Designed modular multi-step reasoning workflows with LangGraph and OpenAI APIs, creating reliable, fault-tolerant automation systems.",
    ],
  },
  {
    company: "Turabit LLC",
    companyUrl: "https://turabit.com",
    role: "Jr. Software Engineer (NLP, Intern)",
    location: "Gujarat, India",
    dateRange: "Sept 2023 — Dec 2023",
    bullets: [
      "Introduced a hybrid RAG architecture with metadata filtering that improved retrieval accuracy by 60% and reduced lookup costs by 30%.",
      "Developed a robust web data scraping microservice with rate limiting and distributed ingestion that improved retrieval accuracy by 35%.",
      "Streamlined backend pipelines by integrating Elasticsearch and Milvus vector database with optimized indexing, achieving a 20% reduction in retrieval latency.",
    ],
  },
] as const;

export const projects = [
  {
    id: "collegebot",
    title: "CollegeBot",
    subtitle: "Production RAG Pipeline",
    description:
      "Architected and deployed a full-stack production RAG system that scraped and processed 800+ university web pages, implementing hybrid retrieval (FAISS + BM25) with reranking to improve answer precision from 68% to 82%.",
    highlights: [
      "In-memory caching and API optimizations reduced average response time from 6s to 3s while handling concurrent user queries.",
      "End-to-end ownership from data ingestion to monitoring resulted in ~40% reduction in manual support tickets.",
    ],
    tech: ["LangChain", "Zephyr-7B", "FAISS", "BM25", "Flask", "Python"],
    link: null,
    status: "production",
    category: "ai-ml",
  },
  {
    id: "smart-library",
    title: "Smart Library Assistant",
    subtitle: "Full-Stack Mobile Backend",
    description:
      "Led backend development of a Django REST API with SQLite database, user authentication, and transaction logic for 500+ book records, paired with a Flutter mobile frontend and natural language understanding.",
    highlights: [
      "Built TF-IDF content-based recommendation engine delivering relevant results with 70% user satisfaction in production testing.",
      "Delivered full end-to-end system including voice features and NLU integration using Snips-NLU.",
    ],
    tech: ["Django", "Flutter", "Snips-NLU", "SQLite", "Python"],
    link: null,
    status: "production",
    category: "fullstack",
  },
  {
    id: "neurograph",
    title: "NeuroGraph",
    subtitle: "Knowledge Graph AI Engine",
    description:
      "Building a real-time knowledge graph engine that auto-extracts entities, relations, and events from unstructured documents using LLMs, stores them in Neo4j, and exposes a GraphQL API for complex multi-hop traversal queries.",
    highlights: [
      "LangGraph-powered extraction pipeline targets 500+ docs/min throughput with async processing and automatic retry/backoff.",
      "Optimized Cypher queries and Redis caching layer designed to achieve sub-200ms query latency on graphs with 1M+ nodes.",
    ],
    tech: ["LangGraph", "Neo4j", "FastAPI", "Next.js", "TypeScript", "GraphQL"],
    link: null,
    status: "in-development",
    category: "ai-ml",
  },
  {
    id: "inferstream",
    title: "InferStream",
    subtitle: "Distributed ML Inference Platform",
    description:
      "Kafka-powered distributed ML inference platform supporting batched real-time model serving with GPU pooling, dynamic Kubernetes auto-scaling, and A/B testing capabilities for production ML workloads at scale.",
    highlights: [
      "Architecture targeting 10K+ inferences/sec with P99 latency under 50ms via batched inference and INT8 model quantization.",
      "Custom Kubernetes HPA with GPU utilization metrics designed to reduce serving infrastructure costs by 45%.",
    ],
    tech: ["Apache Kafka", "PyTorch", "FastAPI", "Kubernetes", "Redis", "Go"],
    link: null,
    status: "in-development",
    category: "ai-ml",
  },
  {
    id: "agentforge",
    title: "AgentForge",
    subtitle: "Multi-Agent Orchestration Platform",
    description:
      "Production-grade multi-agent orchestration framework implementing MCP and A2A protocols, enabling seamless agent-to-agent communication, shared tool registry, and fault-tolerant task delegation with full observability.",
    highlights: [
      "MCP-native tool registry with hot-swappable tools and semantic versioning enables zero-downtime agent updates.",
      "Full execution visibility via LangFuse distributed traces and Grafana dashboards with sub-second latency alerting.",
    ],
    tech: ["LangGraph", "MCP Protocol", "A2A Protocol", "FastAPI", "Next.js", "TypeScript", "LangFuse"],
    link: null,
    status: "in-development",
    category: "ai-ml",
  },
  {
    id: "vectorvault",
    title: "VectorVault",
    subtitle: "Distributed Vector Database",
    description:
      "Production-grade distributed vector database built from scratch in Go, featuring Raft consensus-based replication for strong consistency, HNSW indexing for approximate nearest-neighbor search, and horizontal sharding across nodes.",
    highlights: [
      "Raft-based replication targets 99.99% availability with zero data loss during simulated node failures.",
      "SIMD-optimized HNSW indexing with cosine similarity designed to achieve P99 < 5ms on 10M-vector datasets.",
    ],
    tech: ["Go", "Raft Consensus", "gRPC", "Docker", "Kubernetes", "Prometheus"],
    link: null,
    status: "in-development",
    category: "distributed-systems",
  },
] as const;

export const skillCategories = [
  {
    name: "Languages",
    icon: "code",
    skills: ["Python", "TypeScript", "Go", "Rust", "C++", "Java", "SQL"],
  },
  {
    name: "AI & ML",
    icon: "brain",
    skills: ["LangChain", "LangGraph", "PyTorch", "FAISS", "Milvus", "vLLM", "Hugging Face"],
  },
  {
    name: "Backend & Distributed",
    icon: "server",
    skills: ["FastAPI", "Django", "Flask", "Spring Boot", "Apache Kafka", "Microservices", "gRPC"],
  },
  {
    name: "Cloud & DevOps",
    icon: "cloud",
    skills: ["Docker", "Kubernetes", "AWS Lambda", "DynamoDB", "S3", "EC2", "CI/CD"],
  },
  {
    name: "Databases & Search",
    icon: "database",
    skills: ["PostgreSQL", "MongoDB", "Neo4j", "Elasticsearch", "Redis", "FAISS"],
  },
  {
    name: "Observability",
    icon: "activity",
    skills: ["LangFuse", "Grafana", "Prometheus", "OpenTelemetry"],
  },
] as const;
