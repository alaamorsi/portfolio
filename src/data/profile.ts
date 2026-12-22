export const profile = {
  name: "Alaa Morsy Fathy",
  mark: "AM",
  role: "Flutter Developer",
  city: "Cairo",
  timeZone: "Africa/Cairo",
  email: "alaamorsi20022020@gmail.com",
  bio: "I build Android and iOS apps with Flutter, from the first screen to the store listing. Right now I’m at Maat in Cairo, where I led the real-time chat in Maat Stays.",
};

export const socials = [
  { label: "GitHub", href: "https://github.com/alaamorsi" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/alaa-morsy-fathy" },
];

export const sections = [
  { id: "work", label: "Work" },
  { id: "capabilities", label: "Capabilities" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

type Capability = {
  title: string;
  detail: string;
  tools: string[];
  proof: { label: string } & ({ slug: string } | { href: string });
};

export const capabilities: Capability[] = [
  {
    title: "Real-time messaging",
    detail: "Chat that feels alive: typing indicators, presence, attachments, and push notifications when the app is closed.",
    tools: ["WebSocket", "Firestore", "Cloud Messaging"],
    proof: { label: "Seen in Maat Stays", slug: "maat-stays" },
  },
  {
    title: "Offline-first apps",
    detail: "Data lives on the device, so the app opens instantly and keeps working without a connection.",
    tools: ["Hive", "Shared Preferences"],
    proof: { label: "Seen in Board System", slug: "board-system" },
  },
  {
    title: "Clean architecture",
    detail: "Screens, logic and data kept apart, so features can change without breaking each other.",
    tools: ["BLoC", "Cubit", "GetX", "MVVM", "SOLID"],
    proof: { label: "Seen in Pulse", slug: "pulse" },
  },
  {
    title: "Store release and tuning",
    detail: "Release builds, store publishing, then finding what makes an app slow and fixing it.",
    tools: ["Google Play", "App Store", "Profiling"],
    proof: { label: "LinqUp on Google Play", href: "https://play.google.com/store/apps/details?id=com.linqup.linqupapp" },
  },
];

export const tools = [
  "Flutter", "Dart", "BLoC", "Cubit", "Firebase", "WebSocket", "REST APIs", "Dio",
  "Hive", "Google Maps", "NFC", "Git", "Postman", "Android Studio",
];

export const timeline = [
  { period: "2025–now", what: "Flutter Developer", where: "Maat, Cairo" },
  { period: "2025", what: "Freelance Flutter Developer", where: "LinqUp, live on Google Play and the App Store" },
  { period: "2024", what: "Application Developer Intern", where: "CodeAlpha, remote" },
  { period: "2020–24", what: "Bachelor's in Computer Science", where: "Fayoum University" },
  { period: "2024", what: "Graduation project, graded Excellent", where: "Digitutor, team project" },
];
