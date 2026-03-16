"use client";

import { motion } from "framer-motion";
import { skillCategories } from "@/lib/data";

const row1 = [
  "Python",
  "TypeScript",
  "Go",
  "Rust",
  "C++",
  "Java",
  "SQL",
  "LangChain",
  "LangGraph",
  "PyTorch",
  "Hugging Face",
  "FAISS",
  "vLLM",
];

const row2 = [
  "FastAPI",
  "Django",
  "Flask",
  "Apache Kafka",
  "Docker",
  "Kubernetes",
  "AWS",
  "PostgreSQL",
  "MongoDB",
  "Neo4j",
  "Elasticsearch",
  "Redis",
  "LangFuse",
  "Grafana",
  "Prometheus",
];

function MarqueeRow({
  items,
  direction,
}: {
  items: string[];
  direction: "left" | "right";
}) {
  const doubled = [...items, ...items];
  return (
    <div className="overflow-hidden py-2">
      <div
        className={`flex gap-0 whitespace-nowrap ${
          direction === "left" ? "marquee-left" : "marquee-right"
        }`}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            className="label inline-flex shrink-0 items-center text-[var(--fg-2)]"
          >
            <span className="px-5 transition-colors hover:text-[var(--orange)]">
              {item}
            </span>
            <span className="text-[var(--border)]">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 py-24">
      {/* Header inside padded container */}
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mb-14 border-b border-[var(--border)] pb-6"
        >
          <span className="label mb-2 block text-[var(--fg-2)]">Toolkit</span>
          <h2 className="text-3xl font-extrabold tracking-tight text-[var(--fg)] sm:text-4xl lg:text-5xl">
            Skills
          </h2>
        </motion.div>
      </div>

      {/* Full-width marquees */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-16 space-y-1 border-t border-b border-[var(--border)] py-5"
      >
        <MarqueeRow items={row1} direction="left" />
        <MarqueeRow items={row2} direction="right" />
      </motion.div>

      {/* Detailed category grid */}
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.06 }}
              className="border border-[var(--border)] p-5 transition-colors hover:border-[var(--orange)]/30"
            >
              <span className="label mb-3 block text-[var(--orange)]">
                {cat.name}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="mono rounded bg-[var(--border)] px-2 py-1 text-[0.68rem] text-[var(--fg-2)]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
