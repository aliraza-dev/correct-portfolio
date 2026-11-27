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
    "I architect and ship scalable full-stack applications with NestJS, React and cloud infrastructure on AWS and GCP.",
  summary: [
    "Managing Consultant and Digital Architect with over 8 years of experience architecting and deploying scalable full-stack applications using NestJS, React, and robust cloud infrastructure on AWS and GCP.",
    "I have a track record of spearheading full-lifecycle development, directing concurrent enterprise projects, and modernizing system architecture with advanced observability tools. I work in Agile teams, build CI/CD pipelines, and align technical solutions with business objectives.",
  ],
  metaDescription:
    "Ali Raza — Managing Consultant and Digital Architect with 8+ years building scalable full-stack applications with NestJS, React, AWS and GCP.",
} as const;

export const navItems: NavItem[] = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export const stats: Stat[] = [
  { value: 8, suffix: "+", label: "Years of experience" },
  { value: 8, label: "Concurrent projects led" },
  { value: 5, label: "Companies" },
  { value: "AWS", label: "Certified Developer" },
];

export const focusAreas: Focus[] = [
  {
    icon: "layers",
    title: "Full-stack architecture",
    text: "B2B, B2C and internal portals built end to end with Nest.js, React and Next.js, from data model and auth layers to the UI.",
  },
  {
    icon: "cloud",
    title: "Cloud & DevOps",
    text: "AWS and GCP workloads on Lambda, EC2, GKE and Cloud Run, containerized with Docker and Kubernetes and released through CI/CD.",
  },
  {
    icon: "activity",
    title: "Observability",
    text: "Monitoring pipelines with native GCP tooling, Prometheus, Grafana and OpenTelemetry that shorten fault resolution times.",
  },
  {
    icon: "users",
    title: "Technical leadership",
    text: "Leading teams across concurrent projects: solutioning with clients, code reviews, mentoring, and delivery against tight deadlines.",
  },
];
