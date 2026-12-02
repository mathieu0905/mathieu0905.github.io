export type PaperTag =
  | "LLM Security"
  | "Program Repair"
  | "Static Analysis"
  | "Performance"
  | "Survey"
  | "Code Agents"
  | "Vision"
  | "Misc";

export type PaperStatus = "accepted" | "manuscript";

export interface Paper {
  id: string;
  title: string;
  venue?: string;
  year?: number;
  acceptedYear?: number; // year the paper was accepted (for year-in-review)
  authors?: string[];
  tags?: PaperTag[];
  status: PaperStatus;
  abstract?: string; // short intro for non-accepted items
  pdfFile?: string; // only used for accepted items, under `public/papers/`
}

function titleFromFilename(pdfFile: string) {
  const base = pdfFile.replace(/\.pdf$/i, "");
  const normalized = base
    .replace(/^_+/, "")
    .replace(/__+/g, " ")
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const withAcronyms = normalized
    .replace(/\bllm\b/gi, "LLM")
    .replace(/\btosem\b/gi, "TOSEM")
    .replace(/\bicse\b/gi, "ICSE")
    .replace(/\bfse\b/gi, "FSE")
    .replace(/\bscis\b/gi, "SCIS")
    .replace(/\bopenharmony\b/gi, "OpenHarmony");

  return withAcronyms
    .split(" ")
    .map((word) => {
      if (/^(LLM|TOSEM|ICSE|FSE|SCIS|OpenHarmony)$/i.test(word)) return word;
      if (/^\d{4}$/.test(word)) return word;
      return word.slice(0, 1).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(" ");
}

export const papers: Paper[] = [
  {
    id: "swe-openharmony-aaai-2027",
    title: "SWE-OpenHarmony: Benchmarking AI Coding Agents for Implementing OpenHarmony Apps",
    venue: "AAAI",
    year: 2027,
    acceptedYear: 2026,
    tags: ["Code Agents"],
    status: "accepted",
    pdfFile: "swe-openharmony-preprint.pdf",
  },
  {
    id: "run-less-issta-2026",
    title: "To Run or Not to Run: Analyzing the Cost-Effectiveness of Code Execution in LLM-Based Program Repair",
    venue: "ISSTA",
    year: 2026,
    acceptedYear: 2026,
    authors: ["Zhihao Lin*", "Junhua Zhu*", "Mingyi Zhou", "Xin Wang", "Zhensu Sun", "Renyu Yang", "David Lo", "Li Li"],
    tags: ["Program Repair", "Code Agents"],
    status: "accepted",
    abstract: "An empirical study of execution behavior in LLM-based program repair, showing when generate-run-revise loops pay off and when execution costs dominate.",
    pdfFile: "issta2026-to-run-or-not-to-run.pdf",
  },
  {
    id: "codeanchor-issta-2026",
    title: "How Much Static Structure Do Code Agents Need? A Study of Deterministic Anchoring",
    venue: "ISSTA",
    year: 2026,
    acceptedYear: 2026,
    authors: ["Zhihao Lin", "Mingyi Zhou", "Yizhuo Yang", "Li Li"],
    tags: ["Static Analysis", "Code Agents"],
    status: "accepted",
    abstract: "Studies deterministic anchoring: injecting lightweight static structure into code-agent navigation to make localization and trajectories more disciplined and reproducible.",
    pdfFile: "issta2026-codeanchor.pdf",
  },
  {
    id: "phantom-rendering-fse-2026",
    title: "Phantom Rendering Detection: Identifying and Analyzing Unnecessary UI Computations",
    venue: "FSE",
    year: 2026,
    acceptedYear: 2025,
    authors: ["Zhihao Lin", "Mingyi Zhou", "Bo Sun", "Han Hu", "Gang Fan", "Li Li"],
    tags: ["Performance"],
    status: "accepted",
    pdfFile: "hapray_fse.pdf",
  },
  {
    id: "maze-breaker-icse-2026",
    title: "MazeBreaker: Multi-Agent Reinforcement Learning for Dynamic Jailbreaking of LLM Security Defenses",
    venue: "ICSE",
    year: 2026,
    acceptedYear: 2025,
    authors: ["Zhihao Lin", "Wei Ma", "Mingyi Zhou", "Yanjie Zhao", "Haoyu Wang", "Yang Liu", "Jun Wang", "Li Li"],
    tags: ["LLM Security"],
    status: "accepted",
    pdfFile: "ICSE_2026.pdf",
  },
  {
    id: "haprepair-fse-industry-2025",
    title: "HapRepair: Learn to Repair OpenHarmony Apps",
    venue: "FSE Industry",
    year: 2025,
    acceptedYear: 2025,
    authors: ["Zhihao Lin", "Mingyi Zhou", "Wei Ma", "Chi Chen", "Yun Yang", "Jun Wang", "Chunming Hu", "Li Li"],
    tags: ["Program Repair", "Static Analysis"],
    status: "accepted",
    pdfFile: "https://doi.org/10.1145/3696630.3728556",
  },
  {
    id: "codebridge-emse-2026",
    title: "Effective Fine-tuning for Low-resource Languages: A Case Study of Cangjie",
    venue: "EMSE",
    year: 2026,
    acceptedYear: 2025,
    authors: ["Zhihao Lin", "Zhaofeng Liu", "Mingyi Zhou", "Zihan Huang", "Chi Chen", "Wei Ma", "Li Li"],
    tags: ["Misc"],
    status: "accepted",
    pdfFile: "https://link.springer.com/article/10.1007/s10664-026-10878-4",
  },
  {
    id: "open-source-ai-se-tools",
    title: "Open-Source AI-based SE Tools: Opportunities and Challenges of Collaborative Software Learning",
    venue: "TOSEM",
    year: 2024,
    acceptedYear: 2024,
    authors: ["Zhihao Lin", "Wei Ma", "Tao Lin", "Yaowen Zheng", "Jingquan Ge", "Jun Wang", "Jacques Klein", "Tegawende Bissyande", "Yang Liu", "Li Li"],
    tags: ["Survey"],
    status: "accepted",
    pdfFile: "fse_2030.pdf",
  },
  {
    id: "llm-code-syntax-semantics",
    title: "Exploring Code Analysis: Zero-Shot Insights on Syntax and Semantics with LLMs",
    venue: "TOSEM",
    year: 2026,
    acceptedYear: 2026,
    authors: ["Wei Ma*", "Zhihao Lin*", "Shangqing Liu", "Qiang Hu", "Ye Liu", "Wenhan Wang", "Cen Zhang", "Liming Nie", "Li Li", "Yang Liu", "Lingxiao Jiang"],
    tags: ["Static Analysis"],
    status: "accepted",
    pdfFile: "https://dl.acm.org/doi/epdf/10.1145/3818607",
  },
  {
    id: "openharmony-bench-arxiv-2026",
    title: "OpenHarmony Bench: Evaluating LLMs and Coding Agents on OpenHarmony App Development",
    venue: "Technical Report",
    year: 2026,
    authors: ["Li Li", "Han Hu", "Tianjian Zhang", "Xin Peng", "Fangzhu Mao", "Qingyu Zhang", "Xiaoheng Xie", "Zhongmin Tang", "Zhihao Lin", "Haolin Ruan", "Miaomiao Dong", "Liuchuan Zhu", "Yue Li", "Chi Chen", "Wenkang Zhong", "Mingfei Zhang", "Yang Yu", "Bo Sun", "Chaorui Zhang", "Weixi Zhang", "Wei Han", "Bo Bai", "Kui Liu", "Gang Fan", "Siru Liu", "Jiaqian Zhou", "Jiali Sun", "Yunbiao Dong", "Wenhao Zhong", "Yunhong Xu"],
    tags: ["Code Agents"],
    status: "manuscript",
    abstract: "An app-level benchmark for OpenHarmony ArkTS development that evaluates whether coding agents can turn feature requests, structured specifications, and bug reports into buildable applications with correct end-to-end behavior.",
    pdfFile: "https://arxiv.org/abs/2608.16022",
  },
  {
    id: "reporescue-arxiv-2026",
    title: "RepoRescue: An Empirical Study of LLM Agents on Whole-Repository Compatibility Rescue",
    authors: ["Zhihao Lin", "Mingyi Zhou", "Zhensu Sun", "Yizhuo Yang", "Renyu Yang", "David Lo", "Li Li"],
    tags: ["Program Repair", "Code Agents"],
    status: "manuscript",
    abstract: "Studies whether deployed LLM agents can rescue old repositories broken by runtime and dependency drift, with source-only auditing, runtime blocking, and realistic-use validation.",
    pdfFile: "https://arxiv.org/abs/2607.01213",
  },
  {
    id: "atomiccommitbench-arxiv-2026",
    title: "AtomicCommitBench: Can Coding Agents Reconstruct Commit Histories from Squashed Patches?",
    authors: ["Zhihao Lin", "Mingyi Zhou", "Li Li"],
    tags: ["Code Agents"],
    status: "manuscript",
    abstract: "Benchmarks whether coding agents can reconstruct replayable, reviewable commit histories from squashed patches, measuring replay validity, human-aligned grouping, and selective-revert failure containment.",
    pdfFile: "https://arxiv.org/abs/2607.03332",
  },
  {
    id: "eager-parallel-execution",
    title: "Executing as You Generate: Hiding Execution Latency in LLM Code Generation",
    authors: ["Zhensu Sun*", "Zhihao Lin*", "Zhi Chen", "Chengran Yang", "Mingyi Zhou", "Li Li", "David Lo"],
    status: "manuscript",
    abstract: "Proposes EAGER, a parallel execution paradigm for LLM code generation that overlaps code generation and execution, reducing end-to-end latency by up to 55%.",
    pdfFile: "2604.00491v1.pdf",
  },
];

export const acceptedPapers = papers.filter((paper) => paper.status === "accepted");
export const manuscriptPapers = papers.filter((paper) => paper.status === "manuscript");

export const acceptedPapers2025 = acceptedPapers.filter((paper) => paper.acceptedYear === 2025);
export const acceptedPapers2026 = acceptedPapers.filter((paper) => paper.acceptedYear === 2026);
