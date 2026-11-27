import type { Focus, NavItem, Stat } from "@/types";

export const siteUrl = "https://mraliraza.vercel.app";

export const profile = {
  name: "Ali Raza",
  initials: "AR",
  title: "Managing Consultant · Digital Architect",
  location: "Islamabad, Pakistan",
  email: "alirazadev1@gmail.com",
  linkedin: "https://www.linkedin.com/in/mr-aliraza/",
  github: "https://github.com/aliraza-dev",
  roles: [
    "Digital Architect",
    "Full-Stack Engineer",
    "Cloud & DevOps Practitioner",
  ],
  tagline:
    "I design and ship full-stack applications with NestJS, React and cloud infrastructure on GCP and AWS, and build AI features with Gemini.",
  summary: [
    "Managing Consultant and Digital Architect with 10+ years of experience designing and deploying full-stack applications with NestJS, React and cloud infrastructure on GCP and AWS.",
    "I lead full-lifecycle delivery across concurrent enterprise projects, build AI features with Gemini, and modernize systems with observability and CI/CD. I am experienced in Agile delivery and in aligning technical solutions with business goals.",
  ],
  metaDescription:
    "Ali Raza — Managing Consultant and Digital Architect with 10+ years building full-stack applications with NestJS, React, GCP and AWS.",
} as const;

export const navItems: NavItem[] = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export const stats: Stat[] = [
  { value: 10, suffix: "+", label: "Years of experience" },
  { value: 8, label: "Concurrent projects led" },
  { value: 5, label: "Companies" },
  { value: "AWS", label: "Certified Developer" },
];

export const focusAreas: Focus[] = [
  {
    icon: "layers",
    title: "Full-stack architecture",
    text: "B2B, B2C, dealer and internal portals built end to end with NestJS, React and Next.js, from data model and auth layers to the UI.",
  },
  {
    icon: "cloud",
    title: "Cloud, DevOps & observability",
    text: "GCP and AWS workloads on GKE and Cloud Run, shipped through GitLab CI and ArgoCD, with logs, metrics and traces in one place.",
  },
  {
    icon: "sparkles",
    title: "AI features",
    text: "Customer-facing chatbots on Gemini and Vertex AI, with the prompts and guardrails that keep conversations on topic.",
  },
  {
    icon: "users",
    title: "Technical leadership",
    text: "Leading teams across concurrent projects: solutioning with clients, code reviews, mentoring, and delivery against tight deadlines.",
  },
];
