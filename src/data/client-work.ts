import { phone } from "./shots";
import type { Project } from "./types";

const home = phone("maat-home", "Maat Stays website: home page");
const listing = phone("maat-listing", "Maat Stays website: a townhouse in El Gouna");

export const clientWork: Project[] = [
  {
    slug: "maat-stays",
    title: "Maat Stays",
    year: "2025–now",
    context: "Maat · Cairo",
    role: "Mobile & Frontend Developer",
    featured: true,
    client: {
      category: "Travel & Bookings · Web, iOS & Android",
      tagline: "One booking platform for guests, hosts, and operations — across web, iOS, and Android.",
      brief:
        "Maat Stays lets travelers discover, message hosts, and book homes across Egypt while giving hosts and admins dedicated tools to manage properties. Built in one unified platform powering web and mobile with trusted local and international payments, identity checks, and map discovery.",
      outcomes: [
        "Unified guest, host, and admin experience shipped across Web, iOS, and Android from a single monorepo",
        "Seamless checkout supporting both Stripe and Paymob payments, plus Didit identity verification and Google Maps discovery",
        "Real-time communication via Agora, fast on-device caching, and multi-language support",
      ],
      highlightMetric: "Web, iOS & Android · Live",
    },
    technical: {
      tags: ["Live", "React Native", "Real-Time", "Offline"],
      architecture: "Nx · pnpm Monorepo · React 19 · React Native (Expo Router) · TypeScript",
      summary:
        "Multi-app monorepo uniting React 19 micro-frontends (@maat/shell, @maat/guest, @maat/host, @maat/admin via Vite Module Federation) with a React Native + Expo Router mobile app, shared store packages, and OpenAPI-validated services.",
      built: [
        "Engineered inside an Nx + pnpm monorepo sharing workspace packages (store, i18n, feature flags) across React 19 micro-frontends (Vite + Module Federation) and React Native (Expo Router, TypeScript)",
        "Integrated native & commerce services: Stripe & Paymob payments, Agora real-time audio/video, Didit identity verification (KYC), Google Maps, and high-speed MMKV local storage",
        "Maintained quality with OpenAPI/Spectral contract validation, custom ESLint configs, Knip dead-code analysis, and native TypeScript unit tests",
      ],
      stack: [
        "TypeScript",
        "React 19",
        "React Native",
        "Expo Router",
        "Nx",
        "pnpm",
        "Vite",
        "Module Federation",
        "MMKV",
        "Stripe",
        "Paymob",
        "Agora",
        "Didit KYC",
        "Google Maps",
        "OpenAPI",
      ],
    },
    media: { poster: home, preview: listing },
    frames: [home, phone("maat-gouna", "Maat Stays website: stays in El Gouna"), listing],
    framesNote:
      "Public pages from maatstays.com, December 2026. Part of the Maat Stays React & React Native monorepo, live on Web, Google Play, and the App Store.",
    links: [
      { label: "maatstays.com", href: "https://maatstays.com/", kind: "web" },
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.maat.maatApp",
        kind: "store",
      },
      {
        label: "App Store",
        href: "https://apps.apple.com/us/app/maat-stays/id6739470981",
        kind: "store",
      },
    ],
  },
];
