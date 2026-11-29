import { SkillCategory } from "@/types/portfolio";

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend Engineering",
    description:
      "Building responsive, accessible user interfaces and modular component architectures with modern React and Next.js.",
    skills: [
      { name: "HTML5", category: "frontend", description: "Semantic markup and accessible document structure", highlight: true },
      { name: "CSS3", category: "frontend", description: "Modern layouts with Flexbox, CSS Grid, and responsive styling" },
      { name: "JavaScript", category: "frontend", description: "ES6+ syntax, asynchronous patterns, and browser APIs", highlight: true },
      { name: "TypeScript", category: "frontend", description: "Strict type safety, interfaces, and maintainable contracts", highlight: true },
      { name: "React.js", category: "frontend", description: "Component architecture, hooks, state, and context", highlight: true },
      { name: "Next.js", category: "frontend", description: "App Router, server rendering, and full-stack routes", highlight: true },
      { name: "Tailwind CSS", category: "frontend", description: "Utility-first design systems and themeable styling", highlight: true },
    ],
  },
  {
    id: "backend",
    title: "Backend Engineering",
    description:
      "Designing and integrating server-side APIs, service workflows, and secure access controls.",
    skills: [
      { name: "Node.js", category: "backend", description: "Server-side JavaScript runtime and API handlers", highlight: true },
      { name: "REST APIs", category: "backend", description: "Endpoint design, validation, and structured JSON contracts", highlight: true },
      { name: "API Integration", category: "backend", description: "Connecting storefronts and web apps with external services", highlight: true },
      { name: "Authentication", category: "backend", description: "Session handling and verified user identity flows" },
      { name: "Authorization", category: "backend", description: "Role and access-control checks across protected endpoints" },
    ],
  },
  {
    id: "databases",
    title: "Database and Data Management",
    description:
      "Relational data modeling and caching workflows supporting full-stack applications.",
    skills: [
      { name: "MySQL", category: "databases", description: "Relational schemas, structured queries, and data integrity", highlight: true },
      { name: "Redis", category: "databases", description: "In-memory caching and fast key-value data access" },
    ],
  },
  {
    id: "ecommerce",
    title: "E-Commerce and CMS",
    description:
      "Delivering composable storefronts, CMS-driven landing experiences, and commerce platform integrations.",
    skills: [
      { name: "BigCommerce", category: "ecommerce", description: "Storefront architecture, catalog, and checkout workflows", highlight: true },
      { name: "BigCommerce Catalyst", category: "ecommerce", description: "Composable Next.js storefront framework", highlight: true },
      { name: "Shopify", category: "ecommerce", description: "E-commerce platform concepts and storefront customization" },
      { name: "Makeswift", category: "ecommerce", description: "Visual CMS integration for dynamic marketing pages", highlight: true },
      { name: "Headless Commerce", category: "ecommerce", description: "Decoupled frontend and API-driven commerce experiences", highlight: true },
      { name: "Shopware", category: "ecommerce", description: "E-commerce platform familiarity and storefront workflows" },
    ],
  },
  {
    id: "infrastructure",
    title: "Development and Infrastructure",
    description:
      "Version control, package management, and deployment workflows for reliable delivery.",
    skills: [
      { name: "Git", category: "infrastructure", description: "Branching, history management, and collaborative workflows", highlight: true },
      { name: "GitHub", category: "infrastructure", description: "Pull requests, code reviews, and repository management", highlight: true },
      { name: "pnpm", category: "infrastructure", description: "Fast, deterministic workspace dependency management" },
      { name: "Vercel", category: "infrastructure", description: "Production deployments, previews, and edge hosting", highlight: true },
    ],
  },
];
