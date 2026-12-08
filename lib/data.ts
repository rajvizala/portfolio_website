export const personal = {
  name: "Rajvi Zala",
  location: "United States",
  phone: "716-730-9620",
  email: "rajvisinhzala@gmail.com",
  linkedin: "https://www.linkedin.com/in/rajvizala/",
  github: "https://github.com/rajvizala",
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
    company: "Amazon Web Services",
    role: "Solutions Architect",
    dateRange: "Sep 2026 — Present",
    story: null,
  },
  {
    company: "Dassault Systèmes",
    role: "AI Software Engineer · Internship",
    dateRange: "Jun 2026 — Sep 2026",
    story: null,
  },
  {
    company: "University at Buffalo",
    role: "Research Assistant",
    dateRange: "Feb 2026 — May 2026",
    story: "I built PyTorch pipelines to generate motion for 3D characters in children’s learning software. I trained a VQ-VAE to encode motion as tokens, then fine-tuned a transformer to predict how the character would move next.",
  },
  {
    company: "DTG",
    role: "AI Engineering Intern",
    dateRange: "May 2025 — Oct 2025",
    story: "I built a distributed cache for language model requests. Based on cache hits, we estimated a 55–60% reduction in inference costs. I also built a Neo4j personalization service and tracked latency and token usage with Langfuse and Grafana.",
  },
  {
    company: "Turabit LLC",
    role: "Junior Software Engineer – NLP",
    dateRange: "Jan 2024 — Jul 2024",
    story: "I built a named entity recognition service with DistilBERT and reduced GPU requirements for Mistral and Mixtral deployments by 40%. I also used LangGraph to handle failures in multi-step workflows.",
  },
  {
    company: "Turabit LLC",
    role: "NLP Intern",
    dateRange: "Aug 2023 — Dec 2023",
    story: "I built a rate-limited web ingestion service for retrieval systems. Changes to indexing and sharding in Elasticsearch and Milvus reduced retrieval latency by 20%.",
  },
] as const;

export const skillCategories = [
  {
    name: "Languages",
    skills: ["Python", "C++", "C", "Java", "SQL", "TypeScript", "Go", "Rust"],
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
      "REST APIs",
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
      "FAISS",
    ],
  },
  {
    name: "AI & Observability",
    skills: ["LangFuse", "Grafana", "LangChain", "LangGraph"],
  },
] as const;
