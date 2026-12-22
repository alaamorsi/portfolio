import type { Shot } from "./types";

export const phone = (file: string, alt: string): Shot => ({ src: `/work/${file}.webp`, alt, shape: "phone" });
export const desktop = (file: string, alt: string): Shot => ({ src: `/work/${file}.webp`, alt, shape: "desktop" });
export const github = (repo: string) => ({ label: "Code on GitHub", href: `https://github.com/alaamorsi/${repo}` });
