import type { GlyphName } from "../lib/glyphs";

export const profile = {
  first: "GAURAV",
  last: "TIWARI",
  headline: "Backend & AI/ML Engineering",
  email: "gauravt9431@gmail.com",
  phone: "+91 95805 61706",
  location: "Sultanpur, India",
  timezone: "IST · UTC+5:30",
  languages: "English · Hindi",
  github: "https://github.com/Gauravtiwari31",
  linkedin: "https://www.linkedin.com/in/gaurav-tiwari-31082005gt/",
  leetcode: "https://leetcode.com/u/Gaurav9431/",
  codechef: "https://www.codechef.com/users/mk_gae_69",
  source: "https://github.com/Gauravtiwari31/Portfolio",
  resume:
    "https://drive.google.com/drive/folders/1KLsrLu1hC-JMpZGsNFa0ohUURVJH8BEQ?usp=sharing",
};

export const tickerWords = [
  "BACKEND ENGINEERING",
  "APPLIED AI/ML",
  "RACE-PROOF TRANSACTIONS",
  "APPEND-ONLY LOGS",
  "FAIL-CLOSED CHECKS",
  "OPEN SOURCE",
];

export type Link = { label: string; href: string };

/* ---- Principles ------------------------------------------------------------
   The four habits named in the CV profile, each tied to the project that
   implements it. The glyph is a small live demo of the guarantee.            */

export type Principle = {
  title: string;
  body: string;
  project: string;
  href: string;
  glyph: GlyphName;
};

export const principles: Principle[] = [
  {
    title: "Race-proof transactions",
    body: "Fifty people click Join on the last seat. Exactly one gets it, because Postgres decides inside a single transaction.",
    project: "Lastseat",
    href: "https://github.com/Gauravtiwari31/Race-proof",
    glyph: "race",
  },
  {
    title: "Append-only logs",
    body: "Corrections are new rows, never edits. Database triggers reject every UPDATE and DELETE on the fare ledger.",
    project: "NabhSetu",
    href: "https://github.com/Gauravtiwari31/NabhSetu",
    glyph: "append",
  },
  {
    title: "Deterministic logic around the model",
    body: "The LLM grades and explains. A unit-tested engine decides what to study next.",
    project: "SyllabusOS",
    href: "https://github.com/Gauravtiwari31/SyllabusOS",
    glyph: "gate",
  },
  {
    title: "Fail-closed checks",
    body: "When every AI provider is down, the claim goes to a human. It never passes by default.",
    project: "Countersign",
    href: "https://github.com/Gauravtiwari31/CounterSign",
    glyph: "failclosed",
  },
];

/* ---- Work ---------------------------------------------------------------- */

export type Metric = { value: string; label: string };

export type FlowStep = { name: string; value: string; label: string };

type Project = {
  title: string;
  kind: string;
  /** team, role and occasion */
  context: string;
  summary: string;
  stack: string[];
  links: Link[];
  /** automated tests, summed for the About stats */
  tests?: number;
  image?: string;
};

export type FeaturedProject = Project & {
  id: string;
  metrics: Metric[];
  /** projects without a live UI run a dot-matrix diagram instead of a shot */
  diagram?: { glyph: GlyphName; steps: FlowStep[] };
};

export const projects: FeaturedProject[] = [
  {
    id: "rewards-hub",
    title: "Rewards Hub",
    kind: "Digital loyalty cards for cafes and restaurants",
    context: "Paid project for NexBrix, Australia",
    summary:
      "A Next.js site for customers and owners, a FastAPI and PostgreSQL API, and an Expo app staff use to scan passes at the till. Customers keep one pass for every venue. SMS sign-in codes, per-staff PINs and flags for double stamps keep the counts honest.",
    metrics: [
      { value: "60s", label: "Life of a one-time redemption code" },
      { value: "3", label: "Earning rules an owner can switch between" },
      { value: "0", label: "Apps a customer has to download" },
    ],
    stack: ["Next.js", "Python", "FastAPI", "PostgreSQL", "React Native", "Docker", "Twilio"],
    links: [{ label: "Live site", href: "https://rewards-hub-phi.vercel.app/" }],
    image: "/screenshots/rewardshub.webp",
  },
  {
    id: "golder",
    title: "Golder",
    kind: "Encrypted drive on Telegram",
    context: "Personal project, open source",
    summary:
      "Turns your own Telegram account into cloud storage with no server: a drive letter on Windows and an Android app that opens the same files. Contents, names and paths are encrypted on the device. A file exists only once its commit record arrives, so a broken upload never appears.",
    metrics: [
      { value: "28", label: "GitHub stars" },
      { value: "228", label: "pytest tests, on Windows and Linux" },
      { value: "2 GB+", label: "File size, past Telegram's own limit" },
    ],
    stack: ["Python", "asyncio", "Telethon", "SQLite", "WebDAV", "AES-256-GCM", "Java (Android)"],
    links: [
      { label: "Download", href: "https://github.com/Gauravtiwari31/golder/releases/latest" },
      { label: "GitHub", href: "https://github.com/Gauravtiwari31/golder" },
    ],
    tests: 228,
    diagram: {
      glyph: "chunks",
      steps: [
        { name: "Split", value: "32 MB", label: "pieces, so size is not a limit" },
        { name: "Encrypt", value: "AES-256", label: "GCM, with a passphrase-derived key" },
        { name: "Commit", value: "1", label: "log record makes the file exist" },
      ],
    },
  },
  {
    id: "lastseat",
    title: "Lastseat",
    kind: "Race-proof team formation",
    context: "Personal project, full-stack engineering challenge",
    summary:
      "Hackathon team formation where Postgres enforces every guarantee in one transaction, across any number of servers. Idempotency keys make writes safe to retry, one global lock order avoids deadlocks, and live updates stream through a transactional outbox, NOTIFY and SSE.",
    metrics: [
      { value: "1,811", label: "Board reads per second under load" },
      { value: "114ms", label: "p95 latency with 100 virtual users" },
      { value: "0", label: "Failures in 326,379 requests" },
    ],
    stack: ["TypeScript", "Node.js", "PostgreSQL", "React", "SSE", "Docker", "Grafana", "k6"],
    links: [
      { label: "Live site", href: "https://lastseat-b4mi.onrender.com" },
      { label: "GitHub", href: "https://github.com/Gauravtiwari31/Race-proof" },
    ],
    tests: 131,
    diagram: {
      glyph: "race",
      steps: [
        { name: "Click", value: "50", label: "people press Join at the same moment" },
        { name: "Decide", value: "1", label: "Postgres transaction settles it" },
        { name: "Seat", value: "1", label: "person gets in, on any number of servers" },
      ],
    },
  },
  {
    id: "amazon-ml",
    title: "Amazon ML Challenge 2026",
    kind: "Business entity resolution",
    context: "Team lead, Ship It Friday (4)",
    summary:
      "Matched noisy business records from India, the US and France to 2.2M source entities, optimising macro F0.5, where a false merge costs more than a miss. Pairs are scored by a 3-stage LightGBM cascade and 3 fine-tuned cross-encoders. France had no labels, so it was validated leave-one-country-out.",
    metrics: [
      { value: "344", label: "Rank among 29,000+ teams" },
      { value: "0.987133", label: "Final score" },
      { value: "3", label: "Countries, one of them unlabelled" },
    ],
    stack: ["Python", "LightGBM", "PyTorch", "multilingual-e5", "RapidFuzz", "TF-IDF"],
    links: [
      { label: "GitHub", href: "https://github.com/Gauravtiwari31/Ship_It_Friday_amazon_MLC_26" },
    ],
    diagram: {
      glyph: "funnel",
      steps: [
        { name: "Block", value: "2.2M", label: "source entities, multi-view TF-IDF" },
        { name: "Retrieve", value: "4.77", label: "pairs per entity, no recall lost" },
        { name: "Match", value: "0.991", label: "out-of-fold F0.5, India and US" },
      ],
    },
  },
  {
    id: "nabhsetu",
    title: "NabhSetu",
    kind: "Real-time airfare price index",
    context: "Team lead, Team Tarang (6), Smart India Hackathon 2026",
    summary:
      "A near-real-time price index for Indian domestic airfares, served as JSON, CSV and SDMX-JSON. A compliance governor checks robots.txt, terms and rate windows before any collector runs. Payloads, records and index runs carry SHA-256 hash chains, so tampering shows.",
    metrics: [
      { value: "75/75", label: "Non-permitted fetches blocked" },
      { value: "1,823", label: "Live fares across 15 route cells" },
      { value: "223", label: "pytest tests" },
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy 2", "Playwright", "React", "Docker"],
    links: [
      { label: "Live site", href: "https://nabhsetu-tarang-frontend.onrender.com/" },
      { label: "GitHub", href: "https://github.com/Gauravtiwari31/NabhSetu" },
    ],
    tests: 223,
    image: "/screenshots/nabhsetu.webp",
  },
  {
    id: "syllabusos",
    title: "SyllabusOS",
    kind: "Adaptive exam-prep platform",
    context: "Team lead, Crazy Coders, Horizon by Hoollow 2026",
    summary:
      "Turns a syllabus, notes and past papers into a prerequisite concept graph and a daily plan. One button returns the next concept, a duration and the reason. A Socratic tutor answers from the student's own notes, through pgvector with a BM25 fallback.",
    metrics: [
      { value: "177", label: "Vitest tests, run in CI" },
      { value: "12s", label: "AI timeout before offline mode" },
      { value: "1", label: "Button to know what to study next" },
    ],
    stack: ["Next.js 16", "TypeScript", "PostgreSQL", "pgvector", "Prisma 7", "Gemini", "Zod"],
    links: [
      { label: "Live site", href: "https://syllabus-os-gh-cc.vercel.app/" },
      { label: "GitHub", href: "https://github.com/Gauravtiwari31/SyllabusOS" },
    ],
    tests: 177,
    image: "/screenshots/syllabusos.webp",
  },
];

export const areas = ["AI & ML", "Backend", "Web apps", "Mobile", "Security & systems"] as const;

export type Area = (typeof areas)[number];

export type IndexedProject = Project & {
  /** the one fact worth reading before opening the row */
  proof: string;
  areas: Area[];
};

export const moreProjects: IndexedProject[] = [
  {
    title: "HiperPulse",
    kind: "Heart rate from a camera",
    proof: "Winning project",
    context: "Team KhattaJoos (4), MLH Hacktoberfest Hack Day with Open Science Labs",
    summary:
      "Estimates heart rate from tiny skin-colour changes on the face, or from a fingertip on the camera. Video never leaves the device; the server only receives colour averages. Up to 18 named quality checks run on each result, and the number is hidden when the signal is poor. Experimental, not a medical device.",
    stack: ["Python", "FastAPI", "NumPy", "SciPy", "MediaPipe", "Gemma 4", "Docker"],
    links: [
      { label: "Live", href: "https://hiperpulse-mhj6j.ondigitalocean.app/" },
      { label: "GitHub", href: "https://github.com/Gauravtiwari31/HiperPulse" },
    ],
    tests: 100,
    areas: ["AI & ML", "Backend"],
    image: "/screenshots/hiperpulse.webp",
  },
  {
    title: "Countersign",
    kind: "Brand and claims review for marketing copy",
    proof: "0.96 precision, 0.92 recall",
    context: "Team lead, Ship It Friday, We Code Coders hackathon",
    summary:
      "Checks marketing copy against a brand's rulebook and approved evidence, then routes it to a second person; nobody can approve their own draft. Code verifies each cited quote word for word, personal data is masked before any call, and every decision goes into a hash-chained audit log. 4 of 4 prompt injections resisted.",
    stack: ["Python", "FastAPI", "PostgreSQL", "pgvector", "React", "Gemini", "Presidio"],
    links: [
      { label: "Live", href: "https://countersign.notwork.world" },
      { label: "GitHub", href: "https://github.com/Gauravtiwari31/CounterSign" },
    ],
    tests: 203,
    areas: ["AI & ML", "Backend", "Web apps"],
    image: "/screenshots/countersign.webp",
  },
  {
    title: "Venturo",
    kind: "Full-stack marketplace",
    proof: "11,800 products, 17 departments",
    context: "Personal project",
    summary:
      "A Create React App storefront rebuilt as a Next.js app plus an admin portal on an Express API. Users moved to PostgreSQL while keeping MongoDB ObjectIds as keys, so existing carts and orders kept resolving with no data rewrite. Stripe calls carry idempotency keys, so a retried webhook cannot double-charge.",
    stack: ["Next.js 16", "TypeScript", "Express", "MongoDB", "PostgreSQL", "Stripe", "Jest"],
    links: [
      { label: "Live", href: "https://online-commerce-mern-stack-backend.vercel.app/" },
      { label: "GitHub", href: "https://github.com/Gauravtiwari31/Venturo" },
    ],
    areas: ["Web apps", "Backend"],
    image: "/screenshots/venturo.webp",
  },
  {
    title: "Triage",
    kind: "Incident management and public status page",
    proof: "348 tests, 98% line coverage",
    context: "Personal project",
    summary:
      "A small team declares, coordinates and resolves incidents with a timeline that writes itself, and the public status page is derived from the same data; internal notes and names never appear on it. When two people edit the same incident, the second is told instead of overwriting the first.",
    stack: ["TypeScript", "Express 5", "MongoDB", "React 19", "TanStack Query", "Playwright"],
    links: [{ label: "GitHub", href: "https://github.com/Gauravtiwari31/triage" }],
    tests: 348,
    areas: ["Backend", "Web apps"],
    image: "/screenshots/triage.webp",
  },
  {
    title: "DoAll",
    kind: "Offline-first task app for Android",
    proof: "Signed APK built in CI",
    context: "Personal project",
    summary:
      "Ranks tasks by priority, deadline and schedule, and explains why each one is where it is. Tasks live in on-device SQLite and sync in the background, so it works fully offline. Reminders survive restarts and daylight-saving changes, and refresh tokens rotate with reuse detection.",
    stack: ["React Native", "TypeScript", "Redux Toolkit", "SQLite", "NestJS", "MongoDB"],
    links: [
      { label: "APK", href: "https://github.com/Gauravtiwari31/DoAll/releases/latest" },
      { label: "GitHub", href: "https://github.com/Gauravtiwari31/DoAll" },
    ],
    areas: ["Mobile", "Backend"],
    image: "/screenshots/doall.webp",
  },
  {
    title: "AgentKart AI",
    kind: "Agentic commerce platform",
    proof: "16 of 16 hostile agents contained",
    context: "Personal project",
    summary:
      "A revenue-growth agent, and a gateway where AI buyer agents discover, evaluate and pay for products through Razorpay Test Mode. Every financial action is bounded by Ed25519-signed spend mandates, budget ceilings and human approval above a threshold. +39.7% revenue in a paired A/B simulation.",
    stack: ["TypeScript", "Node.js", "Next.js", "Razorpay", "Gemini / Claude", "Ed25519"],
    links: [
      { label: "Live", href: "https://agent-kart-ai.vercel.app" },
      { label: "GitHub", href: "https://github.com/Gauravtiwari31/AgentKart-AI" },
    ],
    tests: 151,
    areas: ["AI & ML", "Web apps"],
    image: "/screenshots/agentkart.webp",
  },
  {
    title: "Nirnay",
    kind: "PID tuning workbench for humans and AI agents",
    proof: "Zero dependencies",
    context: "OpenAI WebMCP Challenge (Devpost)",
    summary:
      "A person and an AI agent tune the same control loop, with a live step response, Bode plot and root locus. The numerics are written from scratch: a Durand–Kerner root finder, RK4 simulation and bisection-refined margins. 8 WebMCP tools let the agent read exact values instead of estimating from pixels.",
    stack: ["JavaScript", "Canvas 2D", "WebMCP", "Node test runner"],
    links: [
      { label: "Live", href: "https://gauravtiwari31.github.io/Nirnay/" },
      { label: "GitHub", href: "https://github.com/Gauravtiwari31/Nirnay" },
    ],
    tests: 46,
    areas: ["Web apps", "AI & ML"],
    image: "/screenshots/nirnay.webp",
  },
  {
    title: "CalSci",
    kind: "Offline scientific calculator and CAS",
    proof: "Up to 1,000 significant digits",
    context: "Personal project, PWA and Android",
    summary:
      "A full computer algebra system in the browser with no server: integrals, limits, ODEs, matrices, statistics, units and finance, with exact answers first. Each expression is routed to the right engine, SymPy runs in a worker that restarts on timeout, and typed text never becomes code.",
    stack: ["TypeScript", "Vite", "Pyodide", "SymPy", "Web Workers", "Capacitor"],
    links: [
      { label: "Live", href: "https://calsci.gauravt9431.workers.dev" },
      { label: "GitHub", href: "https://github.com/Gauravtiwari31/CalSci" },
    ],
    areas: ["Web apps", "Mobile"],
    image: "/screenshots/calsci.webp",
  },
  {
    title: "UPI Fraud Rings",
    kind: "12-class fraud detection",
    proof: "0.5417 macro-F1",
    context: "ML Gradient Wars 2026",
    summary:
      "Classified 260,582 transactions into 12 types, including linked fraud rings, using receiver, sender and device activity over time and a 16-model blend. Found and corrected heavy noise in the training labels, and made the pipeline reproducible: a fresh clone differed from the submitted file in 2 rows.",
    stack: ["Python", "LightGBM", "XGBoost", "Polars", "scikit-learn"],
    links: [{ label: "GitHub", href: "https://github.com/Gauravtiwari31/mlgw-2026" }],
    areas: ["AI & ML"],
  },
  {
    title: "MeraCodeLikhDo",
    kind: "Crop monitoring and irrigation advisory",
    proof: "8-day advisories, Hindi and English",
    context: "Team lead (4), ISRO Bharatiya Antariksh Hackathon 2026",
    summary:
      "Classifies crops from Sentinel-2, Landsat and MODIS time series and detects moisture stress by fusing optical (NDVI, VCI) and SAR (VV/VH) indices at each growth stage. FAO-56 water-deficit estimates become irrigation advisories and canal-outlet release priorities.",
    stack: ["FastAPI", "Earth Engine", "scikit-learn", "XGBoost", "Next.js 14", "Mapbox GL"],
    links: [
      { label: "Live", href: "https://mera-code-likh-do-isro-bah.vercel.app" },
      { label: "GitHub", href: "https://github.com/Gauravtiwari31/MeraCodeLikhDo_Isro_BAH_2026" },
    ],
    areas: ["AI & ML", "Web apps"],
    image: "/screenshots/meracode.webp",
  },
  {
    title: "VitalSync",
    kind: "Healthcare management platform",
    proof: "Patients, doctors and hospitals",
    context: "Personal project",
    summary:
      "Appointment booking, real-time OPD queueing, bed allocation and digital records on a normalised PostgreSQL schema. Session auth with Argon2, role checks in middleware, Zod on every request, and 6 external services wrapped behind typed server-side interfaces.",
    stack: ["Next.js", "PostgreSQL", "Prisma", "Lucia Auth", "LiveKit", "Pusher", "Razorpay"],
    links: [
      { label: "Live", href: "https://vitalsync-six-sand.vercel.app" },
      { label: "GitHub", href: "https://github.com/Gauravtiwari31/VitalSync" },
    ],
    areas: ["Web apps", "Backend"],
    image: "/screenshots/vitalsync.webp",
  },
  {
    title: "AI-Powered Network Security Framework",
    kind: "Packet-inspection firewall",
    proof: "7-stage detection pipeline",
    context: "Personal project",
    summary:
      "Static rules, fragment checks, signature DPI, entropy, behavioural detection, JA3 TLS fingerprinting and flow-level ML, evaluated cheapest-first. A flow tracker rebuilds 70 CICFlowMeter features from live packets, with one core across Linux and Windows.",
    stack: ["Python", "Scapy", "scikit-learn", "NetfilterQueue", "WinDivert", "pytest"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/Gauravtiwari31/AI-Powered-Network-Security-Framework",
      },
    ],
    tests: 61,
    areas: ["Security & systems", "AI & ML"],
  },
  {
    title: "BiztelAI",
    kind: "Manufacturing document digitisation",
    proof: "8 fields per handwritten log",
    context: "Take-home assignment",
    summary:
      "Gemini vision reads handwritten production logs with per-field confidence, followed by rule-based validation (shift, quantity range, machine code, duplicate work orders), an edit-and-revalidate review flow and a KPI dashboard.",
    stack: ["Python", "FastAPI", "Gemini vision", "PyMuPDF", "SQLite", "React 19"],
    links: [
      { label: "Live", href: "https://biztel-ai-workflowsystem-ai-ic81.vercel.app/" },
      { label: "Demo", href: "https://youtu.be/UUyiovga2OQ" },
      { label: "GitHub", href: "https://github.com/Gauravtiwari31/BiztelAI-Workflowsystem-AI" },
    ],
    areas: ["AI & ML", "Web apps"],
    image: "/screenshots/biztel.webp",
  },
  {
    title: "AI Customer-Support Agent",
    kind: "Classifies, replies, escalates",
    proof: "Built on real @AmazonHelp chats",
    context: "Take-home assignment, Hiver SDE Intern",
    summary:
      "An intent-classifying, reply-generating, escalation-aware support agent, with a golden evaluation set, failure analysis, a decision log and an interactive results report.",
    stack: ["Python", "React 18", "Vite", "Tailwind", "Recharts"],
    links: [{ label: "Live", href: "https://hiversdeassigngauravtiwari.vercel.app/" }],
    areas: ["AI & ML"],
    image: "/screenshots/hiver.webp",
  },
  {
    title: "Except Mummy",
    kind: "Browser game with an AI bouncer",
    proof: "Built in one day",
    context: "Team of 2, Larpathon 2026 (Devpost)",
    summary: "You write the bouncer a rule. It takes that rule literally.",
    stack: ["TypeScript", "Cloudflare Workers AI"],
    links: [
      { label: "Play", href: "https://play.notwork.world" },
      { label: "GitHub", href: "https://github.com/Gauravtiwari31/except-mummy" },
    ],
    areas: ["Web apps", "AI & ML"],
    image: "/screenshots/exceptmummy.webp",
  },
  {
    title: "Airwave",
    kind: "YouTube upload announcer",
    proof: "Never announces twice",
    context: "Personal project",
    summary: "A bot that watches YouTube channels and announces new uploads on Discord and Telegram.",
    stack: ["Cloudflare Workers", "KV"],
    links: [
      { label: "Live", href: "https://airwave.gauravt9431.workers.dev" },
      { label: "GitHub", href: "https://github.com/Gauravtiwari31/airwave" },
    ],
    tests: 43,
    areas: ["Backend"],
    image: "/screenshots/airwave.webp",
  },
  {
    title: "Gatekeeper",
    kind: "Human approval for AI agents",
    proof: "Fails closed",
    context: "Personal project",
    summary: "Holds an agent's action until a person approves it, escalating across Telegram, Discord and email.",
    stack: ["Python"],
    links: [{ label: "GitHub", href: "https://github.com/Gauravtiwari31/caspian-gatekeeper" }],
    tests: 47,
    areas: ["AI & ML", "Security & systems"],
  },
  {
    title: "Writ",
    kind: "Signed spending limits for AI agents",
    proof: "PayPal AI Hackathon 2026",
    context: "With Harshi Singh",
    summary: "Agents pay through PayPal only inside a signed limit. Tested against a simulated PayPal.",
    stack: ["TypeScript"],
    links: [{ label: "GitHub", href: "https://github.com/Gauravtiwari31/writ" }],
    areas: ["AI & ML", "Security & systems"],
  },
  {
    title: "DraftMate",
    kind: "Legal drafting assistant for Indian law",
    proof: "Citation checks, voice edits",
    context: "Team of 4",
    summary: "Drafts legal documents, checks the citations, and takes edits by voice.",
    stack: ["FastAPI", "React"],
    links: [{ label: "GitHub", href: "https://github.com/Gauravtiwari31/DraftMate" }],
    areas: ["AI & ML", "Web apps"],
  },
  {
    title: "Portfolio Maker",
    kind: "Résumé-to-portfolio generator",
    proof: "6 templates",
    context: "With Harshi Singh",
    summary: "Turns a résumé into a portfolio site, entirely in the browser.",
    stack: ["JavaScript"],
    links: [
      { label: "Live", href: "https://gauravtiwari31.github.io/Portfolio-Maker/" },
      { label: "GitHub", href: "https://github.com/Gauravtiwari31/Portfolio-Maker" },
    ],
    areas: ["Web apps"],
    image: "/screenshots/portfoliomaker.webp",
  },
  {
    title: "Yantr",
    kind: "Jantar Mantar instruments in 3D",
    proof: "Sized to any location",
    context: "Personal project",
    summary: "A 3D visualiser that builds the Jantar Mantar instruments for wherever you are.",
    stack: ["React", "Three.js"],
    links: [
      { label: "Live", href: "https://yantr.vercel.app" },
      { label: "GitHub", href: "https://github.com/Gauravtiwari31/Yantr" },
    ],
    areas: ["Web apps"],
    image: "/screenshots/yantr.webp",
  },
  {
    title: "Smart City OS Engine",
    kind: "Operating-system algorithms",
    proof: "CS-minor coursework",
    context: "IIT Mandi",
    summary: "CPU schedulers, Peterson's and Banker's algorithms, and paging, written in Python.",
    stack: ["Python"],
    links: [
      { label: "GitHub", href: "https://github.com/Gauravtiwari31/graded_assignment_4_gaurav" },
    ],
    areas: ["Security & systems"],
  },
];

/* ---- Experience ----------------------------------------------------------- */

export type Shift = {
  label: string;
  from: number;
  to: number;
  /** the value at the right-hand end of the dot scale */
  max: number;
  unit: string;
  note: string;
};

export const currentRole = {
  org: "Open Science Labs",
  role: "Open Source Intern",
  when: "Dec 2026 – Present",
  where: "Hacktoberfest Internship, remote",
  body: "Reworked how HiperPulse v3.1 reads the pulse from a camera. It combines the POS method with an adaptive colour mix from the forehead and both cheeks, and uses the wall behind the person as a reference to cancel changing light and camera colour shifts.",
  shifts: [
    {
      label: "Average error",
      from: 8.2,
      to: 2.9,
      max: 10,
      unit: "bpm",
      note: "Before quality checks, on 128 simulated recordings",
    },
    {
      label: "Within 5 bpm of the true rate",
      from: 68,
      to: 90,
      max: 100,
      unit: "%",
      note: "Share of estimates",
    },
    {
      label: "Pass the quality checks",
      from: 20,
      to: 57,
      max: 100,
      unit: "%",
      note: "0.8 bpm average error, none off by more than 5",
    },
    {
      label: "Time to measure",
      from: 55,
      to: 47,
      max: 60,
      unit: "s",
      note: "Average length of a measurement",
    },
  ] satisfies Shift[],
};

export const pastRoles = [
  {
    org: "NexBrix",
    role: "Mobile App Developer Intern, React Native",
    when: "Oct 2026 – Dec 2026",
    where: "Remote",
    value: "8",
    valueLabel: "QA issues resolved",
    points: [
      "Built the Android and iOS app for NexBrix's hospitality operations platform, turning Figma designs into timesheet and shift-entry screens on the existing REST API.",
      "Fixed laggy tab navigation, role-based menu access, bottom-sheet animations, and the keyboard covering form inputs.",
      "Kept on after a one-week paid trial, and built Rewards Hub as a separate paid product.",
    ],
  },
  {
    org: "Neeyat AI",
    role: "Tech Intern",
    when: "Mar 2026 – Apr 2026",
    where: "Remote",
    value: "40",
    valueLabel: "scoped tickets, 4 sprints",
    points: [
      "Wrote the technical requirements, API workflows and acceptance criteria for the MCP server behind KickLoad's AI-driven load testing.",
      "Broke that spec into tickets and ran the backlog for a cross-functional team, tracking each one through to release.",
    ],
  },
];

export const background = [
  {
    when: "Nov 2025 – Aug 2026",
    what: "Co-Head, IEEE Student Branch",
    where: "RGIPT, Amethi",
    note: "Led 8 volunteers to run 3 technical workshops for 150 students.",
  },
  {
    when: "Aug 2024 – May 2028",
    what: "B.Tech, Electronics Engineering",
    where: "Rajiv Gandhi Institute of Petroleum Technology (RGIPT), Amethi",
  },
  {
    when: "Aug 2025 – May 2026",
    what: "Minor, Computer Science Engineering",
    where: "IIT Mandi, online",
  },
  {
    when: "2024",
    what: "Class XII, CBSE: 89%",
    where: "MV Convent Inter College, Prayagraj",
  },
  {
    when: "2022",
    what: "Class X, CBSE: 89%",
    where: "MV Convent Inter College, Prayagraj",
  },
];

/* ---- Record --------------------------------------------------------------- */

export type Contribution = {
  repo: string;
  href: string;
  status: "merged" | "review";
  summary: string;
  prs: number[];
};

export const openSource: Contribution[] = [
  {
    repo: "gateweavehq/status",
    href: "https://github.com/gateweavehq/status",
    status: "merged",
    summary:
      "A plain 500 response instead of a crash page when the config is wrong, an exact 3-second threshold for slow checks, readable status text in light mode, and headline wording.",
    prs: [46, 47, 49, 50],
  },
  {
    repo: "tldr-pages/tldr",
    href: "https://github.com/tldr-pages/tldr",
    status: "merged",
    summary: "Command pages for kubectl-krew, httrack, duff and niri.",
    prs: [23301, 23272, 23268, 22534],
  },
  {
    repo: "TryCaspian/caspian-sdk",
    href: "https://github.com/TryCaspian/caspian-sdk",
    status: "merged",
    summary: "TypeScript auto-reply example for this AI-agent SDK.",
    prs: [49],
  },
  {
    repo: "typeorm/typeorm",
    href: "https://github.com/typeorm/typeorm",
    status: "review",
    summary:
      "Prevent data loss when a column's length changes, load eager relations when preloading an entity, and load entity files through import when require cannot parse them.",
    prs: [12770, 12795, 12796],
  },
  {
    repo: "othorai/othor-ai",
    href: "https://github.com/othorai/othor-ai",
    status: "review",
    summary: "Make the demo find its sample databases outside Docker, and report when it cannot.",
    prs: [284],
  },
];

export type Hackathon = {
  event: string;
  result: string;
  entry: string;
  lead?: boolean;
  /** a placing, rather than an entry */
  placed?: boolean;
};

export const hackathons: Hackathon[] = [
  {
    event: "Amazon ML Challenge 2026",
    result: "Rank 344 of 29,000+ teams",
    entry: "Business entity resolution",
    lead: true,
    placed: true,
  },
  {
    event: "MLH Hacktoberfest Hack Day, KodeKurrent S2",
    result: "Winning project",
    entry: "HiperPulse, with Open Science Labs",
    placed: true,
  },
  {
    event: "Horizon by Hoollow 2026",
    result: "Qualified for Round 2",
    entry: "SyllabusOS, AI with Education",
    lead: true,
  },
  {
    event: "Smart India Hackathon 2026",
    result: "MoSPI problem statement SIH26056",
    entry: "NabhSetu",
    lead: true,
  },
  {
    event: "ISRO Bharatiya Antariksh Hackathon 2026",
    result: "Crop and irrigation advisory",
    entry: "MeraCodeLikhDo",
    lead: true,
  },
  {
    event: "We Code Coders",
    result: "Inkloom AI problem statement",
    entry: "Countersign",
    lead: true,
  },
  {
    event: "ML Gradient Wars 2026",
    result: "0.5417 macro-F1 on 12 classes",
    entry: "UPI Fraud Rings",
  },
  { event: "OpenAI WebMCP Challenge", result: "PID tuning workbench", entry: "Nirnay" },
  { event: "PayPal AI Hackathon 2026", result: "Signed spending limits", entry: "Writ" },
  { event: "Larpathon 2026", result: "Browser game, built in one day", entry: "Except Mummy" },
];

export const achievements = [
  {
    value: "25,364",
    title: "JEE Advanced 2024",
    body: "All-India rank. Top 14% of 180,200 candidates, one of 48,248 qualifiers.",
  },
  {
    value: "1849",
    title: "LeetCode",
    body: "Max rating, top 6.5%. 110 problems solved.",
    href: profile.leetcode,
  },
  {
    value: "1640",
    title: "CodeChef",
    body: "Max rating. 82 problems solved.",
    href: profile.codechef,
  },
];

/* ---- Toolkit --------------------------------------------------------------- */

export const toolkit: { title: string; items: string[] }[] = [
  {
    title: "AI / ML",
    items: [
      "LLM apps (Gemini, Claude)", "RAG", "Embeddings", "MCP tools", "LightGBM", "XGBoost",
      "scikit-learn", "PyTorch", "NumPy", "SciPy", "Polars",
    ],
  },
  { title: "Languages", items: ["C++", "Python", "TypeScript", "JavaScript", "SQL"] },
  {
    title: "Backend and data",
    items: [
      "FastAPI", "Node.js", "Express.js", "NestJS", "PostgreSQL", "MongoDB", "SQLite", "pgvector",
      "Prisma", "SQLAlchemy", "Alembic",
    ],
  },
  {
    title: "Web and mobile",
    items: [
      "React", "Next.js", "React Native", "Expo", "Redux Toolkit", "TanStack Query", "Tailwind CSS",
    ],
  },
  {
    title: "DevOps and security",
    items: [
      "Git", "GitHub Actions", "Docker", "Linux", "Cloudflare Workers", "pytest", "Jest", "Vitest",
      "Playwright", "k6", "JWT", "OAuth", "RBAC", "AES-GCM",
    ],
  },
  {
    title: "Fundamentals",
    items: ["Data structures and algorithms", "OOP", "Operating systems", "DBMS", "Computer networks"],
  },
];

/* ---- Counts, derived so they can't drift from the lists above -------------- */

const everyProject: Project[] = [...projects, ...moreProjects];

const countPrs = (status: Contribution["status"]) =>
  openSource.filter((c) => c.status === status).reduce((sum, c) => sum + c.prs.length, 0);

const testTotal = everyProject.reduce((sum, p) => sum + (p.tests ?? 0), 0);

export const counts = {
  projects: everyProject.length,
  live: everyProject.filter((p) => p.links.some((l) => /^(Live|Play)/.test(l.label))).length,
  /** rounded down to the nearest 50 */
  tests: `${(Math.floor(testTotal / 50) * 50).toLocaleString("en-US")}+`,
  merged: countPrs("merged"),
  inReview: countPrs("review"),
  teamsLed: hackathons.filter((h) => h.lead).length,
};

export const stats = [
  { value: counts.tests, label: "automated tests across projects" },
  { value: String(counts.live), label: "projects live right now" },
  { value: String(counts.merged), label: "open-source pull requests merged" },
  { value: String(counts.teamsLed), label: "hackathon teams led" },
];
