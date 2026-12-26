/**
 * Single source of truth for the pages, metadata, structured data, llms.txt and
 * the Markdown mirrors. Facts come from cv/resume.tex.
 *
 * Positioning: lead with native Android, native iOS and Flutter (React and
 * Next.js for web). Keep React Native out of headlines, summaries and keywords;
 * it only appears where it is real work history.
 */

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://azrifatihah.is-a.dev"
).replace(/\/$/, "");

export const profile = {
  name: "Muhammad Azri Fatihah Susanto",
  shortName: "Azri",
  role: "Mobile Developer",
  roleLong: "Mobile Developer: Android, iOS, Flutter",
  location: "Depok (Greater Jakarta), Indonesia",
  email: "muhammad.azri.f.s@gmail.com",
  photo: "/azri.webp",
  cutout: "/azri-cutout.webp",
  availability: "Open to mobile engineering roles",
  tagline:
    "I build mobile apps with Flutter, Kotlin and Swift, from fintech and marketplace products to games on both stores.",
  heroLine:
    "shipping Flutter, Android and iOS apps, from fintech and marketplaces to my own games.",
  description:
    "Mobile developer in Greater Jakarta building native Android (Kotlin, Jetpack Compose), native iOS (Swift, SwiftUI) and Flutter apps. Open to roles and freelance.",
  summary:
    "Mobile developer with 3+ years of professional experience (since 2023). I build native Android apps with Kotlin and Jetpack Compose, native iOS apps with Swift and SwiftUI, and cross-platform apps with Flutter. Most recently the sole mobile developer on a Flutter C2C marketplace, owning every main feature end to end, from real-time chat to in-app purchases.",
  approach:
    "I care about clean architecture and idiomatic platform code, and I build native Android and iOS apps with MVVM. Past work includes multi-role e-wallet flows, an NFC/BLE access-control bridge, and an offline utility that keeps user data on the device.",
} as const;

export const socials = {
  github: "https://github.com/muhAzri",
  linkedin: "https://www.linkedin.com/in/muh-azri/",
  googlePlay: "https://play.google.com/store/apps/developer?id=Zrif+Apps",
  email: "mailto:muhammad.azri.f.s@gmail.com",
} as const;

export const keywords = [
  "Muhammad Azri Fatihah Susanto",
  "Mobile Developer",
  "Android Developer",
  "Kotlin Developer",
  "Jetpack Compose",
  "Flutter Developer",
  "iOS Developer",
  "Swift",
  "SwiftUI",
  "Kotlin Multiplatform",
  "Jakarta",
  "Depok",
  "Indonesia",
  "Freelance Mobile Developer",
];

export const stats = [
  { value: "3+", label: "Years shipping mobile" },
  { value: "4", label: "Dicoding Expert certs" },
  { value: "Top 5", label: "IDCamp 2024 graduate" },
  { value: "6", label: "Own apps & games live" },
] as const;

export const highlights = [
  "Dicoding Expert across Flutter, Android, iOS & React",
  "External Code Reviewer at Dicoding Indonesia",
  "Self-published on Google Play and the App Store",
  "Top 5 Graduate, IDCamp 2024 (Android path)",
] as const;

export type Experience = {
  role: string;
  company: string;
  period: string;
  type: string;
  points: string[];
};

export const experienceIntro =
  "Cross-platform delivery for enterprise clients, product work on a C2C marketplace, and code review for Dicoding's professional mobile paths.";

export const experiences: Experience[] = [
  {
    role: "Flutter Developer",
    company: "Koda Tech Academy",
    period: "Jun 2026 - Present",
    type: "Contract, now freelance",
    points: [
      "Sole mobile developer in a 5-person client team (PM, backend, UI/UX, QA), building a multiplatform C2C marketplace app in Flutter with Clean Architecture and BLoC/Cubit across 17+ feature modules, with development/staging/production flavors and bilingual (ID/EN) localization.",
      "Built a real-time in-app chat on Supabase Realtime with optimistic message delivery, image attachments, read receipts, and day-grouped history.",
      "Delivered a listing \"Boost\" feature with in-app purchases via Google Play Billing and Apple StoreKit, including backend-verified activation and purchase-state recovery.",
      "Owned the full listing lifecycle (draft to mark-as-sold) with HydratedBloc draft persistence, paginated wishlist, and post-transaction reviews; built a community feature with role-based views, membership approval, threaded comments, and moderation tools.",
      "Integrated REST APIs via Dio with token auto-refresh, GPS-based addressing (Geolocator, Google Maps SDK), and deep linking via Android App Links / iOS Universal Links.",
    ],
  },
  {
    role: "External Code Reviewer",
    company: "Dicoding Indonesia",
    period: "Sep 2025 - Present",
    type: "Part-Time",
    points: [
      "Review Flutter, iOS (Swift), and Android (Jetpack Compose) submissions across Dicoding's professional mobile learning paths, evaluating architecture, state management, dependency injection, and test coverage, with written, actionable feedback.",
      "Hold a 4.9/5 average rating across 131 student feedback responses, with 200+ contributions in the past year.",
    ],
  },
  {
    role: "Freelance Mobile Developer",
    company: "Upwork",
    period: "Jun 2023 - Present",
    type: "Project-based",
    points: [
      "Built a Flutter Android app that changes the lock-screen wallpaper on a schedule, using custom Java platform channels; extended an existing wallpaper app with a BLE tracker and location reporting.",
      "Delivered KiraUntung, a client app published on Google Play.",
    ],
  },
  {
    role: "Mobile App Engineer",
    company: "Teravin Technovation",
    period: "Mar 2023 - Mar 2025",
    type: "Full-Time",
    points: [
      "Delivered two consecutive React Native vendor engagements (~1 year each) for enterprise clients in a 3-developer mobile team led by a senior mobile lead, using Redux and React Context.",
      "Fintech / E-Wallet: built 4 feature areas across ~24 screens and 14 bottom sheets: User & Company Management, Early Wage Access, Withdrawal flows, and multi-role Transaction History with filters.",
      "Implemented a reusable Multi-Factor Authentication component (biometrics, Approov, email/phone OTP) reused across EWA and withdrawal flows; integrated Intercom for in-app support.",
      "Smart Building / VMS: contributed to the user-facing app in a multi-app ecosystem, covering QR visitor flows, real-time messaging, and smart-lock / gate access via NFC and BLE.",
      "Implemented the React Native bridge layer for an ICT access-control vendor protocol (NFC/BLE), and integrated Linphone-based VoIP and video calling with the native team.",
      "Implemented OAuth2 social sign-in (Google & Apple) with JWT session management; led prototype development for the user-registration flow and mentored one junior developer.",
    ],
  },
];

export type SkillGroup = { title: string; items: string[] };

export const skillGroups: SkillGroup[] = [
  {
    title: "Mobile",
    items: ["Android / Kotlin", "Jetpack Compose", "Flutter / Dart", "iOS / Swift", "SwiftUI", "UIKit", "Kotlin Multiplatform"],
  },
  {
    title: "Architecture & State",
    items: ["Clean Architecture", "MVVM", "BLoC / Cubit", "Redux", "Hilt", "Koin", "Swinject"],
  },
  {
    title: "Data & Backend",
    items: ["Room / SQLite", "SwiftData", "Supabase", "Firebase", "REST APIs", "Golang", "PostgreSQL", "React", "Next.js"],
  },
  {
    title: "Games & Tooling",
    items: ["Flame", "AdMob", "RevenueCat", "Play Billing", "StoreKit", "Git", "GitHub Actions", "Codemagic"],
  },
];

export type ProjectArtKind = "glove" | "gauge" | "car" | "calculator" | "cup" | "tiles";

export type Project = {
  slug: string;
  name: string;
  badge: string;
  blurb: string;
  /** Longer facts shown on the project page. */
  details: string[];
  role: string;
  platforms: string;
  /** schema.org applicationCategory */
  category: "GameApplication" | "UtilitiesApplication" | "BusinessApplication";
  tags: string[];
  links: { href: string; label: string }[];
  art: ProjectArtKind;
  /** Card colors are fixed: they stay the same in light and dark themes. */
  colors: { bg: string; fg: string };
  featured?: boolean;
};

const play = (id: string) => `https://play.google.com/store/apps/details?id=${id}`;
const OWN = "Designed, built and released by me";

export const workIntro = "Games and apps I designed, built, and released myself, plus client work.";

export const projects: Project[] = [
  {
    slug: "ringside-idle-boxing",
    name: "Ringside: Idle Boxing",
    badge: "App Store & Google Play",
    blurb:
      "Idle boxing game built solo with Flutter and the Flame engine, live on both stores with paying players on each. Rewarded ads, in-app purchases, Play Games leaderboards, Firebase Remote Config, and localization into 10 languages.",
    details: [
      "Built with Flutter and the Flame engine, with flame_bloc / BLoC for state management.",
      "Monetized with AdMob rewarded ads and in-app purchases, with paying players on both stores.",
      "Play Games achievements and leaderboards; Firebase Analytics, Crashlytics and Remote Config; local notifications and SoLoud audio.",
      "Localized into 10 languages, with about 20k lines of hand-written Dart and 50+ test files.",
    ],
    role: "Solo developer",
    platforms: "Android, iOS",
    category: "GameApplication",
    tags: ["Flutter", "Flame", "BLoC", "AdMob", "IAP"],
    links: [
      { label: "Google Play", href: play("com.lambdainteractive.ringside") },
      { label: "App Store", href: "https://apps.apple.com/app/id6834308947" },
    ],
    art: "glove",
    colors: { bg: "#7d1f17", fg: "#fbeee3" },
    featured: true,
  },
  {
    slug: "goservice",
    name: "GoService",
    badge: "On Google Play",
    blurb:
      "Vehicle service log and reminder. One Kotlin Multiplatform core with Compose and SwiftUI UIs, account-free with all user data on the device.",
    details: [
      "A service log and maintenance reminder for Indonesian motorcycle and car owners: Android app, marketing site and feedback backend, from first commit to Google Play in about 5 weeks.",
      "One shared Kotlin core (domain, data, ViewModels, Koin DI) drives native Jetpack Compose and SwiftUI interfaces.",
      "Fully offline and account-free: data lives in on-device SQLite via Room, with CSV export and import that merges by ID.",
      "Reminders are scheduled by distance and/or date with local notifications (WorkManager / UNUserNotificationCenter).",
      "Server-rendered Next.js landing page plus a feedback API on Supabase with an authenticated admin dashboard.",
    ],
    role: "Solo developer",
    platforms: "Android",
    category: "UtilitiesApplication",
    tags: ["Kotlin Multiplatform", "Compose", "SwiftUI"],
    links: [
      { label: "Google Play", href: play("com.zrifapps.goservice") },
      { label: "Visit site", href: "https://www.goservis.my.id/" },
    ],
    art: "gauge",
    colors: { bg: "#123c34", fg: "#e6f3ea" },
    featured: true,
  },
  {
    slug: "roadvale-car-rental-tycoon",
    name: "Roadvale: Car Rental Tycoon",
    badge: "Latest release",
    blurb:
      "My newest release: a car rental business sim where you check every customer and grow the fleet. Built with Flutter and monetized with AdMob and in-app purchases.",
    details: [
      "A car rental business simulation: check every customer and grow the fleet.",
      "Built with Flutter and monetized with AdMob and in-app purchases.",
    ],
    role: OWN,
    platforms: "Android",
    category: "GameApplication",
    tags: ["Flutter", "AdMob", "IAP"],
    links: [{ label: "Google Play", href: play("com.lambdainteractive.roadvale") }],
    art: "car",
    colors: { bg: "#e8ddc2", fg: "#14170f" },
    featured: true,
  },
  {
    slug: "kirauntung",
    name: "KiraUntung",
    badge: "1K+ downloads",
    blurb:
      "Freelance client app: a Malaysian F&B costing and profit-margin platform, packaged in Flutter and released on Google Play.",
    details: [
      "Freelance work for Social Leap Sdn Bhd, a Malaysian client.",
      "Packaged their web-based F&B costing and profit-margin platform into a Flutter Android app and released it on Google Play.",
      "1K+ downloads on Google Play.",
    ],
    role: "Freelance developer",
    platforms: "Android",
    category: "BusinessApplication",
    tags: ["Flutter", "WebView"],
    links: [{ label: "Google Play", href: play("com.socialeap.kirauntung") }],
    art: "calculator",
    colors: { bg: "#cfe0ee", fg: "#14170f" },
  },
  {
    slug: "matcha-tycoon",
    name: "Matcha Tycoon",
    badge: "App Store & Google Play",
    blurb:
      "Idle cafe game built first as a native SwiftUI iOS game, then ported to Kotlin and Jetpack Compose. Offline earnings and versioned save migrations are covered by unit tests.",
    details: [
      "Built first as a native SwiftUI iOS game with StoreKit via RevenueCat, Google Mobile Ads and Swift Testing.",
      "Then ported to native Kotlin and Jetpack Compose with Hilt, RevenueCat, AdMob, Play Games and Firebase Remote Config.",
      "Offline earnings and versioned save migrations are covered by unit tests.",
    ],
    role: OWN,
    platforms: "Android, iOS",
    category: "GameApplication",
    tags: ["Kotlin", "Jetpack Compose", "SwiftUI", "Hilt", "RevenueCat"],
    links: [
      { label: "App Store", href: "https://apps.apple.com/app/id6829263097" },
      { label: "Google Play", href: play("com.lambdainteractive.matchatycoon") },
    ],
    art: "cup",
    colors: { bg: "#dbe6bd", fg: "#14170f" },
  },
  {
    slug: "bitmerge-cozy-sudoku",
    name: "Bitmerge & Cozy Sudoku",
    badge: "On Google Play",
    blurb:
      "Two native puzzle games, each with a separate pure-Kotlin engine module that generates the same daily puzzle on every device, with no backend.",
    details: [
      "Two native Kotlin and Jetpack Compose games, each with a separate pure-Kotlin engine module for game logic.",
      "Deterministic daily puzzles, identical on every device, with no backend.",
      "A Play Billing purchase to remove ads, AdMob, Play Games and Firebase Crashlytics.",
      "Bitmerge adds Baseline Profiles for startup performance and is localized into 6 languages.",
    ],
    role: OWN,
    platforms: "Android",
    category: "GameApplication",
    tags: ["Kotlin", "Jetpack Compose", "Play Billing"],
    links: [
      { label: "Bitmerge", href: play("com.lambdainteractive.bitmerge") },
      { label: "Cozy Sudoku", href: play("com.lambdainteractive.cozysudoku") },
    ],
    art: "tiles",
    colors: { bg: "#2b2a55", fg: "#eeedff" },
  },
];

export const certificationIntro =
  "Expert is the highest tier across every professional mobile learning path at Dicoding Indonesia. Each certificate can be verified online.";

export type Certification = {
  platform: string;
  issued: string;
  validUntil: string;
  credentialId: string;
  url: string;
  blurb: string;
};

const cert = (
  platform: string,
  issued: string,
  validUntil: string,
  credentialId: string,
  blurb: string,
): Certification => ({
  platform,
  issued,
  validUntil,
  credentialId,
  blurb,
  url: `https://www.dicoding.com/certificates/${credentialId}`,
});

export const certifications: Certification[] = [
  cert("Flutter", "Apr 2024", "Apr 2027", "0LZ06DD63Z65", "Clean Architecture, test-driven development, and app security."),
  cert("Android", "Jul 2025", "Jul 2028", "1OP8JDWJLPQK", "Clean Architecture, reactive programming, and dependency injection."),
  cert("iOS", "Aug 2025", "Aug 2028", "1OP8JD92VPQK", "Clean Architecture across Presentation / Domain / Data in Swift."),
  cert("React Web", "Jul 2025", "Jul 2028", "98XWO6Q79ZM3", "Clean code, Redux, automated testing, and CI/CD deployment."),
];

export const education = [
  {
    school: "Telkom University",
    detail: "Bachelor's degree in Informatics (S1), Distance Learning Program, in progress",
    period: "Sep 2026 - Present",
  },
  {
    school: "SMAN 15 Kota Bekasi",
    detail: "High School Diploma, Natural Sciences",
    period: "2018 - 2021",
  },
];

export const languages = [
  { name: "Indonesian", level: "Native" },
  { name: "English", level: "Proficient (reading & writing), Conversational" },
];

export const faqs = [
  {
    question: `Who is ${profile.name}?`,
    answer:
      "A mobile developer based in Depok (Greater Jakarta), Indonesia, with 3+ years of professional experience since 2023, building native Android apps (Kotlin, Jetpack Compose), native iOS apps (Swift, SwiftUI) and Flutter apps, with React and Next.js for the web.",
  },
  {
    question: "Am I available for hire?",
    answer: `Yes. I'm open to mobile engineering roles and freelance work. Email ${profile.email}, the fastest way to reach me.`,
  },
  {
    question: "What have I shipped?",
    answer:
      "Self-published games and apps including Ringside: Idle Boxing, GoService, Matcha Tycoon, Bitmerge, Cozy Sudoku and Roadvale, plus client work such as KiraUntung.",
  },
  {
    question: "How can my experience be verified?",
    answer:
      "Four Dicoding Expert certificates (Flutter, Android, iOS, React Web), each verifiable online, and public store listings for the released apps.",
  },
  {
    question: "Which languages do I work in?",
    answer: "Indonesian (native) and English (proficient reading and writing, conversational).",
  },
];

/** Compiled CV (from cv/resume.tex). Replace public/resume.pdf to update. */
export const resumeUrl = "/resume.pdf";
export const resumeFilename = "Muhammad-Azri-Fatihah-Susanto-CV.pdf";

export const nav = [
  { label: "Work", id: "work" },
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Skills", id: "skills" },
  { label: "Certificates", id: "certs" },
  { label: "Résumé", id: "resume" },
] as const;
