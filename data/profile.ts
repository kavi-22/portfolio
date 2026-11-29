import { Profile } from "@/types/portfolio";
import { EXPERIENCES } from "@/data/experience";
import { getDynamicExperienceLabel } from "@/lib/experience";

export const PROFILE: Profile = {
  name: "Kaviyarasu C",
  role: "Software Developer",
  headline: "Software Developer | E-Commerce & Web Development | Full Stack Engineering",
  introHeadline: "Building reliable software applications, e-commerce solutions, and full-stack web experiences.",
  secondaryRole: "Software Developer at Arizon Digital",
  location: "Chennai, Tamil Nadu, India",
  email: "kavi22052004@gmail.com",
  availability: "Available for opportunities",
  bio: "Software Developer at Arizon Digital working across software development, e-commerce solutions, and modern web applications with Next.js, React.js, TypeScript, Node.js, and headless commerce platforms.",
  summary: "Software Developer at Arizon Digital with hands-on experience across software development, e-commerce platforms, and full-stack web applications. I work with Next.js, React.js, TypeScript, Node.js, REST APIs, MySQL, Redis, and headless commerce systems including BigCommerce Catalyst and Makeswift. Recognized with the 'Rock Star Award' for consistent ownership and dependable delivery.",
  currentlyWorkingWith: [
    "Next.js",
    "React.js",
    "TypeScript",
    "Tailwind CSS",
    "BigCommerce Catalyst",
    "Makeswift",
    "Node.js",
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
    yearsExperience: getDynamicExperienceLabel(EXPERIENCES),
    technologies: "15+ Technologies",
    currentRole: "Software Developer @ Arizon Digital",
  },
};
