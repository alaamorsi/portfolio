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
    role: "Flutter Developer",
    featured: true,
    client: {
      category: "Travel & Bookings · Live on iOS & Android",
      tagline: "Booking stays across Egypt with instant guest-to-host messaging.",
      brief:
        "Guests looking for a home or holiday stay need to ask questions and trust the host before paying. I built the booking experience and led the in-app messaging so conversations feel immediate and reliable — even when the app is closed.",
      outcomes: [
        "Instant messaging with typing status, photo and file attachments, and push notifications when the app is closed",
        "Smooth property browsing, listing creation, and booking workflow for guests and hosts",
        "Cleaner first-time onboarding experience that gets travelers to their first stay faster",
      ],
      highlightMetric: "Live on iOS & Android",
    },
    technical: {
      tags: ["Live", "Real-Time", "Firebase"],
      architecture: "BLoC · WebSocket · Firebase Cloud Messaging",
      summary:
        "Production rental and booking app developed in an Agile team with designers, backend engineers, and QA. Owned the real-time WebSocket chat architecture, push delivery, and core booking workflows.",
      built: [
        "Led the real-time chat system: typing indicators, online presence, file attachments, and background push notifications via WebSocket and FCM",
        "Developed property listing creation and end-to-end booking workflows",
        "Redesigned the onboarding flow and collaborated in Agile code reviews and production fixes",
      ],
      stack: ["Flutter", "Dart", "WebSocket", "Firebase Cloud Messaging", "BLoC"],
    },
    media: { poster: home, preview: listing },
    frames: [home, phone("maat-gouna", "Maat Stays website: stays in El Gouna"), listing],
    framesNote:
      "Public pages from maatstays.com, December 2026. My work is on the mobile app, which you can open in the stores above.",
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
  {
    slug: "linqup",
    title: "LinqUp",
    year: "Apr–Jun 2025",
    context: "Freelance · Live on iOS & Android",
    role: "Freelance Flutter Developer",
    featured: true,
    client: {
      category: "Digital Business Cards · Live on iOS & Android",
      tagline: "Tap a phone or scan a code to share your contact in one second.",
      brief:
        "Paper business cards get lost and manual phone numbers get mistyped. LinqUp turns every phone into a digital card so professionals can share their contact instantly at meetings and events — and I took the app all the way to both stores.",
      outcomes: [
        "Doubled (2×) successful user connections after launching tap-to-share NFC and QR scanning",
        "45% faster app launch so digital cards open right away when someone wants to connect",
        "Built end-to-end and published live on both Google Play and the Apple App Store",
      ],
      highlightMetric: "2× connections · 45% faster",
    },
    technical: {
      tags: ["Live"],
      architecture: "Flutter · NFC & QR Hardware · Performance Profiling",
      summary:
        "Freelance cross-platform build shipped to production on both stores. Combined native NFC/QR hardware integration with systematic startup and widget-rebuild optimization.",
      built: [
        "Cross-platform iOS and Android app for creating, customizing, and sharing digital business cards",
        "NFC and QR code sharing pipeline that doubled successful user connections",
        "Reduced app load time by 45% by profiling and eliminating unnecessary widget rebuilds and optimizing state management",
      ],
      stack: ["Flutter", "Dart", "NFC", "QR Codes", "Performance Profiling", "Google Play", "App Store"],
    },
    interactiveCard: "linqup-nfc",
    frames: [],
    framesNote: "Source code is private. Download the live app on Google Play or the App Store above.",
    links: [
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.linqup.linqupapp",
        kind: "store",
      },
      {
        label: "App Store",
        href: "https://apps.apple.com/us/app/linq-up/id6754610870",
        kind: "store",
      },
    ],
  },
];
