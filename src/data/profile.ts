import type {
  ClientService,
  OpenSourceRepo,
  ProcessStep,
  SkillGroup,
  StatItem,
  TechCapability,
  WhyPoint,
} from "./types";

export const profile = {
  name: "Alaa Morsy Fathy",
  mark: "AM",
  role: "Mobile & Frontend Developer",
  city: "Cairo",
  country: "Egypt",
  timeZone: "Africa/Cairo",
  email: "alaamorsi20022020@gmail.com",
  bio: "I build cross-platform mobile and web apps with React Native, React, TypeScript, and Flutter — from the first screen to store launch. Right now I’m at Maat in Cairo, working inside an Nx/pnpm monorepo across React 19 micro-frontends and React Native (Expo Router) on Maat Stays.",
  clientBio:
    "I turn app ideas into polished iOS, Android, and web products that feel fast, look trustworthy, and actually make it onto the App Store and Google Play.",
};

export const socials = [
  { label: "GitHub", href: "https://github.com/alaamorsi" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/alaa-morsy-fathy" },
];

export const clientStats: StatItem[] = [
  { value: "2 Live Apps", label: "On App Store, Google Play & Web" },
  { value: "2× Connections", label: "After NFC & QR launch on LinqUp" },
  { value: "45% Faster", label: "App startup after speed tuning" },
  { value: "EN & العربية", label: "Full bilingual right-to-left apps" },
];

export const techStats: StatItem[] = [
  { value: "RN · React · Flutter", label: "iOS, Android, Web & Desktop" },
  { value: "Nx + Module Fed.", label: "Monorepo & BLoC / MVVM" },
  { value: "-45% Load", label: "Startup & rebuild tuning" },
  { value: "MMKV + Hive", label: "Offline, payments & real-time" },
];

export const clientServices: ClientService[] = [
  {
    number: "01",
    title: "Booking & Marketplace Apps",
    summary:
      "Platforms where customers discover listings on maps, pay securely with Stripe or Paymob, verify identity, and book with confidence — across Web, iOS, and Android.",
    whatYouGet: [
      "Unified guest, host, and admin experiences across web and mobile",
      "Stripe & Paymob payments, Google Maps discovery, and identity verification",
      "Simple onboarding and reliable booking notifications",
    ],
    bestFor: "Travel stays, rentals, local services, and multi-sided marketplaces.",
    proof: { label: "See Maat Stays live", slug: "maat-stays" },
  },
  {
    number: "02",
    title: "Instant Chat & Live Communication",
    summary:
      "Real-time messaging, voice/video calls, and live alerts that feel immediate — keeping guests, patients, or community members connected even when the app is closed.",
    whatYouGet: [
      "Direct 1-to-1 chat with attachments and live audio/video capabilities",
      "Push notifications that arrive reliably when the app is closed",
      "Flexible anonymous guest or verified-account sign-in flows",
    ],
    bestFor: "Marketplaces, healthcare Q&A, customer support, and communities.",
    proof: { label: "Seen in Maat Stays & Pulse", slug: "pulse" },
  },
  {
    number: "03",
    title: "Shop & Offline-Ready Business Apps",
    summary:
      "Practical tools for managing orders, stock, students, or daily tasks — designed to open instantly and keep working smoothly even when the internet drops.",
    whatYouGet: [
      "Works smoothly without an active internet connection",
      "Clear dashboards, alerts, and daily sales tracking",
      "Full English & Arabic support, including right-to-left layouts",
    ],
    bestFor: "Retail shops, small teams, teachers, and internal business tools.",
    proof: { label: "Try Board System (EN / العربية)", slug: "board-system" },
  },
  {
    number: "04",
    title: "Store Publishing & Speed Rescue",
    summary:
      "Already have an app that feels slow, crashes, or isn’t live on Google Play and the App Store yet? I find what’s slowing it down and get it shipped.",
    whatYouGet: [
      "Noticeably faster launch times and smoother scrolling",
      "NFC, QR sharing, maps, KYC, and payment integrations",
      "End-to-end Google Play and Apple App Store release handling",
    ],
    bestFor: "Founders launching v1 or teams fixing a sluggish existing app.",
    proof: { label: "See LinqUp results (45% faster)", slug: "linqup" },
  },
];

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Scope & Clarity",
    detail:
      "We turn your idea into a plain-English plan: core screens, user flows, and a clear launch target — no surprise jargon.",
    note: "Clear roadmap first",
  },
  {
    number: "02",
    title: "Interactive Early Preview",
    detail:
      "You test working screens early on your own phone or browser so you can click through flows and give feedback while changes are easy.",
    note: "See real progress fast",
  },
  {
    number: "03",
    title: "Shared Build, Every Screen",
    detail:
      "Using cross-platform mobile and web foundations saves budget and keeps your iPhone, Android, and web apps consistent and fast.",
    note: "iOS, Android & Web",
  },
  {
    number: "04",
    title: "Store Launch & Support",
    detail:
      "I prepare release builds, handle Google Play and App Store publishing, and tune real-world speed once users arrive.",
    note: "Live in customers' hands",
  },
];

export const whyChooseMe: WhyPoint[] = [
  {
    title: "Real apps already in the stores",
    detail:
      "Both Maat Stays (Web, iOS & Android) and LinqUp (iOS & Android) are live right now — not just concept mockups.",
  },
  {
    title: "Native Arabic & English experiences",
    detail:
      "Arabic is my first language, so I build genuine right-to-left layouts and bilingual apps that feel natural to every user.",
  },
  {
    title: "Work directly with the builder",
    detail:
      "No agency middlemen or handoff confusion. You talk directly with the developer designing, coding, and shipping your product.",
  },
];

export const techCapabilities: TechCapability[] = [
  {
    title: "Monorepo web & mobile architecture",
    detail:
      "Nx and pnpm workspaces unifying React 19 micro-frontends (Vite + Module Federation for Guest, Host, Shell & Admin) with React Native (Expo Router), shared stores, feature flags, i18n, and OpenAPI-validated services.",
    pipeline: ["Nx + pnpm Workspace", "React 19 (Module Fed.)", "React Native (Expo Router)", "Shared Store & OpenAPI"],
    tools: ["TypeScript", "React 19", "React Native", "Expo Router", "Nx", "pnpm", "Vite", "Module Federation"],
    proof: { label: "Inspect Maat Stays spec", slug: "maat-stays" },
  },
  {
    title: "Payments, KYC & live communication",
    detail:
      "Integrating production-critical third-party SDKs and real-time systems: Stripe and Paymob payments, Agora audio/video, Didit identity verification, Google Maps, WebSocket/Firestore chat, and background FCM notifications.",
    pipeline: ["Native SDK Bridge", "Real-Time Stream / Checkout", "Optimistic UI", "Verified Webhook / FCM"],
    tools: ["Stripe", "Paymob", "Agora", "Didit KYC", "Google Maps", "WebSocket", "Firestore", "FCM"],
    proof: { label: "Inspect Pulse spec", slug: "pulse" },
  },
  {
    title: "Offline-first & local persistence",
    detail:
      "Device-first persistence using MMKV (React Native) and Hive (Flutter) so apps open instantaneously, keep working offline, and mirror cleanly across English (LTR) and Arabic (RTL) layouts.",
    pipeline: ["MMKV / Hive Store", "Reactive State", "Adaptive Layout", "EN / AR Mirror"],
    tools: ["MMKV", "Hive", "Shared Preferences", "i18n (RTL/LTR)", "Responsive UI"],
    proof: { label: "Inspect Board System spec", slug: "board-system" },
  },
  {
    title: "Clean architecture & performance tuning",
    detail:
      "Modular BLoC/MVVM and shared-store architectures, diagnosing widget rebuild bottlenecks to cut startup latency by 45%, integrating NFC/QR hardware, and managing Google Play & App Store releases.",
    pipeline: ["DevTools Profile", "Trim Rebuilds", "NFC / QR Bridge", "Store Release"],
    tools: ["Flutter", "Dart", "BLoC", "Cubit", "MVVM", "SOLID", "NFC", "QR Codes", "Profiling"],
    proof: { label: "Inspect LinqUp spec", slug: "linqup" },
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: "Mobile & Web Frameworks",
    subtitle: "Cross-platform shipping",
    items: ["React Native", "Expo Router", "React 19", "Flutter", "TypeScript", "Dart"],
  },
  {
    category: "Monorepo & Micro-Frontends",
    subtitle: "Scalable workspace architecture",
    items: ["Nx", "pnpm Workspaces", "Vite", "Module Federation", "Shared Store", "Feature Flags", "i18n"],
  },
  {
    category: "State & Architecture",
    subtitle: "Maintainable codebases",
    items: ["BLoC", "Cubit", "GetX", "Clean Architecture", "MVVM", "SOLID Principles"],
  },
  {
    category: "Payments, Maps & Live SDKs",
    subtitle: "Production integrations",
    items: ["Stripe", "Paymob", "Agora", "Didit KYC", "Google Maps", "NFC", "QR Codes"],
  },
  {
    category: "Backend, APIs & Storage",
    subtitle: "Real-time & offline data",
    items: ["OpenAPI / Spectral", "REST APIs", "WebSocket", "Firebase (Auth, Firestore, FCM)", "MMKV", "Hive", "Dio"],
  },
  {
    category: "Quality & Delivery",
    subtitle: "Tooling & store releases",
    items: ["ESLint", "Prettier", "Knip", "Git", "Postman", "Agile / Scrum", "Google Play & App Store"],
  },
];

export const openSourceRepos: OpenSourceRepo[] = [
  {
    name: "Flashcard Quiz",
    context: "CodeAlpha internship",
    description: "Self-testing flashcard app with decks persisted locally on the device.",
    stack: ["Flutter", "BLoC / Cubit", "Hive"],
    href: "https://github.com/alaamorsi/CodeAlpha_flashcard_quiz_app",
  },
  {
    name: "Random Quotes",
    context: "CodeAlpha internship",
    description: "Quote reader with save/share actions, connectivity checks, and offline caching.",
    stack: ["Flutter", "BLoC / Cubit", "Dio", "Hive"],
    href: "https://github.com/alaamorsi/CodeAlpha_random_quote_generator_app",
  },
  {
    name: "Digitutor",
    context: "Graduation project · 2024",
    description: "Team graduation project at Fayoum University, Faculty of Computer Science & AI — graded Excellent.",
    stack: ["Flutter", "Dart", "Team Project"],
    note: "Graded Excellent",
  },
];

export const tools = [
  "TypeScript",
  "React 19",
  "React Native",
  "Expo Router",
  "Nx",
  "pnpm",
  "Vite",
  "Module Federation",
  "Flutter",
  "Dart",
  "BLoC",
  "Stripe",
  "Paymob",
  "Agora",
  "Didit KYC",
  "MMKV",
  "Hive",
  "Firebase",
  "Google Maps",
  "OpenAPI",
  "NFC",
  "Git",
];

export const timeline = [
  {
    period: "2025–now",
    what: "Mobile & Frontend Developer",
    where: "Maat, Cairo — Maat Stays (React & React Native monorepo)",
  },
  {
    period: "Apr–Jun 2025",
    what: "Freelance Flutter Developer",
    where: "LinqUp, live on Google Play & App Store",
  },
  { period: "2024", what: "Application Developer Intern", where: "CodeAlpha, remote" },
  {
    period: "2020–24",
    what: "B.Sc. in Computer Science",
    where: "Faculty of Computer Science & AI, Fayoum University",
  },
  {
    period: "2024",
    what: "Graduation project, graded Excellent",
    where: "Digitutor, team project",
  },
];
