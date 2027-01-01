// Everything the site says lives here. Client work is under NDA: keep those entries to the public
// page, its link, and a short summary of Stephen's part as it appears in the CV.

export const site = {
  name: "Stephen Adingupu",
  role: "Full stack developer",
  email: "stephen.adingupu@gmail.com",
  github: "https://github.com/neostefan",
  // The public address, used for link previews and the sitemap.
  url: "https://stephen-adingupu.framedwishes.com",
  description:
    "Stephen Adingupu is a full stack developer who builds web and mobile products, from the database and API to the app stores.",
};

export const about = [
  "I’m a full stack developer based in Nigeria. Most of my work is on education and finance products, and I enjoy seeing something through from the first database table to the finished app.",
  "Away from work, I’m into games, electronics and good music. I like cooking, and I make music with my guitar. Or at least I pretend to.",
];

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

export const clientWork: (Project & { kind: string; did?: string[]; links?: { label: string; url: string }[] })[] = [
  {
    name: "ClevStudy",
    kind: "Education",
    image: "/work/clevstudy.webp",
    url: "https://clevstudy.com",
    host: "clevstudy.com",
    summary: "An intelligent tutor for KS3 and KS4 students in the UK.",
    did: [
      "Work mainly on the backend, including the data layer for the AI tutor",
      "Built Paddle subscriptions, with a plan for each child",
      "Built the emails that keep parents up to date",
      "Built mobile app screens and connected them to the API",
    ],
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
    did: [
      "Work mainly on the backend",
      "Built Paystack payments by card, bank transfer and OPay",
      "Built sign-in, referrals, the study planner and offline lessons",
      "Built mobile app screens and connected them to the API",
    ],
    links: [{ label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.versavvy.pqpadi" }],
  },
  {
    name: "Moniger",
    kind: "Fintech",
    image: "/work/moniger.webp",
    url: "https://moniger.com",
    host: "moniger.com",
    summary: "Spending, budgeting, saving and investing in one app.",
    did: [
      "Worked on the admin dashboard, built with Next.js and Redux",
      "Built the monthly spending report in Node.js, run on Google Cloud",
    ],
  },
  {
    name: "Muta",
    kind: "Language learning",
    image: "/work/muta-tutors.webp",
    url: "https://www.muta.co",
    host: "muta.co",
    summary: "A game-like way to learn African languages.",
    did: [
      "Develop the tutor portal and the admin dashboard with Next.js",
      "Connect both to the backend team’s REST APIs",
    ],
    links: [{ label: "Tutor portal", url: "https://app.muta.co/tutors/login" }],
  },
  {
    name: "Trendteon",
    kind: "Influencer marketing",
    image: "/work/trendteon.webp",
    url: "https://www.trendteon.com",
    host: "trendteon.com",
    summary: "A marketplace where brands find and book African influencers.",
    did: ["Worked on the backend"],
  },
  {
    name: "NewsTeon",
    kind: "Media and publishing",
    image: "/work/newsteon.webp",
    url: "https://www.newsteon.com",
    host: "newsteon.com",
    summary: "Run campaigns and get stories published in the media.",
    did: ["Worked on the backend"],
  },
  {
    name: "Talkteon",
    kind: "Meetings and podcasts",
    image: "/work/talkteon.webp",
    url: "https://www.talkteon.com",
    host: "talkteon.com",
    summary: "Video meetings you can record and turn into podcasts.",
    did: ["Worked on the backend"],
  },
];

export const experience = [
  { company: "Versavvy", role: "Full stack developer", area: "ClevStudy and PQPadi", dates: "Jan 2026 – present" },
  { company: "Babelos", role: "Full stack developer", area: "Muta and Moniger", dates: "Dec 2024 – present" },
  { company: "Excite Enterprises", role: "Full stack developer", area: "Trendteon, NewsTeon and Talkteon", dates: "Aug 2023 – present" },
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
