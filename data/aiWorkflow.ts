export interface AiToolItem {
  name: string;
  category: "assistants" | "platforms";
  role: string;
  usage: string;
}

export interface AiWorkflowApplication {
  id: string;
  title: string;
  description: string;
}

export const AI_CODING_ASSISTANTS: AiToolItem[] = [
  {
    name: "Cursor",
    category: "assistants",
    role: "AI-native IDE",
    usage: "Multi-file editing, codebase context queries, and rapid TypeScript refactoring.",
  },
  {
    name: "OpenAI Codex",
    category: "assistants",
    role: "Coding agent",
    usage: "Automated task execution, code generation, and repository-level verification.",
  },
  {
    name: "Claude Code",
    category: "assistants",
    role: "Terminal coding agent",
    usage: "Deep codebase exploration, architectural reasoning, and structured refactors.",
  },
  {
    name: "GitHub Copilot",
    category: "assistants",
    role: "Inline assistant",
    usage: "Context-aware autocompletion, boilerplate reduction, and test scaffolding.",
  },
];

export const AI_DEVELOPMENT_PLATFORMS: AiToolItem[] = [
  {
    name: "Google Antigravity",
    category: "platforms",
    role: "Agentic development workspace",
    usage: "Multi-agent feature planning, incremental implementation, and automated build checks.",
  },
  {
    name: "Gemini",
    category: "platforms",
    role: "Reasoning & analysis platform",
    usage: "Architecture review, debugging hypotheses, and technical documentation drafting.",
  },
  {
    name: "ChatGPT",
    category: "platforms",
    role: "Engineering companion",
    usage: "Problem decomposition, edge-case analysis, and API design validation.",
  },
  {
    name: "Claude",
    category: "platforms",
    role: "Code & architecture analysis",
    usage: "Long-context code review, refactoring strategies, and clear technical writing.",
  },
];

export const AI_WORKFLOW_APPLICATIONS: AiWorkflowApplication[] = [
  {
    id: "codebase-analysis",
    title: "Codebase analysis",
    description: "Mapping unfamiliar repositories, tracing component data flows, and spotting tightly coupled modules before making changes.",
  },
  {
    id: "architecture-planning",
    title: "Architecture planning",
    description: "Evaluating component boundaries, state placement, and data schemas before writing implementation code.",
  },
  {
    id: "code-generation",
    title: "Code generation",
    description: "Scaffolding typed React components, utility functions, and repetitive configuration while reviewing every line for correctness.",
  },
  {
    id: "debugging",
    title: "Debugging",
    description: "Isolating root causes from stack traces, hydration mismatches, and API edge cases faster.",
  },
  {
    id: "code-review",
    title: "Code review",
    description: "Checking diffs for accessibility gaps, missing error handling, type safety, and unintended regressions.",
  },
  {
    id: "refactoring",
    title: "Refactoring",
    description: "Extracting shared helpers, simplifying conditionals, and modernizing legacy patterns incrementally.",
  },
  {
    id: "documentation",
    title: "Documentation",
    description: "Generating concise JSDoc comments, architecture notes, and clear PR summaries alongside code updates.",
  },
  {
    id: "multi-agent",
    title: "Multi-agent development workflows",
    description: "Coordinating specialized audit, implementation, and verification steps in structured engineering pipelines.",
  },
];
