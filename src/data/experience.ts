import { ExperienceItem } from "./types";

export const experiences: ExperienceItem[] = [
  {
    id: "coptercode",
    organization: "CopterCode",
    role: "Backend Development Internship",
    timeframe: "Summer 2026",
    summary:
      "Contributed to backend development on Accordify, CopterCode’s AI contract generation and document intelligence platform.",
    details: [
      "Worked on application services with NestJS and authentication infrastructure using Supabase Auth.",
      "Supported contract-generation backend workflows in a production web product.",
      "Recognized as Outstanding Summer Intern (July 2026).",
    ],
    accent: "pink",
  },
  {
    id: "npcil",
    organization: "NPCIL",
    role: "In-Plant Training",
    timeframe: "12 days",
    summary:
      "Completed a 12-day in-plant training program with Nuclear Power Corporation of India Limited.",
    details: [
      "Exposure to large-scale engineering operations and safety-critical infrastructure.",
    ],
    accent: "cobalt",
  },
];
