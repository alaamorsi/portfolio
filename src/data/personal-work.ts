import type { Project } from "./types";
import { desktop, github, phone } from "./shots";

const pulseChat = phone("pulse-chat", "Pulse: a patient chatting with a doctor in Arabic");
const pulseHome = phone("pulse-home", "Pulse: home screen with the highest-rated doctors");
const eduHome = phone("edu-home", "EduManage: home screen with the next lessons");
const eduHomeDark = phone("edu-home-dark", "EduManage: the same home screen in dark mode");
const eduSchedule = phone("edu-schedule", "EduManage: lessons grouped by day");
const eduDetails = phone("edu-details", "EduManage: exam results of one student");
const boardLight = desktop("board-dashboard", "Board System: dashboard in English");
const boardAnalytics = desktop("board-analytics", "Board System: revenue analytics");

export const personalWork: Project[] = [
  {
    slug: "pulse",
    title: "Pulse",
    year: "2025",
    context: "Personal project",
    role: "Design and development",
    client: {
      category: "Healthcare & Chat · Arabic App",
      tagline: "Ask a doctor privately, without sharing who you are.",
      brief:
        "Some health questions are hard to ask out loud or attach to your name. Pulse lets patients message verified doctors completely anonymously — no signup form, no personal details — while helping doctors stay organized and build trust through ratings.",
      outcomes: [
        "Patients start chatting as anonymous guests in seconds with zero personal details required",
        "Verified doctor accounts with real-time replies, ratings, and smart search by specialty",
        "Thoughtful right-to-left Arabic interface built for comfort and clarity",
      ],
      highlightMetric: "Anonymous live chat",
    },
    technical: {
      tags: ["Flutter", "Real-Time", "Offline"],
      architecture: "BLoC · MVVM · Firestore & Local Cache",
      summary:
        "Two-sided Arabic healthcare messaging app implementing separate guest and verified-doctor auth flows, real-time Firestore chat streams, and Hive caching.",
      built: [
        "Guest sign-in for patients paired with email-verified authentication for doctors",
        "Real-time chat backed by Cloud Firestore, push notifications, and doctor rating queries",
        "Search and filtering by name, specialty, or rating inside a native RTL Arabic UI",
      ],
      stack: ["Flutter", "BLoC", "Cubit", "MVVM", "Firebase Auth", "Firestore", "Cloud Messaging", "Hive"],
    },
    media: { poster: pulseHome, preview: pulseChat },
    frames: [pulseHome, phone("pulse-search", "Pulse: doctor search"), pulseChat],
    framesNote: "Real screens from the app, filled with sample data.",
    links: [{ ...github("napd"), kind: "code" }],
  },
  {
    slug: "board-system",
    title: "Board System",
    year: "2026",
    context: "Personal project",
    role: "Design and development",
    client: {
      category: "Business Operations · Mobile & Desktop",
      tagline: "A shop's orders, stock, and sales on one screen — even offline.",
      brief:
        "Small shop owners lose time switching between notebooks, messages, and spreadsheets — and internet drops shouldn't stop a sale. Board System keeps stock, orders, low-stock alerts, and daily sales together on the device, in both English and Arabic.",
      outcomes: [
        "Works completely offline so shops keep taking orders when the internet goes down",
        "Tracks inventory, low-stock warnings, orders, and daily revenue in one clean dashboard",
        "One seamless app across phone and desktop, switching cleanly between English and Arabic",
      ],
      highlightMetric: "Offline + EN/العربية",
      interactiveBadge: "EN / العربية slider inside",
    },
    technical: {
      tags: ["Flutter", "Offline"],
      architecture: "BLoC · Hive Local DB · Responsive RTL/LTR",
      summary:
        "Offline-first inventory and order management suite running from a single Flutter codebase that adapts fluidly from mobile viewports to desktop dashboards with full bi-directional localization.",
      built: [
        "Local-first persistence for inventory, orders, low-stock alerts, and revenue analytics using Hive",
        "Full English (LTR) and Arabic (RTL) layout mirroring and localization",
        "Adaptive responsive architecture targeting both mobile and desktop screens from one codebase",
      ],
      stack: ["Flutter", "BLoC", "Cubit", "Hive", "Localization", "Responsive UI"],
    },
    media: { poster: boardLight, preview: boardAnalytics },
    frames: [boardLight, boardAnalytics],
    framesNote: "Real screens from the app, filled with sample data.",
    compare: {
      before: desktop("board-products", "Board System: products in English"),
      after: desktop("board-products-ar", "Board System: the same products in Arabic, mirrored right to left"),
      labels: ["English", "العربية"],
    },
    links: [{ ...github("Board-System"), kind: "code" }],
  },
  {
    slug: "edumanage",
    title: "EduManage",
    year: "2024",
    context: "Personal project",
    role: "Design and development",
    client: {
      category: "Education · Teacher's Assistant",
      tagline: "All your students, schedules, grades, and files in one calm place.",
      brief:
        "Independent teachers juggle student lists, exam scores, class schedules, and PDFs across notebooks and chat threads. EduManage brings the paperwork side of teaching into one clean mobile assistant with a comfortable light and dark look.",
      outcomes: [
        "Find any student, exam score, or lesson group in seconds instead of flipping through notebooks",
        "Keep lesson schedules, private notes, and printable PDFs backed up to the cloud",
        "Built-in dark mode and account recovery for late-night class prep",
      ],
      highlightMetric: "Light & Dark mode",
      interactiveBadge: "Light / Dark slider inside",
    },
    technical: {
      tags: ["Flutter"],
      architecture: "Cubit · Firebase Suite · Shared Preferences",
      summary:
        "Structured teacher productivity app integrating Firebase Auth, cloud file storage, search-indexed student records, and persistent theme state.",
      built: [
        "Student records grouped by academic stage with live search and exam score tracking",
        "Lesson schedule organizer, teacher notes, and cloud file storage with print-ready access",
        "Email verification, password reset flows, and persisted light/dark mode preferences",
      ],
      stack: ["Flutter", "Cubit", "Firebase", "Shared Preferences"],
    },
    media: { poster: eduHome, preview: eduSchedule },
    frames: [phone("edu-students", "EduManage: student list with search"), eduDetails, eduSchedule],
    framesNote: "Real screens from the app, filled with sample data.",
    compare: {
      before: eduHome,
      after: eduHomeDark,
      labels: ["Light", "Dark"],
    },
    links: [{ ...github("EduManage"), kind: "code" }],
  },
];
