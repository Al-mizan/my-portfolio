export type ProjectCategory =
  | "All"
  | "AI & Research"
  | "Backend & APIs"
  | "Full-Stack & Mobile";

export type DiagramId =
  | "skill-poisoning"
  | "medix"
  | "roderide"
  | "prostuti"
  | "spotsync"
  | "queuestorm"
  | "data-mining"
  | "smart-department";

export interface Metric {
  value: string;
  label: string;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  shortTitle: string;
  category: Exclude<ProjectCategory, "All">;
  tags: string[];
  year: string;
  badge: string;
  visibility: "Public" | "Private" | "Team Repo";
  featured?: boolean;
  diagram: DiagramId;
  summary: string;
  problem: string;
  approach: string;
  highlights: string[];
  metrics?: Metric[];
  stack: string[];
  links: ProjectLink[];
  note?: string;
}

export const SITE = {
  name: "Md. Al-mizan",
  role: "Software & AI Systems Engineer",
  eyebrow: "CSE 51 · Jahangirnagar University · Dhaka, Bangladesh",
  graduation: "B.Sc. in CSE · Expected May 2027",
  hsc: "HSC (Science), Dr. Mahbubur Rahman Mollah College · GPA 5.00 (2021)",
  email: "mdalmizanakon@gmail.com",
  location: "Dhaka, Bangladesh (Remote-friendly)",
  status: "Expected May 2027 · Open to AI systems, backend & mobile roles",
  resumeUrl: `${import.meta.env.BASE_URL}Al-mizan_resume.pdf`,
  portraitUrl: `${import.meta.env.BASE_URL}assets/almizan_resize1.jpg`,
  logoUrl: `${import.meta.env.BASE_URL}assets/logo.png`,
  socials: {
    github: "https://github.com/Al-mizan",
    linkedin: "https://www.linkedin.com/in/al-mizan/",
    x: "https://x.com/MdAlmizanAkon2",
    cpRepo: "https://github.com/Al-mizan/Competitive-Programming",
    codeforces: "https://codeforces.com/profile/almizan",
    codechef: "https://www.codechef.com/users/almizan",
  },
} as const;

export const SNAPSHOT_STATS = [
  {
    value: "May 2027",
    label: "B.Sc. CSE, Jahangirnagar Univ.",
  },
  {
    value: "Paper #180",
    label: "IEEE CS BDC Symposium 2026",
  },
  {
    value: "750+",
    label: "CP problems · ICPC 2024",
  },
  {
    value: "5 Certs",
    label: "B-TopSE, PKI, AI SWE, Kaggle",
  },
] as const;

export const EXPERIENCE = {
  company: "RodeRide",
  title: "Ride-Hailing Platform",
  engagement: "Paid Client Project",
  period: "2026 – Present",
  status: "In development · not yet launched to riders",
  role: "Sole Developer",
  diagram: "roderide" as DiagramId,
  stack: [
    "Go 1.26",
    "Echo v5",
    "GORM",
    "PostgreSQL",
    "Redis",
    "Firebase",
    "Flutter / Dart",
    "Riverpod",
    "WebSockets",
    "Google Maps",
  ],
  summary:
    "Sole developer building the Go backend, rider and driver mobile apps, and operations admin panel for a Bangladesh ride-hailing platform covering bike, car, CNG, auto, and van trips.",
  bullets: [
    "Implemented nearest-first driver dispatch that holds each offer for 45 seconds before rolling cleanly to the next closest online driver.",
    "Built SMS OTP authentication, upfront day/night fare estimation, cash-on-delivery ride lifecycle states, and live WebSocket + Google Maps tracking.",
    "Structured the Go/Echo backend across auth, drivers, riders, fares, rides, ratings, notifications, and governance audit logs with 8 SQL migrations and OpenAPI specs.",
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "skill-poisoning",
    title: "Cross-Lingual Skill Poisoning Benchmark",
    shortTitle: "Paper #180 · LLM Agent Security",
    category: "AI & Research",
    tags: ["AI & Research", "Backend & APIs"],
    year: "2026",
    badge: "Research · IEEE Paper #180",
    visibility: "Public",
    featured: true,
    diagram: "skill-poisoning",
    summary:
      "Security benchmark and sandboxed Docker harness exposing hidden prompt and tool hijacking in third-party SKILL.md manifests across English, Bangla, and code-mixed Banglish.",
    problem:
      "Third-party agent skill manifests blend tool schemas and untrusted prose in one prompt. Hidden instructions can hijack tool calls under user permissions, and English keyword scanners miss payloads written in native Bangla or Romanized Banglish.",
    approach:
      "Built a 2,464-task trilingual benchmark (en, bn, bn-en) inside a zero-dependency Python 3.11+ Docker harness with read-only dataset mounts, a 127.0.0.1 loopback sinkhole, and a deterministic pre-dispatch Policy Enforcement Module checking capability tokens, workspace bounds, and destinations.",
    highlights: [
      "Zero third-party Python dependencies in the benchmark harness, backed by 177 unit tests and SHA-256 dataset manifests.",
      "Multi-key API cooldown/quarantine pool plus Colab and Kaggle vLLM tunnel notebooks for repeatable open-weight evaluation.",
      "Live-tested across gemini-3.5-flash-lite, openai/gpt-oss-20b, qwen/qwen3.8-27b, and llama-3.3-70b-versatile.",
    ],
    metrics: [
      { value: "2,464", label: "Runtime tasks (en / bn / bn-en)" },
      { value: "177", label: "Harness unit tests" },
      { value: "83.1%", label: "EN malicious missed (static)" },
      { value: "84.7%", label: "BN / BN-EN missed (static)" },
    ],
    stack: ["Python 3.11", "Docker", "LLM Eval", "SHA-256", "vLLM"],
    links: [
      {
        label: "Benchmark & Artifacts",
        href: "https://github.com/Al-mizan/agent-skill-poisoning",
      },
    ],
    note: "First author with Fateema Binti Taher Eva · IEEE CS BDC Symposium 2026 (12–13 Nov 2026).",
  },
  {
    id: "medix",
    title: "Medix: Digital Health Platform",
    shortTitle: "Medix",
    category: "Full-Stack & Mobile",
    tags: ["Full-Stack & Mobile", "AI & Research"],
    year: "2026",
    badge: "Full-Stack · Monorepo",
    visibility: "Public",
    diagram: "medix",
    summary:
      "Full-stack telemedicine and clinic operations monorepo pairing appointment scheduling, Stripe billing, and WebRTC consultations with pgvector RAG and an automated pre-merge UI critic.",
    problem:
      "Patients, doctors, and clinic admins juggle disconnected booking calendars, fragmented medical lookups, and fragile UI regressions that slip past basic DOM assertions.",
    approach:
      "Built a pnpm monorepo with Express 5, Prisma 7, PostgreSQL (pgvector), Redis, and Next.js 16. Grounded clinical retrieval calls Groq and OpenRouter OpenAI-compatible endpoints, while an automated pre-merge test script walks desktop and mobile flows, captures console errors, and flags layout bugs.",
    highlights: [
      "Role-scoped dashboards for patients, doctors, and administrators with automated invoicing and Stripe payments.",
      "WebRTC video consultations alongside pgvector embedding retrieval over clinical knowledge documents.",
      "Hybrid visual/UX critic harness scoring desktop and mobile screenshots against error-free telemetry before merge.",
    ],
    metrics: [
      { value: "3 Roles", label: "Patient, Doctor, Admin" },
      { value: "pgvector", label: "Grounded clinical RAG" },
      { value: "WebRTC", label: "Video consultations" },
    ],
    stack: [
      "TypeScript",
      "Node.js",
      "Express 5",
      "Prisma 7",
      "PostgreSQL",
      "pgvector",
      "Redis",
      "Next.js 16",
      "Docker",
    ],
    links: [
      { label: "GitHub Repository", href: "https://github.com/Al-mizan/medix" },
    ],
  },
  {
    id: "prostuti",
    title: "Prostuti — BCS Exam Preparation Platform",
    shortTitle: "Prostuti",
    category: "Full-Stack & Mobile",
    tags: ["Full-Stack & Mobile", "Backend & APIs"],
    year: "2026",
    badge: "Mobile + API",
    visibility: "Public",
    diagram: "prostuti",
    summary:
      "Kotlin Multiplatform Android app for BCS exam prep backed by a standalone Express 5 and PostgreSQL REST API deployed on Render with Redis caching and streaming CSV import.",
    problem:
      "BCS aspirants rely on scattered static PDFs with no timed mock exams, structured question banks, or attempt history to target weak subjects.",
    approach:
      "Separated the Jetpack Compose Android client (shared KMP models, Room local cache, Koin DI) from a dedicated Express 5 + Prisma 7 backend deployed on Render. Admins upload questions in bulk via in-memory CSV streaming with zero Multer or Cloudinary dependency.",
    highlights: [
      "Subject-wise practice, timed BCS mock tests, incorrect-answer review, and attempt analytics on Android.",
      "Standalone Render API (api-prostuti.onrender.com) backed by Neon PostgreSQL and Upstash Redis with in-memory fallback.",
      "Passport Google OAuth + JWT auth, Zod validation, and Vitest + Supertest integration coverage.",
    ],
    stack: [
      "Kotlin",
      "Compose",
      "Room",
      "TypeScript",
      "Express 5",
      "Prisma 7",
      "PostgreSQL",
      "Redis",
      "Render",
    ],
    links: [
      { label: "Android App Repo", href: "https://github.com/Al-mizan/Prostuti" },
      { label: "Backend API Repo", href: "https://github.com/Al-mizan/backend_prostuti" },
    ],
  },
  {
    id: "spotsync",
    title: "SpotSync — Smart Parking & EV Charging API",
    shortTitle: "SpotSync",
    category: "Backend & APIs",
    tags: ["Backend & APIs"],
    year: "2026",
    badge: "Backend API · Go",
    visibility: "Public",
    diagram: "spotsync",
    summary:
      "Go reservation API preventing double-bookings on scarce EV charging slots using transactional PostgreSQL FOR UPDATE row-level locking, verified under concurrent load.",
    problem:
      "When dozens of drivers race to reserve the last EV charger or parking bay simultaneously, naive read-then-write endpoints suffer race conditions and overbook inventory.",
    approach:
      "Built a DDD-layered Go 1.26 service with Echo v5, GORM, PostgreSQL, and JWT/bcrypt RBAC. Reservations execute inside database transactions guarded by SELECT ... FOR UPDATE row-level locks and dynamic capacity checks, deployed via Docker to Render.",
    highlights: [
      "Stress-tested directly against PostgreSQL using go test -race with 100 concurrent requests aimed at the final EV slot.",
      "Clean domain layering separating HTTP transport, auth middleware, domain rules, and persistence.",
      "Full Docker Compose dev/prod setup with live Render deployment.",
    ],
    metrics: [
      { value: "1 / 99", label: "Success / conflict (100 race)" },
      { value: "0", label: "Errors across 3 race runs" },
      { value: "721 ms", label: "Median 100-req burst" },
    ],
    stack: ["Go 1.26", "Echo v5", "GORM", "PostgreSQL", "JWT / RBAC", "Docker", "Render"],
    links: [
      { label: "GitHub Repository", href: "https://github.com/Al-mizan/spot-sync" },
    ],
  },
  {
    id: "queuestorm",
    title: "QueueStorm Investigator",
    shortTitle: "QueueStorm",
    category: "Backend & APIs",
    tags: ["Backend & APIs", "AI & Research"],
    year: "2026",
    badge: "Hackathon · Private",
    visibility: "Private",
    diagram: "queuestorm",
    summary:
      "Bilingual fintech complaint-triage API built for the bKash × SUST CSE Carnival 2026 Codex Hackathon with Redis idempotency, 4-pass evidence matching, and a deterministic safety scrubber.",
    problem:
      "Support queues face noisy English, Bangla, and Banglish tickets where raw LLM outputs risk leaking PINs/OTPs, promising unauthorized refunds, or timing out into HTTP 5xx failures.",
    approach:
      "Built a TypeScript/Express 5 pipeline with Zod 4 validation, Redis idempotency-key and complaint-hash caching, 4-pass transaction matching (ID, amount, counterparty, date), TF-IDF RAG, and a deterministic scrubber that runs after generation. LLM calls cascade Gemini → Groq → rule fallback with a hard 4 s timeout.",
    highlights: [
      "Zero LLM-induced HTTP 5xx errors: provider failures or DB outages degrade cleanly to deterministic replies.",
      "Phishing and social-engineering complaints auto-escalate to critical severity and fraud_risk review regardless of model output.",
      "Covered by 27 Vitest tests with Docker and nginx deployment configs.",
    ],
    metrics: [
      { value: "4 s", label: "Hard LLM timeout cap" },
      { value: "27", label: "Vitest suite checks" },
      { value: "EN/BN", label: "Plus Banglish triage" },
    ],
    stack: ["TypeScript", "Express 5", "Zod 4", "Prisma 7", "Redis", "Vitest", "Docker", "nginx"],
    links: [],
    note: "Private repository · bKash × SUST CSE Carnival 2026 Codex Hackathon preliminary submission.",
  },
  {
    id: "data-mining",
    title: "Multi-Language Data Mining Execution Interface",
    shortTitle: "Data Mining Runner",
    category: "AI & Research",
    tags: ["AI & Research"],
    year: "2026",
    badge: "Data Tooling",
    visibility: "Public",
    diagram: "data-mining",
    summary:
      "Unified runner interface executing standalone Python and Java data mining modules over a leakage-free 100-row sample of Bangladesh PGCB power-grid data.",
    problem:
      "Switching between incompatible tools across coursework slows repeatable experiments, and raw power-grid columns cause trivial arithmetic leakage during classification and regression.",
    approach:
      "Designed a stratified 100-row, 6-column dataset (pgcb_lab_100) dropping leaky generation/supply fields, paired with a single web interface that dispatches individual Python and Java modules consistently.",
    highlights: [
      "Controlled 65/35 class balance across season and demand-level strata without arithmetic leakage.",
      "Executes standalone Python and Java mining modules behind one interface for reproducible lab runs.",
    ],
    stack: ["Python", "Java", "HTML", "Data Mining"],
    links: [
      { label: "GitHub Repository", href: "https://github.com/Al-mizan/data-mining" },
    ],
  },
  {
    id: "smart-department",
    title: "Smart_Department",
    shortTitle: "Smart_Department",
    category: "Full-Stack & Mobile",
    tags: ["Full-Stack & Mobile"],
    year: "2026",
    badge: "Team Repository",
    visibility: "Team Repo",
    diagram: "smart-department",
    summary:
      "Academic operations platform centralizing course management, routines, batch coordination, continuous assessments, resources, and results for CSE at Jahangirnagar University.",
    problem:
      "Departmental schedules, class reschedules, assessment marks, and shared resources get scattered across chat threads and spreadsheets across batches.",
    approach:
      "Collaborated on a unified Express + Prisma backend and React frontend with one-command parallel dev orchestration and role-aware academic workflows.",
    highlights: [
      "Coordinates routine scheduling, class reschedule updates, continuous assessment tracking, and resource sharing.",
      "Built collaboratively in a shared team repository on GitHub.",
    ],
    stack: ["TypeScript", "Express", "Prisma", "React", "PostgreSQL"],
    links: [
      {
        label: "Team Repository",
        href: "https://github.com/Eva2992/Smart_Department",
      },
    ],
  },
];

export const SKILL_GROUPS = [
  {
    title: "Languages",
    items: ["TypeScript", "Python", "Go", "C/C++", "Kotlin", "Dart", "Java", "SQL"],
  },
  {
    title: "AI & Search",
    items: [
      "LLM Agent Evaluation",
      "RAG (pgvector, TF-IDF)",
      "OpenAI-Compatible APIs (Gemini, Groq, OpenRouter, vLLM)",
      "English / Bangla / Banglish NLP",
      "Pandas, NumPy, TensorFlow",
    ],
  },
  {
    title: "Backend & Mobile",
    items: [
      "Node.js, Express 5, Next.js 16",
      "Go Echo v5, GORM",
      "Prisma 7, Zod, REST, WebSockets, WebRTC",
      "Flutter (Riverpod, Google Maps)",
      "Android / Kotlin Multiplatform (Compose, Room)",
    ],
  },
  {
    title: "Data & Infrastructure",
    items: [
      "PostgreSQL (pgvector), Redis, SQLite",
      "Docker, nginx, Render, Vercel",
      "GitHub Actions CI/CD, Linux",
      "Firebase, Stripe, Git",
    ],
  },
] as const;

export const HACKATHONS = [
  {
    name: "AI Builders Hackathon 2026 (MU)",
    result: "Top 50 Finalist",
    meta: "Metropolitan University, Sylhet · Dec 2026",
    detail:
      "Submitted HaqDar (FinTech): rural ancestral land collateral takes 30–45 days and up to 15,000 BDT to vet across disconnected ministries, with up to 40% rejected late. We paired land-document OCR with exact Farayez/Dayabhaga inheritance share math to cut pre-advocate triage under 3 minutes.",
    certificateUrl: null as string | null,
  },
  {
    name: "Decode December (KU)",
    result: "Top 50 Qualifier",
    meta: "Khulna University · Online Preliminary",
    detail:
      "Qualified through the online preliminary round into the Top 50 teams advancing to the Onsite Final.",
    certificateUrl: null as string | null,
  },
  {
    name: "DUET CSE Carnival 2026, AI Hackathon (DUET)",
    result: "Kaggle ML/Data + Top 15 Pitch",
    meta: "DUET, Gazipur · 26–27 Jun 2026",
    detail:
      "Two-phase Kaggle machine learning and data competition (70% private leaderboard score + 30% onsite Top 15 pitch across 182 registrations from 53 institutions).",
    certificateUrl:
      "https://github.com/Al-mizan/Al-mizan/blob/main/certificates/duet-cse-carnival-2026-ai-hackathon.pdf",
  },
] as const;

export const CP_STATS = [
  { label: "ICPC", value: "2024 Participant" },
  { label: "Volume", value: "750+ solved · 70+ contests" },
  { label: "Codeforces", value: "max 1126 (504 solved)", href: SITE.socials.codeforces },
  { label: "CodeChef", value: "1592 (Div. 3, 2★)", href: SITE.socials.codechef },
] as const;

export const CERTIFICATIONS = [
  {
    title: "B-TopSE Architecture Practitioners",
    issuer: "Supervised by TopSE, NII Japan · 1EdTech Certified",
    date: "Oct 2026",
    href: "https://github.com/Al-mizan/Al-mizan/blob/main/certificates/b-topse-architecture-practitioners.pdf",
  },
  {
    title: "Public Key Infrastructure (PKI) Training",
    issuer: "Office of the Controller of Certifying Authorities (CCA), ICT Division, Bangladesh",
    date: "Jun 2026",
    href: "https://github.com/Al-mizan/Al-mizan/blob/main/certificates/ict-division-pki-training.pdf",
  },
  {
    title: "Next Level AI-Driven Software Engineering Bootcamp",
    issuer: "Programming Hero · ID: PHL2B6L2B602851294",
    date: "Verified",
    href: "https://github.com/Al-mizan/Al-mizan/blob/main/certificates/programming-hero-ai-driven-swe.pdf",
  },
  {
    title: "Kaggle — Pandas",
    issuer: "Kaggle",
    date: "May 2025",
    href: "https://github.com/Al-mizan/Al-mizan/blob/main/certificates/kaggle-pandas.png",
  },
  {
    title: "Kaggle — Data Cleaning",
    issuer: "Kaggle",
    date: "Jun 2025",
    href: "https://github.com/Al-mizan/Al-mizan/blob/main/certificates/kaggle-data-cleaning.png",
  },
] as const;
