import { phone } from "./shots";
import type { Project } from "./types";

const home = phone("maat-home", "Maat Stays website: home page");
const listing = phone("maat-listing", "Maat Stays website: a townhouse in El Gouna");

export const clientWork: Project[] = [
  {
    slug: "maat-stays",
    title: "Maat Stays",
    year: "2025–now",
    context: "Maat",
    tags: ["Live"],
    tagline: "Booking and rentals, with chat built in.",
    brief:
      "Maat Stays lets people list, find and book places to stay. Guests and hosts need to talk before they commit, so messaging had to feel instant and keep working when the app is closed.",
    role: "Flutter Developer",
    built: [
      "Led the real-time chat: typing indicators, online presence, file attachments and push notifications",
      "Built the property listing and booking workflows",
      "Redesigned the onboarding experience",
    ],
    stack: ["Flutter", "WebSocket", "Firebase Cloud Messaging", "BLoC"],
    media: { poster: home, preview: listing },
    frames: [home, phone("maat-gouna", "Maat Stays website: stays in El Gouna"), listing],
    framesNote: "Public pages from maatstays.com, December 2026. My work is on the mobile app, which you can open in the stores above.",
    links: [
      { label: "maatstays.com", href: "https://maatstays.com/" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.maat.maatApp" },
      { label: "App Store", href: "https://apps.apple.com/us/app/maat-stays/id6739470981" },
    ],
  },
];
