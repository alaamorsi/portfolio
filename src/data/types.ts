export type AudienceView = "client" | "technical";

export const techFilters = ["All", "Live", "React Native", "Flutter", "Real-Time", "Offline"] as const;
export type TechFilter = (typeof techFilters)[number];

export type Shot = {
  src: string;
  alt: string;
  /** Phone screens are 390 x 844, desktop screens 1280 x 800. */
  shape: "phone" | "desktop";
};

/** The poster shows first. Hovering or focusing the card brings in the preview. */
export type Media = { poster: Shot; preview: Shot };

export type ProjectLink = {
  label: string;
  href: string;
  kind?: "store" | "web" | "code";
};

export type Project = {
  slug: string;
  title: string;
  year: string;
  context: string;
  role: string;
  featured?: boolean;
  client: {
    category: string;
    tagline: string;
    brief: string;
    outcomes: string[];
    highlightMetric?: string;
    interactiveBadge?: string;
  };
  technical: {
    tags: Exclude<TechFilter, "All">[];
    architecture: string;
    summary: string;
    built: string[];
    stack: string[];
  };
  media?: Media;
  interactiveCard?: "linqup-nfc";
  frames: Shot[];
  /** Shown under the screens, so nobody mistakes what they are looking at. */
  framesNote: string;
  compare?: { before: Shot; after: Shot; labels: [string, string] };
  links: ProjectLink[];
};

export type ProofLink = { label: string } & ({ slug: string } | { href: string });

export type StatItem = {
  value: string;
  label: string;
};

export interface ClientService {
  number: string;
  title: string;
  summary: string;
  whatYouGet: string[];
  bestFor: string;
  proof: ProofLink;
}

export interface ProcessStep {
  number: string;
  title: string;
  detail: string;
  note: string;
}

export interface WhyPoint {
  title: string;
  detail: string;
}

export interface TechCapability {
  title: string;
  detail: string;
  pipeline: string[];
  tools: string[];
  proof: ProofLink;
}

export interface SkillGroup {
  category: string;
  subtitle: string;
  items: string[];
}

export interface OpenSourceRepo {
  name: string;
  context: string;
  description: string;
  stack: string[];
  href?: string;
  note?: string;
}
