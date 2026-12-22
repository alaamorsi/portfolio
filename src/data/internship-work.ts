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
    tags: ["Firebase"],
    tagline: "Shows you the move, then counts it.",
    brief:
      "A workout app that shows how to do each exercise and keeps a running total of workouts, minutes and calories.",
    role: "Application Developer Intern",
    built: [
      "Exercises for six body parts, loaded from a REST API",
      "Two ready-made plans: daily and full body",
      "Activity totals saved to the user's account",
    ],
    stack: ["Flutter", "Cubit", "Firebase", "REST API"],
    media: { poster: fitHome, preview: fitReport },
    frames: [fitHome, fitReport, phone("fit-setup", "BeFit: first setup question")],
    framesNote: "Real screens from the app, filled with sample data. The weekly chart is a sample too.",
    links: [github("CodeAlpha_Fitness_Tracker_App")],
  },
];
