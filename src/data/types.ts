export const filters = ["All", "Live", "Firebase", "Offline"] as const;
export type Filter = (typeof filters)[number];

export type Shot = {
  src: string;
  alt: string;
  /** Phone screens are 390 x 844, desktop screens 1280 x 800. */
  shape: "phone" | "desktop";
};

/** The poster shows first. Hovering or focusing the card brings in the preview. */
export type Media = { poster: Shot; preview: Shot };

export type Project = {
  slug: string;
  title: string;
  year: string;
  context: string;
  tags: Exclude<Filter, "All">[];
  tagline: string;
  brief: string;
  role: string;
  built: string[];
  stack: string[];
  media: Media;
  frames: Shot[];
  /** Shown under the screens, so nobody mistakes what they are looking at. */
  framesNote: string;
  compare?: { before: Shot; after: Shot; labels: [string, string] };
  links: { label: string; href: string }[];
};
