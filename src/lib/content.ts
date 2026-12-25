/** All portfolio content, sourced from resume.tex. Single source of truth. */

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://azrifatihah.is-a.dev"
).replace(/\/$/, "");

export const profile = {
  name: "Muhammad Azri Fatihah Susanto",
  shortName: "Azri",
  role: "Mobile Developer",
  roleLong: "Mobile Developer: Flutter, Android, iOS",
  location: "Depok (Greater Jakarta), Indonesia",
  email: "muhammad.azri.f.s@gmail.com",
  phone: "+62 887 0967 2250",
  photo: "/azri.webp",
  tagline:
    "I build mobile apps with Flutter, Kotlin and Swift, from fintech and marketplace products to games on both stores.",
  heroLine:
    "Mobile developer shipping Flutter, Android and iOS apps, from fintech and marketplaces to my own games.",
  summary:
    "Mobile developer with 3+ years of professional experience (since 2023) shipping cross-platform apps in Flutter and React Native, backed by hands-on native Android (Kotlin, Jetpack Compose) and iOS (Swift, SwiftUI) work. Most recently the sole mobile developer on a Flutter C2C marketplace, owning every main feature end to end, from real-time chat to in-app purchases.",
} as const;

export const socials = {
  github: "https://github.com/muhAzri",
  linkedin: "https://www.linkedin.com/in/muh-azri/",
  googlePlay: "https://play.google.com/store/apps/developer?id=Zrif+Apps",
  email: "mailto:muhammad.azri.f.s@gmail.com",
} as const;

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
  tags: string[];
};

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
    tags: ["Flutter", "BLoC/Cubit", "Supabase Realtime", "Clean Architecture", "Dio", "IAP"],
  },
  {
    role: "External Code Reviewer",
    company: "Dicoding Indonesia",
    period: "Sep 2025 - Present",
    type: "Part-Time",
    points: [
      "Review Flutter, iOS (Swift), and Android (Jetpack Compose) submissions across Dicoding's professional mobile learning paths, evaluating architecture, state management, dependency injection, and test coverage, with written, actionable feedback.",
      "Hold a 4.9/5 average rating across 131 student feedback responses, with 95 submissions reviewed in the last three months (Oct-Dec 2026).",
    ],
    tags: ["Flutter", "iOS / Swift", "Architecture", "Code Review"],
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
    tags: ["Flutter", "Platform Channels", "BLE"],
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
    tags: ["React Native", "Redux", "NFC / BLE", "VoIP", "OAuth2", "Fintech"],
  },
];

export type SkillGroup = { title: string; items: string[] };

export const skillGroups: SkillGroup[] = [
  {
    title: "Mobile",
    items: ["Flutter / Dart", "Android / Kotlin", "Jetpack Compose", "iOS / Swift", "SwiftUI", "UIKit", "Kotlin Multiplatform", "React Native"],
  },
  {
    title: "Architecture & State",
    items: ["Clean Architecture", "MVVM", "BLoC / Cubit", "Redux", "Hilt", "Koin", "Swinject"],
  },
  {
    title: "Data & Backend",
    items: ["Room / SQLite", "SwiftData", "Supabase", "Firebase", "REST APIs", "Golang", "PostgreSQL", "Next.js"],
  },
  {
    title: "Games & Tooling",
    items: ["Flame", "AdMob", "RevenueCat", "Play Billing", "StoreKit", "Git", "GitHub Actions", "Codemagic"],
  },
];

export type Project = {
  name: string;
  blurb: string;
  badge: string;
  featured?: boolean;
  tags: string[];
  href?: string;
  hrefLabel?: string;
  links?: { href: string; label: string }[];
};

export const projects: Project[] = [
  {
    name: "Ringside: Idle Boxing",
    blurb: "Idle boxing game built solo with Flutter and the Flame engine, live on both stores with paying players on each. Rewarded ads, in-app purchases, Play Games leaderboards, Firebase Remote Config, and localization into 10 languages.",
    badge: "App Store & Google Play",
    featured: true,
    tags: ["Flutter", "Flame", "BLoC", "AdMob", "IAP"],
    links: [{"href": "https://play.google.com/store/apps/details?id=com.lambdainteractive.ringside", "label": "Google Play"}, {"href": "https://apps.apple.com/app/id6834308947", "label": "App Store"}],
  },
  {
    name: "GoService",
    blurb: "Vehicle service log and reminder. One Kotlin Multiplatform core with Compose and SwiftUI UIs, account-free with all user data on the device.",
    badge: "On Google Play",
    featured: true,
    tags: ["Kotlin Multiplatform", "Compose", "SwiftUI"],
    links: [{"href": "https://play.google.com/store/apps/details?id=com.zrifapps.goservice", "label": "Google Play"}, {"href": "https://www.goservis.my.id/", "label": "Visit site"}],
  },
  {
    name: "KiraUntung",
    blurb: "Freelance client app: a Malaysian F&B costing and profit-margin platform, packaged in Flutter and released on Google Play.",
    badge: "1K+ downloads",
    tags: ["Flutter", "WebView"],
    href: "https://play.google.com/store/apps/details?id=com.socialeap.kirauntung",
    hrefLabel: "Google Play",
  },
  {
    name: "Matcha Tycoon",
    blurb: "Idle cafe game built first as a native SwiftUI iOS game, then ported to Kotlin and Jetpack Compose. Offline earnings and versioned save migrations are covered by unit tests.",
    badge: "On Google Play",
    tags: ["Kotlin", "Jetpack Compose", "SwiftUI", "Hilt", "RevenueCat"],
    href: "https://play.google.com/store/apps/details?id=com.lambdainteractive.matchatycoon",
    hrefLabel: "Google Play",
  },
  {
    name: "Bitmerge & Cozy Sudoku",
    blurb: "Two native puzzle games, each with a separate pure-Kotlin engine module that generates the same daily puzzle on every device, with no backend.",
    badge: "On Google Play",
    tags: ["Kotlin", "Jetpack Compose", "Play Billing"],
    links: [{"href": "https://play.google.com/store/apps/details?id=com.lambdainteractive.bitmerge", "label": "Bitmerge"}, {"href": "https://play.google.com/store/apps/details?id=com.lambdainteractive.cozysudoku", "label": "Cozy Sudoku"}],
  },
  {
    name: "Roadvale: Car Rental Tycoon",
    blurb: "My newest release: a car rental business sim where you check every customer and grow the fleet. Monetized with AdMob and in-app purchases.",
    badge: "Latest release",
    tags: ["Mobile game", "AdMob", "IAP"],
    href: "https://play.google.com/store/apps/details?id=com.lambdainteractive.roadvale",
    hrefLabel: "Google Play",
  },
];

export type Certification = {
  title: string;
  path: string;
  issued: string;
  validUntil: string;
  credentialId: string;
  url: string;
  blurb: string;
};

export const certifications: Certification[] = [
  {
    title: "Flutter Developer Expert",
    path: "Menjadi Flutter Developer Expert",
    issued: "Apr 2024",
    validUntil: "Apr 2027",
    credentialId: "0LZ06DD63Z65",
    url: "https://www.dicoding.com/certificates/0LZ06DD63Z65",
    blurb: "Clean Architecture, test-driven development, and app security.",
  },
  {
    title: "Android Developer Expert",
    path: "Menjadi Android Developer Expert",
    issued: "Jul 2025",
    validUntil: "Jul 2028",
    credentialId: "1OP8JDWJLPQK",
    url: "https://www.dicoding.com/certificates/1OP8JDWJLPQK",
    blurb: "Clean Architecture, reactive programming, and dependency injection.",
  },
  {
    title: "iOS Developer Expert",
    path: "Menjadi iOS Developer Expert",
    issued: "Aug 2025",
    validUntil: "Aug 2028",
    credentialId: "1OP8JD92VPQK",
    url: "https://www.dicoding.com/certificates/1OP8JD92VPQK",
    blurb: "Clean Architecture across Presentation / Domain / Data in Swift.",
  },
  {
    title: "React Web Developer Expert",
    path: "Menjadi React Web Developer Expert",
    issued: "Jul 2025",
    validUntil: "Jul 2028",
    credentialId: "98XWO6Q79ZM3",
    url: "https://www.dicoding.com/certificates/98XWO6Q79ZM3",
    blurb: "Clean code, Redux, automated testing, and CI/CD deployment.",
  },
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

/** Compiled CV (from cv/resume.tex). Replace public/resume.pdf to update. */
export const resumeUrl = "/resume.pdf";
export const resumeFilename = "Muhammad-Azri-Fatihah-Susanto-CV.pdf";

export const nav = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Résumé", href: "#resume" },
  { label: "Contact", href: "#contact" },
] as const;
