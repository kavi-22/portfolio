import { Profile } from "@/types/portfolio";

export const PROFILE: Profile = {
  name: "Kaviyarasu C",
  role: "Associate Software Engineer (L1)",
  headline: "Full Stack Software Engineer | React, Next.js & Headless Commerce",
  introHeadline: "Building high-performance web applications, modern e-commerce experiences, and reliable software interfaces.",
  secondaryRole: "Associate Software Engineer at Arizon Digital",
  location: "Chennai, Tamil Nadu, India",
  email: "kavi22052004@gmail.com",
  availability: "Available for opportunities",
  bio: "Associate Software Engineer at Arizon Digital specialized in React, Next.js, and headless commerce architectures with BigCommerce Catalyst and Makeswift CMS. Experienced in building reusable UI systems, content-driven pages, and API integrations.",
  summary: "Associate Software Engineer (L1) at Arizon Digital with practical experience developing modern headless storefronts, scalable component systems, and high-performance web applications using Next.js, React, TypeScript, and BigCommerce Catalyst. Proven background in migrating legacy architectures, collaborating across engineering teams, and delivering production features. Recognized with the 'Rock Star Award' for consistent performance, ownership, and impactful contributions.",
  currentlyWorkingWith: [
    "Next.js 15",
    "React 19",
    "TypeScript",
    "Tailwind CSS",
    "BigCommerce Catalyst",
    "Makeswift CMS",
    "REST APIs"
  ],
  currentlyLearning: [
    "Full-Stack System Architecture",
    "Advanced Server Actions & Edge APIs",
    "Database Modeling & ORMs",
    "Containerization & CI/CD Pipelines"
  ],
  lookingFor: [
    "Software Engineer Roles",
    "Frontend & Full-Stack Opportunities",
    "Modern Web Application Teams",
    "High-Impact Engineering Roles"
  ],
  social: {
    github: "https://github.com/kavi-22",
    linkedin: "https://www.linkedin.com/in/kaviyarasu-c-bsc/",
    email: "mailto:kavi22052004@gmail.com",
    website: "https://portfolio-hazel-gamma-94.vercel.app/",
  },
  resumeUrl:
    process.env.NEXT_PUBLIC_RESUME_LINK ||
    process.env.RESUME_LINK ||
    "https://drive.google.com/file/d/11B0OPc5IV-ZqxioR1nTUr0jOaPT7RaFZ/view?usp=drivesdk",
  avatarUrl: "/profile.jpg",
  stats: {
    projectsBuilt: "3 Production Apps",
    yearsExperience: "1.6+ Years Experience",
    technologies: "15+ Technologies",
    currentRole: "Associate Software Engineer @ Arizon Digital",
  },
};
