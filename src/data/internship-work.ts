import type { Project } from "./types";
import { github, phone } from "./shots";

const fitHome = phone("fit-home", "BeFit: home screen with exercises by body part");
const fitReport = phone("fit-report", "BeFit: activity totals and a weekly chart");

export const internshipWork: Project[] = [
  {
    slug: "befit",
    title: "BeFit",
    year: "2024",
    context: "CodeAlpha internship",
    role: "Application Developer Intern",
    client: {
      category: "Health & Fitness · Guided Workouts",
      tagline: "Shows you every move, then tracks your progress over time.",
      brief:
        "Starting a fitness routine is hard when you aren't sure how to perform each exercise or whether you're improving. BeFit guides users through body-part workouts and keeps an automatic tally of sessions, minutes, and calories.",
      outcomes: [
        "Clear step-by-step exercise guides organized across six body parts",
        "Two ready-made workout plans so beginners can start right away",
        "Saved progress totals and weekly activity summary tied to the user's account",
      ],
      highlightMetric: "6 muscle groups + stats",
    },
    technical: {
      tags: ["Firebase"],
      architecture: "Cubit · Firebase Auth/Firestore · REST API",
      summary:
        "Cross-platform workout tracker created during the CodeAlpha internship, pairing external REST exercise data with Firestore-backed user activity persistence.",
      built: [
        "Dynamic exercise catalog for six body parts loaded from a REST API",
        "Two pre-built training routines (daily and full body) with guided onboarding",
        "Authenticated activity persistence syncing workouts, minutes, and calories to Firestore",
      ],
      stack: ["Flutter", "Cubit", "Firebase Auth", "Firestore", "REST API"],
    },
    media: { poster: fitHome, preview: fitReport },
    frames: [fitHome, fitReport, phone("fit-setup", "BeFit: first setup question")],
    framesNote: "Real screens from the app, filled with sample data. The weekly chart is a sample too.",
    links: [{ ...github("CodeAlpha_Fitness_Tracker_App"), kind: "code" }],
  },
];
