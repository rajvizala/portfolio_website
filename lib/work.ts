export const work = [
  {
    id: "sign-motion-gpt", title: "SignMotionGPT", image: "sign",
    category: "Generative AI", tech: ["VQ-VAE", "Qwen3", "SMPL-X"],
    summary: "Turning written language into 3D signing motion.",
    source: "https://github.com/rajvizala/SignMotionGPT",
    story: [
      ["The problem", "A sentence is a sequence of words. A signing gesture is a continuous sequence of body poses. To generate one from the other, I needed a way for a language model to represent movement."],
      ["Encoding movement", "I used a vector-quantized autoencoder to compress sequences of SMPL-X poses into discrete motion tokens. Each token represents a learned pattern of movement."],
      ["From text to motion", "I trained Qwen3-0.6B to predict those tokens from written input. The motion decoder then turns the predicted sequence back into 3D poses. This makes it possible to inspect the generated movement for individual words and longer sentences."],
    ],
  },
  {
    id: "collegebot", title: "CollegeBot", image: "college",
    category: "Search & retrieval", tech: ["LangChain", "Zephyr-7B", "FAISS", "BM25", "Flask"],
    summary: "Answering student questions across 800+ university pages.",
    source: "https://github.com/rajvizala/CollegeBot",
    sourceLabel: "View reconstruction on GitHub",
    story: [
      ["About the code", "The results below come from the original CollegeBot. The public repository is an independent reconstruction in progress, starting with tests that check citations against fictional campus policies."],
      ["The problem", "University information was scattered across more than 800 web pages. Students had to know where to look, and support staff repeatedly answered similar questions."],
      ["Finding the right passage", "I built the pipeline from web ingestion to the question-answering API. FAISS finds passages with similar meanings, while BM25 picks up exact terms such as course names. Reranking the combined results raised answer precision from 68% to 82%."],
      ["Faster answers", "I cached repeated requests in memory and optimized the API. Average response time fell from six seconds to three, and manual support tickets dropped by an estimated 40%."],
    ],
  },
  {
    id: "speculative-decoding", title: "Speculative Decoding", image: "decode",
    category: "Inference performance", tech: ["GPT-2", "DistilGPT-2", "Tesla T4"],
    summary: "Testing when a smaller draft model can speed up generation.",
    source: "https://github.com/rajvizala/SpeculativeDecodingBenchmark",
    story: [
      ["The question", "Can a smaller model propose enough useful tokens to offset the cost of checking its guesses? I benchmarked DistilGPT-2 as a draft model and GPT-2 as the verifier."],
      ["The benchmark", "I compared speculative decoding with greedy decoding on two Tesla T4 GPUs, generating 100 tokens for each of ten prompts. I varied how many tokens the smaller model proposed at a time."],
      ["Where speed peaked", "With two draft tokens, throughput rose from 102.47 to 131.38 tokens per second, a 1.28× speedup. With eight, the gain fell to 1.02×. In this test, short proposals gave the best return."],
    ],
  },
  {
    id: "smart-library", title: "Smart Library Assistant", image: "library",
    category: "Full-stack development", tech: ["Django", "SQLite", "Flutter", "Snips NLU"],
    summary: "Voice search and personalized recommendations for a library of 500+ books.",
    source: "https://github.com/rajvizala/Smart-Library-Assistant-and-Management-System",
    story: [
      ["The idea", "A reader might know an exact title, want something similar to a favorite book, or prefer to ask aloud. I worked on a mobile library assistant that supports all three ways of searching."],
      ["Behind the app", "I led development of the Django REST backend for a Flutter client. It handles authentication, circulation transactions, and a SQLite catalog of more than 500 books."],
      ["Helping readers discover books", "I used TF-IDF to compare books by their content and recommend related titles. Natural language processing connects spoken requests to catalog searches."],
    ],
  },
] as const;
export type Project = (typeof work)[number];
