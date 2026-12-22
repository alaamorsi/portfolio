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
    tags: ["Firebase"],
    tagline: "Ask a doctor without saying who you are.",
    brief:
      "Some health questions are hard to ask out loud. Pulse lets patients message doctors as guests: no account, no personal details, and doctors only see a visitor number.",
    role: "Design and development",
    built: [
      "Guest sign-in for patients, email-verified accounts for doctors",
      "Real-time chat on Firestore, with doctor ratings",
      "Search by name, specialty or rating, in an Arabic interface",
    ],
    stack: ["Flutter", "BLoC", "Firebase", "Hive"],
    media: { poster: pulseHome, preview: pulseChat },
    frames: [pulseHome, phone("pulse-search", "Pulse: doctor search"), pulseChat],
    framesNote: "Real screens from the app, filled with sample data.",
    links: [github("napd")],
  },
  {
    slug: "board-system",
    title: "Board System",
    year: "2026",
    context: "Personal project",
    tags: ["Offline"],
    tagline: "A shop's whole day on one screen.",
    brief:
      "Small shops need stock, orders and sales in one place, even without internet. Board System keeps everything on the device and adapts from phone to desktop.",
    role: "Design and development",
    built: [
      "Inventory, orders, low-stock alerts and revenue analytics",
      "Full English and Arabic layouts, including right-to-left",
      "One codebase that adapts from phone to desktop",
    ],
    stack: ["Flutter", "BLoC", "Hive", "Localization"],
    media: { poster: boardLight, preview: boardAnalytics },
    frames: [boardLight, boardAnalytics],
    framesNote: "Real screens from the app, filled with sample data.",
    compare: {
      before: desktop("board-products", "Board System: products in English"),
      after: desktop("board-products-ar", "Board System: the same products in Arabic, mirrored right to left"),
      labels: ["English", "العربية"],
    },
    links: [github("Board-System")],
  },
  {
    slug: "edumanage",
    title: "EduManage",
    year: "2024",
    context: "Personal project",
    tags: ["Firebase"],
    tagline: "The paperwork side of teaching, handled.",
    brief:
      "Teachers juggle student lists, exam results, lesson times and files across notebooks and chats. EduManage keeps them together in one app.",
    role: "Design and development",
    built: [
      "Students by stage, with search and exam results",
      "Lesson schedule, notes and cloud file storage",
      "Email verification, password reset and dark mode",
    ],
    stack: ["Flutter", "Cubit", "Firebase", "Shared Preferences"],
    media: { poster: eduHome, preview: eduSchedule },
    frames: [phone("edu-students", "EduManage: student list with search"), eduDetails, eduSchedule],
    framesNote: "Real screens from the app, filled with sample data.",
    compare: {
      before: eduHome,
      after: eduHomeDark,
      labels: ["Light", "Dark"],
    },
    links: [github("EduManage")],
  },
];
