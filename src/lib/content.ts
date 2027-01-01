// Everything the site says lives here. Client work is under NDA: keep those entries to what
// each product's public website already shows (name, what it is, link, public screenshot).

export const site = {
  name: "Stephen Adingupu",
  role: "Full stack developer",
  email: "stephen.adingupu@gmail.com",
  github: "https://github.com/neostefan",
  // Fixed in at build time; set the SITE_URL variable in GitHub Actions.
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  description:
    "Stephen Adingupu is a full stack developer who builds web and mobile products, from the database and API to the app stores.",
};

export type Project = {
  name: string;
  image: string;
  url: string;
  host: string;
  summary: string;
};

export const ownProducts: (Project & { kind: string; points: string[]; stack: string })[] = [
  {
    name: "PalBudget",
    kind: "Personal finance",
    image: "/work/palbudget.webp",
    url: "https://palbudget.framedwishes.com",
    host: "palbudget.framedwishes.com",
    summary:
      "Upload a bank statement and see where your money went. PalBudget sorts every payment, without asking for a bank login.",
    points: [
      "Reads PDF and CSV statements and sorts each transaction into a bucket",
      "Shows who you send money to, month by month",
      "Sends push notifications for spending limits and upcoming bills",
    ],
    stack: "Next.js, PostgreSQL, Drizzle, Redis, Better Auth, OpenRouter",
  },
  {
    name: "Tillzo",
    kind: "Small business sales",
    image: "/work/tillzo.webp",
    url: "https://tillzo.framedwishes.com",
    host: "tillzo.framedwishes.com",
    summary:
      "A point of sale that lives on the shop owner’s phone and serves customers through the business’s own WhatsApp number.",
    points: [
      "Keeps selling at the counter when the connection drops",
      "Tracks stock, bookings and money owed in one place",
      "Scans product barcodes with the phone camera",
    ],
    stack: "Next.js, Fastify, PostgreSQL, Redis, TypeScript",
  },
];

export const clientWork: (Project & { kind: string; part?: string; links?: { label: string; url: string }[] })[] = [
  {
    name: "ClevStudy",
    kind: "Education",
    image: "/work/clevstudy.webp",
    url: "https://clevstudy.com",
    host: "clevstudy.com",
    summary: "An intelligent tutor for KS3 and KS4 students in the UK.",
    links: [
      { label: "App Store", url: "https://apps.apple.com/ng/app/clevstudy/id6803109762" },
      { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.clevstudy.app" },
    ],
  },
  {
    name: "PQPadi",
    kind: "Education",
    image: "/work/pqpadi.webp",
    url: "https://pqpadi.com",
    host: "pqpadi.com",
    summary: "JAMB exam preparation with lessons, quizzes and practice questions.",
  },
  {
    name: "Moniger",
    kind: "Fintech",
    image: "/work/moniger.webp",
    url: "https://moniger.com",
    host: "moniger.com",
    summary: "Spending, budgeting, saving and investing in one app.",
    part: "I worked on the admin dashboard.",
  },
  {
    name: "Muta",
    kind: "Language learning",
    image: "/work/muta-tutors.webp",
    url: "https://www.muta.co",
    host: "muta.co",
    summary: "A game-like way to learn African languages.",
    part: "I work on the tutor portal and the admin dashboard.",
    links: [{ label: "Tutor portal", url: "https://app.muta.co/tutors/login" }],
  },
  {
    name: "Trendteon",
    kind: "Influencer marketing",
    image: "/work/trendteon.webp",
    url: "https://www.trendteon.com",
    host: "trendteon.com",
    summary: "A marketplace where brands find and book African influencers.",
  },
];

export const experience = [
  { company: "Versavvy", role: "Full stack developer", area: "ClevStudy and PQPadi", dates: "Jan 2026 – present" },
  { company: "Babelos", role: "Full stack developer", area: "Muta and Moniger", dates: "Dec 2024 – present" },
  { company: "Excite Enterprises", role: "Full stack developer", area: "Web apps and APIs", dates: "Aug 2023 – present" },
  { company: "Ndia Enterprises", role: "Full stack and React Native developer", area: "Backend and mobile apps", dates: "Jun 2023 – present" },
  { company: "Wizlink", role: "Contract full stack developer", area: "Flask and Vue.js", dates: "Aug – Oct 2024" },
  { company: "Food Concepts Plc", role: "IT intern", area: "Networks, servers and MySQL", dates: "May – Oct 2021" },
];

export const skills = [
  { title: "Web", items: ["TypeScript and JavaScript", "React and Next.js", "TanStack Query", "React Hook Form and Zod"] },
  { title: "Mobile", items: ["React Native with Expo", "EAS builds and store submissions", "Over-the-air updates", "OneSignal push notifications"] },
  { title: "Backend", items: ["Node.js and Bun", "Express", "Python and Go", "Google Cloud Tasks and Scheduler"] },
  { title: "Data", items: ["PostgreSQL and MySQL", "MongoDB", "Drizzle and Prisma", "Mongoose"] },
  { title: "Payments and services", items: ["Paddle and Paystack", "Better Auth", "Resend email", "PostHog analytics"] },
  { title: "Deployment", items: ["Docker and Compose", "GitHub Actions", "Azure Container Apps", "Google Cloud Run"] },
];

export const training = [
  { title: "Hult Prize", detail: "Fourth place, 2019" },
  { title: "Cisco NDG Linux Essentials", detail: "7-week course" },
  { title: "Cisco Cybersecurity", detail: "3-week course" },
  { title: "Cisco IT Essentials", detail: "9-week course" },
];
