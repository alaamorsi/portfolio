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
  role: "Flutter Developer",
  city: "Cairo",
  country: "Egypt",
  timeZone: "Africa/Cairo",
  email: "alaamorsi20022020@gmail.com",
  bio: "I build Android and iOS apps with Flutter, from the first screen to the store listing. Right now I’m at Maat in Cairo, working in an Agile team with designers, backend engineers, and QA where I led the real-time chat in Maat Stays.",
  clientBio:
    "I turn mobile app ideas into polished iOS and Android products that feel fast, look trustworthy, and actually make it onto the App Store and Google Play.",
};

export const socials = [
  { label: "GitHub", href: "https://github.com/alaamorsi" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/alaa-morsy-fathy" },
];

export const clientStats: StatItem[] = [
  { value: "2 Live Apps", label: "On App Store & Google Play" },
  { value: "2× Connections", label: "After NFC & QR launch on LinqUp" },
  { value: "45% Faster", label: "App startup after speed tuning" },
  { value: "EN & العربية", label: "Full bilingual right-to-left apps" },
];

export const techStats: StatItem[] = [
  { value: "Flutter & Dart", label: "iOS, Android & Desktop" },
  { value: "BLoC / MVVM", label: "Clean modular architecture" },
  { value: "-45% Load", label: "Widget rebuild optimization" },
  { value: "Real-Time + Hive", label: "WebSocket, FCM & offline sync" },
];

export const clientServices: ClientService[] = [
  {
    number: "01",
    title: "Booking & Marketplace Apps",
    summary:
      "Apps where customers browse listings, book with confidence, and stay updated every step of the way — built for both iOS and Android from one cohesive project.",
    whatYouGet: [
      "Clean browsing, search, and booking screens",
      "Simple first-time onboarding so new users don’t drop off",
      "Live status updates and push notifications",
    ],
    bestFor: "Travel stays, rentals, local services, and marketplaces.",
    proof: { label: "See Maat Stays live", slug: "maat-stays" },
  },
  {
    number: "02",
    title: "Instant Chat & Community Apps",
    summary:
      "Real-time messaging that feels immediate — typing indicators, online status, attachments, and reliable alerts even when your customer’s phone screen is locked.",
    whatYouGet: [
      "Direct 1-to-1 chat with photos and file attachments",
      "Push notifications that arrive when the app is closed",
      "Optional guest or verified-account sign-in flows",
    ],
    bestFor: "Marketplaces, healthcare Q&A, customer support, and communities.",
    proof: { label: "Seen in Maat Stays & Pulse", slug: "pulse" },
  },
  {
    number: "03",
    title: "Shop & Offline-Ready Business Apps",
    summary:
      "Practical tools for managing orders, stock, students, or daily tasks — designed to stay fast and keep working smoothly even when the internet drops.",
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
      "NFC, QR sharing, maps, and payment integrations",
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
      "You test working screens early on your own phone so you can click through flows and give feedback while changes are easy.",
    note: "See real progress fast",
  },
  {
    number: "03",
    title: "One Build, Both Stores",
    detail:
      "Using one shared mobile codebase saves budget and keeps your iPhone and Android apps consistent, polished, and fast.",
    note: "iOS + Android together",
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
      "Both Maat Stays and LinqUp are live right now on Google Play and the Apple App Store — not just concept mockups.",
  },
  {
    title: "Native Arabic & English experiences",
    detail:
      "Arabic is my first language, so I build genuine right-to-left layouts and bilingual apps that feel natural to every user.",
  },
  {
    title: "Work directly with the builder",
    detail:
      "No agency middlemen or handoff confusion. You talk directly with the developer designing, coding, and shipping your app.",
  },
];

export const techCapabilities: TechCapability[] = [
  {
    title: "Real-time messaging & notifications",
    detail:
      "Event-driven chat systems with typing indicators, online presence, media attachments, and background delivery when the app is terminated.",
    pipeline: ["WebSocket / Firestore", "BLoC Event Stream", "Optimistic UI", "FCM Wake-Up"],
    tools: ["WebSocket", "Cloud Firestore", "Firebase Cloud Messaging", "BLoC"],
    proof: { label: "Inspect Maat Stays spec", slug: "maat-stays" },
  },
  {
    title: "Offline-first & local persistence",
    detail:
      "Local-first data stores so apps boot instantaneously, keep functioning with zero connectivity, and mirror cleanly across LTR/RTL and desktop layouts.",
    pipeline: ["Hive Local Box", "Reactive State", "Adaptive Layout", "EN / AR Mirror"],
    tools: ["Hive", "Shared Preferences", "Localization (RTL/LTR)", "Responsive UI"],
    proof: { label: "Inspect Board System spec", slug: "board-system" },
  },
  {
    title: "Clean architecture & state control",
    detail:
      "Decoupled presentation, domain, and data layers so features iterate rapidly in Agile teams without cascading regressions.",
    pipeline: ["UI Widgets", "BLoC / Cubit", "Repository Layer", "REST / Firebase"],
    tools: ["Clean Architecture", "MVVM", "SOLID", "BLoC", "Cubit", "GetX"],
    proof: { label: "Inspect Pulse spec", slug: "pulse" },
  },
  {
    title: "Performance profiling & hardware APIs",
    detail:
      "Diagnosing widget rebuild bottlenecks to cut startup latency, integrating native NFC/QR hardware, and managing full Google Play & App Store releases.",
    pipeline: ["DevTools Profile", "Trim Rebuilds", "NFC / QR Bridge", "Store Release"],
    tools: ["Profiling", "NFC", "QR Codes", "Google Maps", "Payments", "Google Play", "App Store"],
    proof: { label: "Inspect LinqUp spec", slug: "linqup" },
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: "Mobile Core",
    subtitle: "Cross-platform shipping",
    items: ["Flutter", "Dart", "Android Releases", "iOS App Store Releases", "Responsive Desktop UI"],
  },
  {
    category: "State Management",
    subtitle: "Predictable UI flows",
    items: ["BLoC", "Cubit", "GetX", "Stream & Async Handling"],
  },
  {
    category: "Architecture",
    subtitle: "Maintainable codebases",
    items: ["Clean Architecture", "MVVM", "SOLID Principles", "Modular Feature Folders"],
  },
  {
    category: "Backend & Real-Time",
    subtitle: "Live data & auth",
    items: ["WebSocket", "REST APIs", "Dio", "Firebase Auth", "Cloud Firestore", "Cloud Messaging"],
  },
  {
    category: "Offline & Device APIs",
    subtitle: "Native capabilities",
    items: ["Hive", "Shared Preferences", "NFC", "QR Codes", "Google Maps", "Payment Integration"],
  },
  {
    category: "Workflow & Tooling",
    subtitle: "Team delivery",
    items: ["Git", "Postman", "Android Studio", "VS Code", "Agile / Scrum", "Cursor", "OpenAI Codex", "MCP"],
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
  "Flutter",
  "Dart",
  "BLoC",
  "Cubit",
  "GetX",
  "MVVM",
  "SOLID",
  "Firebase",
  "WebSocket",
  "REST APIs",
  "Dio",
  "Hive",
  "Google Maps",
  "NFC",
  "QR Codes",
  "Git",
  "Postman",
  "Android Studio",
];

export const timeline = [
  { period: "2025–now", what: "Flutter Developer", where: "Maat, Cairo — Maat Stays" },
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
