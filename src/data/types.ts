export type AccentKey = "cobalt" | "cherry" | "sunflower" | "green" | "pink";

export interface NavItem {
  label: string;
  href: string;
}

export interface ProfileData {
  wordmark: string;
  fullName: string;
  domain: string;
  location: string;
  educationShort: string;
  degree: string;
  institution: string;
  graduationWindow: string;
  cgpa?: string;
  statusLabel: string;
  headline: string;
  intro: string;
  secondaryNote: string;
  focusTags: string[];
  currentlyExploring: string[];
  nav: NavItem[];
}

export interface ProjectLink {
  label: string;
  href: string;
  external: boolean;
}

export interface ProjectEvidence {
  label: string;
  value: string;
  context: string;
}

export interface ProjectMedia {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface ProjectItem {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  category: string;
  tagline: string;
  summary: string;
  description: string[];
  role?: string;
  timeframe?: string;
  team?: string;
  accent: AccentKey;
  stack: string[];
  highlights: string[];
  evidence?: ProjectEvidence[];
  honestyNote?: string;
  links: ProjectLink[];
  media?: ProjectMedia[];
  featured: boolean;
  diagramType?: "aerofleet" | "webhook" | "secureshare" | "phishshield" | "irrigocopter";
  recognition?: string;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  timeframe?: string;
  summary: string;
  details: string[];
  accent: AccentKey;
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  date?: string;
  note?: string;
  accent: AccentKey;
}

export interface OpenSourceItem {
  id: string;
  repository: string;
  title: string;
  number: string;
  status: "Open" | "Merged" | "Closed";
  date: string;
  summary: string;
  url: string;
}

export interface WritingItem {
  id: string;
  title: string;
  publication: string;
  date?: string;
  readTime?: string;
  summary: string;
  tags: string[];
  url: string;
}

export interface SocialLinkItem {
  id: string;
  label: string;
  handle: string;
  href: string;
  external: boolean;
  accent: AccentKey;
}
