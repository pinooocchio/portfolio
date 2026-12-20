export type ProcessDoodleKey = "talk" | "sketch" | "build" | "launch";

export type ProjectMockupKey = "lifeos" | "komorebi" | "wordlex";

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  side: "left" | "right";
  doodle: ProcessDoodleKey;
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  summary: string;
  year: string;
  role: string;
  tags: string[];
  mockup: ProjectMockupKey;
  liveUrl: string;
  githubUrl: string;
  highlights: string[];
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface PortfolioData {
  name: string;
  firstName: string;
  wordmark: string;
  email: string;
  location: string;
  year: number;
  nav: { label: string; href: string }[];
  hero: {
    eyebrow: string;
    calligraphyWord: string;
    subheadline: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    whisperNote: string;
  };
  about: {
    label: string;
    headlineLines: [string, string, string];
    bio: string;
    skills: string[];
  };
  process: {
    label: string;
    headline: string;
    steps: ProcessStep[];
  };
  work: {
    label: string;
    headline: string;
    afterNote: string;
    projects: ProjectItem[];
  };
  contact: {
    eyebrow: string;
    headlineLines: [string, string, string];
    socials: SocialLink[];
  };
}

export const portfolioData: PortfolioData = {
  name: "Mohammad Owarashad Iqbal",
  firstName: "pinocchio",
  wordmark: "pinocchio.",
  email: "zadid2011@gmail.com",
  location: "Chattogram, Bangladesh",
  year: 2026,
  nav: [
    { label: "About", href: "#about" },
    { label: "Process", href: "#process" },
    { label: "Work", href: "#work" },
    { label: "Contact", href: "#contact" },
  ],
  hero: {
    eyebrow: "hi, i'm pinocchio",
    calligraphyWord: "portfolio",
    subheadline: "Turning curious ideas into real, working software.",
    description:
      "CSE student based in Chattogram, Bangladesh—exploring web apps, mobile tools, and clean backends while learning something new every day.",
    primaryCta: "See my work",
    secondaryCta: "Get in touch",
    whisperNote: "wait… is this whole website drawn by a pen?",
  },
  about: {
    label: "ABOUT ME",
    headlineLines: [
      "CS undergrad,",
      "frontend nerd,",
      "building small things.",
    ],
    bio: "Just a CS student who fell down the frontend rabbit hole. I love turning rough ideas into clean, interactive interfaces—mostly through small personal projects, late-night experiments, and plenty of trial and error. Still early in the journey, always excited to build something cool.",
    skills: [],
  },
  process: {
    label: "HOW I WORK",
    headline: "Talk, sketch, build, launch.",
    steps: [
      {
        number: "1",
        title: "Talk",
        description:
          "Start by understanding the real problem—who it's for, what hurts today, and what a simple win looks like.",
        side: "left",
        doodle: "talk",
      },
      {
        number: "2",
        title: "Sketch",
        description:
          "Map out flows, data models, and quick UI drafts before diving into code.",
        side: "right",
        doodle: "sketch",
      },
      {
        number: "3",
        title: "Build",
        description:
          "Write clean, modular code—iterating fast, testing edge cases, and keeping things snappy.",
        side: "left",
        doodle: "build",
      },
      {
        number: "4",
        title: "Launch",
        description:
          "Publish on GitHub Pages, APK releases, or the web so people can actually use and share it.",
        side: "right",
        doodle: "launch",
      },
    ],
  },
  work: {
    label: "SELECTED WORK",
    headline: "Things I've made",
    afterNote: "still here?",
    projects: [
      {
        id: "lifeos-app",
        title: "LifeOS",
        tagline: "Offline Android finance & receipt scanner.",
        summary:
          "Built for personal and family budgeting in Bangladesh. LifeOS stores everything locally in SQLite for instant offline launches, quietly syncs backups to the cloud, and parses Bangla and English payment receipts automatically.",
        year: "2026",
        role: "Creator & Developer",
        tags: ["Android", "SQLite", "Cloud Backup"],
        mockup: "lifeos",
        liveUrl: "https://github.com/pinooocchio/LifeOS-App",
        githubUrl: "https://github.com/pinooocchio/LifeOS-App",
        highlights: [
          "Instant offline-first speed backed by local SQLite with automatic cloud sync",
          "AI receipt scanning supporting bKash, Nagad, Rocket, bank, and card slips (Bangla + English)",
          "Includes official logos for 40+ Bangladeshi banks & mobile wallets plus Light/OLED dark modes",
        ],
      },
      {
        id: "komorebi-archive",
        title: "Komorebi Archive",
        tagline: "Curated still & live wallpaper gallery.",
        summary:
          "A sleek, studio-inspired wallpaper browser built with React, Vite, Tailwind CSS, and Framer Motion. Automatically generates lightweight WebP thumbnails via sharp while serving original still and video wallpapers on inspect or download.",
        year: "2026",
        role: "Frontend & Tooling",
        tags: ["React", "Vite", "Tailwind CSS"],
        mockup: "komorebi",
        liveUrl: "https://pinooocchio.github.io/Komorebi_Archive/",
        githubUrl: "https://github.com/pinooocchio/Komorebi_Archive",
        highlights: [
          "Automated 520×325 WebP preview generation with optional ffmpeg poster frames for live video walls",
          "Real-time search (/ shortcut), 9 mood color swatches, sort selectors, and saved favorites",
          "Uncropped lightbox modal with video playback, keyboard navigation, and GitHub Actions deployment",
        ],
      },
      {
        id: "wordlex",
        title: "WordLex",
        tagline: "Wordle-style 5-letter word guessing game.",
        summary:
          "A crisp, installable 5-letter word guessing game crafted with HTML5, CSS3, and vanilla JavaScript. Tracks win streaks and stats locally, with Daily, Random, Hard, and Timer modes plus a hint system.",
        year: "2026",
        role: "Solo Build",
        tags: ["JavaScript", "PWA", "CSS3"],
        mockup: "wordlex",
        liveUrl: "https://pinooocchio.github.io/WordLex/",
        githubUrl: "https://github.com/pinooocchio/WordLex",
        highlights: [
          "Installable Progressive Web App with service worker support for offline play",
          "Daily, Random, Hard, and Timer modes paired with a built-in hint system",
          "Persistent local statistics and win-streak tracking",
        ],
      },
    ],
  },
  contact: {
    eyebrow: "say hello",
    headlineLines: [
      "Let's build",
      "something people",
      "want to touch.",
    ],
    socials: [
      { label: "GitHub", href: "https://github.com/pinooocchio" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/owarashad-iqbal-709b473a1" },
      { label: "Codeforces", href: "https://codeforces.com/profile/Pinocchioo" },
      { label: "Monkeytype", href: "https://monkeytype.com/profile/pinocchio12" },
      { label: "Discord", href: "https://discord.com/users/pinocchio.sad" },
    ],
  },
};
