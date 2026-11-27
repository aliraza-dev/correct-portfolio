import type { Project } from "@/types";

export const projects: Project[] = [
  {
    title: "Salam Telecom",
    context: "Feb 2024 – Present",
    tagline: "B2B, B2C, dealer and internal HR web applications",
    description:
      "Designing portals that businesses use to manage subscribers, activate SIMs and generate leads, and that dealers use to onboard customers.",
    stack: ["NestJS", "React", "Tailwind CSS", "GCP", "GKE"],
  },
  {
    title: "Telecom Customer Chatbot",
    context: "Systems Limited",
    tagline: "Gemini 3.5 Flash chatbot for a telecom operator",
    description:
      "Lets customers sign up, get plan suggestions, buy plans and view their details. Built on a NestJS backend that pulls live data from existing APIs, with prompts and guardrails that keep conversations on topic.",
    stack: ["Gemini", "NestJS", "Prompt engineering", "LLM guardrails"],
  },
  {
    title: "PilateWorks",
    context: "KNKIT",
    tagline: "Pilates session booking platform",
    description:
      "Built end to end: clients book Pilates sessions with their instructors, with calendar sync, reminders, payments and class credits.",
    stack: ["React", "Node.js", "Express"],
    link: { label: "pilates.com.sg", href: "https://pilates.com.sg" },
  },
];
