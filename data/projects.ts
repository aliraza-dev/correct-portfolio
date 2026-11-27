import type { Project } from "@/types";

export const projects: Project[] = [
  {
    title: "Enterprise Telecom Portals",
    period: "Feb 2024 – Present",
    tagline: "B2B, B2C and internal HR web applications",
    description:
      "Architecting portals that let businesses manage subscribers, activate SIMs and generate leads on scalable cloud infrastructure.",
    stack: ["Nest.js", "React.js", "Tailwind CSS", "GCP", "GKE"],
  },
  {
    title: "Numuworld",
    period: "Jul 2022 – Dec 2023",
    tagline: "Social media influencer marketing tool",
    description:
      "Leveraged Redis on AWS with multiple worker nodes to consume high-throughput requests and process database transactions via Node.js events.",
    stack: ["Node.js", "Redis", "BullMQ", "AWS", "React.js"],
  },
  {
    title: "OrderGenie",
    period: "Mar 2021 – May 2021",
    tagline: "Automated inventory purchasing",
    description:
      "Engineered an automated web-crawler system that purchases inventory, using CloudWatch, Lambda and Laravel to trigger timed purchasing events on host websites.",
    stack: ["Laravel", "AWS Lambda", "CloudWatch"],
  },
  {
    title: "Enepath",
    period: "Oct 2020 – Jan 2021",
    tagline: "Real-time file-based communication",
    description:
      "Built a real-time, file-based communication system using Node, React, Socket.io, iNotify and Chokidar.",
    stack: ["Node.js", "React.js", "Socket.io", "iNotify", "Chokidar"],
  },
];
