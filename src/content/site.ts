/* ============================================================
   THE ONLY FILE YOU NEED TO EDIT.
   Everything the site renders comes from here.
   ============================================================ */

/** Who is reading. The whole site re-tunes to this. */
export type Channel = "client" | "recruiter" | "engineer";

/** How much of a project is on the record. */
export type Tier = "live" | "open" | "closed";

export const CHANNELS: { id: Channel; label: string; hint: string }[] = [
  { id: "client", label: "Client", hint: "What it does for a business" },
  { id: "recruiter", label: "Recruiter", hint: "Role, stack, scope" },
  { id: "engineer", label: "Engineer", hint: "How it is actually built" },
];

export const TIERS: Record<Tier, { label: string; note: string }> = {
  live: { label: "Live", note: "Shipped and running in production" },
  open: { label: "Open", note: "Source is public on GitHub" },
  closed: { label: "Closed", note: "Private source — described by architecture only" },
};

export const profile = {
  name: "Muhammad Ammaad Tehseen",
  short: "Ammaad",
  /** Rendered letter by letter in the hero. Keep it short. */
  display: "AMMAAD",
  role: "Full-stack & AI engineer",
  discipline: "AI & automation engineering · backend systems",
  location: "Lahore, Pakistan",
  timezone: "Asia/Karachi",
  /** Shown as a live LED in the hero + contact. */
  available: true,
  availableNote: "Taking freelance projects",
  email: "ammadtehseenkhan@gmail.com",
  /** Click-to-chat. International format, digits only. */
  whatsapp: { number: "923046249904", display: "+92 304 6249904" },
  /** 30-minute intro call. */
  booking: "https://calendly.com/ammadtehseenkhan/30min",
  /** 4:5 portrait served from /public. Also the Person image in structured data. */
  photo: {
    src: "/ammaad-tehseen.jpg",
    width: 960,
    height: 1200,
    alt: "Muhammad Ammaad Tehseen",
  },
  /**
   * Must be the host that actually serves the site, not the one that redirects
   * to it. Vercel is set up apex -> www, and canonical, OG image, sitemap and
   * robots all derive from this line — an og:image on the redirecting host
   * answers 308 rather than a PNG, and several social scrapers will not follow
   * that. Flip Vercel to make the bare domain primary and change this back.
   */
  site: "https://www.ammaad.online",
  socials: [
    { label: "GitHub", href: "https://github.com/MAmmaadTehseen", handle: "MAmmaadTehseen" },
    { label: "X", href: "https://x.com/MAmmaadTehseen", handle: "@MAmmaadTehseen" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/mammaadtehseen",
      handle: "in/mammaadtehseen",
    },
  ],
};

/** Employment. Kept factual — this is the section a recruiter scans first. */
export const experience = [
  {
    role: "Full-Stack Developer (MERN / Next.js)",
    /** Left blank on purpose: the employer is not named on the site. */
    org: "",
    location: "Lahore, Pakistan",
    period: "Nov 2024 — present",
    points: [
      "Deliver multiple concurrent client projects end to end, owning architecture, development and client communication from planning through deployment.",
      "Architect and ship scalable multi-tenant applications on MERN and Next.js, integrating 20+ third-party services.",
      "Build AI automation and RAG systems with OpenAI, LangChain and n8n to cut manual work out of client operations.",
      "Integrate complex external platforms — Google (Calendar, Sheets, Docs, Ads), Meta, GoHighLevel, Next Health, Skribble, Abacus, Gravity Forms and Typeform.",
    ],
  },
  {
    role: "React JS Developer",
    org: "TECXRA",
    location: "Lahore, Pakistan",
    period: "Mar 2024 — Sep 2024",
    points: [
      "Developed and maintained full-stack applications on MERN and Next.js.",
      "Built a real-time e-commerce platform with WebSocket-driven live product updates and JWT/OAuth authentication.",
      "Resolved cross-stack defects to improve stability and performance.",
    ],
  },
];

export const education = {
  degree: "BSc Information Technology (BSIT)",
  org: "University of Punjab",
  period: "2020 — 2024",
};

/**
 * Certifications, as listed on LinkedIn, each linked to its public credential.
 * An issuer with more than one is drawn as a single stacked tile that spreads
 * its certificates out on hover; `short` and `level` are how a card in that
 * stack titles itself, while `name` stays the full official name.
 */
export type Cert = { name: string; short?: string; level?: string; issued: string; expires?: string; href: string };
export const certifications: { issuer: string; certs: Cert[] }[] = [
  {
    issuer: "Anthropic",
    certs: [
      {
        name: "Claude Certified Developer — Foundations",
        issued: "Sep 2026",
        expires: "Sep 2027",
        href: "https://www.credly.com/badges/d24aff5e-718f-47ae-b851-dbb5e59c30f3",
      },
    ],
  },
  {
    issuer: "Stripe",
    certs: [
      {
        name: "Stripe Professional Billing Architect",
        level: "Professional",
        short: "Billing Architect",
        issued: "Sep 2026",
        expires: "Sep 2028",
        href: "https://stripecertifications.credential.net/b9c3f036-ecb6-4c27-ac0c-594f19af429b",
      },
      {
        name: "Stripe Professional Billing Developer",
        level: "Professional",
        short: "Billing Developer",
        issued: "Sep 2026",
        href: "https://stripecertifications.credential.net/67d20f26-ea61-46cd-b7b1-9b6fc1c69fe2",
      },
      {
        name: "Stripe Professional Payments Developer",
        level: "Professional",
        short: "Payments Developer",
        issued: "Sep 2026",
        href: "https://stripecertifications.credential.net/757376b4-9d22-4453-b983-d19097504d9b",
      },
      {
        name: "Stripe Professional Platform Developer",
        level: "Professional",
        short: "Platform Developer",
        issued: "Sep 2026",
        href: "https://stripecertifications.credential.net/e921d6be-1fe1-4b51-9bc7-100cc3708582",
      },
      {
        name: "Stripe Associate Developer",
        short: "Associate Developer",
        issued: "Sep 2026",
        href: "https://stripecertifications.credential.net/51589bd9-214e-4613-a6a9-f47f40af86a6",
      },
    ],
  },
  {
    issuer: "Bubble",
    certs: [
      {
        name: "Bubble Developer Certificate",
        issued: "May 2025",
        expires: "May 2027",
        href: "https://meta-q.cdn.bubble.io/f1746275763977x612251649495297400/Muhammad%20Ammaad_Tehseen_Bubble%20Developer%20Certificate_20250503.pdf",
      },
    ],
  },
];

/** The About page. Longer form than the home page's three-channel bio. */
export const about = {
  lede: "I build the half of a product that has to keep working after launch.",
  body: [
    "Most of what I ship is not the screen you see. It is the subscription that renews correctly at 3am, the webhook that arrives twice and only counts once, the migration that runs against a database nobody can afford to reset, the queue that quietly retries until the email actually lands. That work is invisible when it goes right and extremely visible when it does not.",
    "I work across the whole stack because the interesting bugs live in the seams. A billing edge case is a product decision, a database constraint and a UI state at the same time — splitting that across three people mostly produces three partial answers. Being able to follow a problem from a button through an API and a queue down to a row is the point.",
  ],
  approach: [
    {
      title: "The boring layers, on purpose",
      body: "Repository and service split, validation at every boundary, one transport per concern, observers instead of edits scattered through call sites. None of it is clever. It is what makes the clever parts survivable six months later.",
    },
    {
      title: "Instrument it before you need it",
      body: "Logging every send, mirroring the billing lifecycle into a table you can query, deriving activity from real connections rather than a field someone forgot to update. When something breaks at 3am, the difference between a five-minute fix and a five-hour one is whether you can see what happened.",
    },
    {
      title: "Production is not a staging environment",
      body: "Hand-written idempotent migrations, changes that can be rolled forward, and a healthy suspicion of anything that only works because the data happens to be clean today.",
    },
  ],
  now: [
    "Full-stack developer delivering client platforms end to end across coliving, healthcare and education.",
    "Building AI-augmented products: RAG assistants, automated email engines, and n8n pipelines that turn meetings into assigned work.",
    "Taking freelance projects — SaaS builds, AI features, automation and rescues of existing apps — remote, across any timezone.",
  ],
};

/** The Contact page. */
export const contact = {
  lede: "Tell me what is breaking, or what you want built.",
  body: "I read everything and reply to anything specific — by email, on WhatsApp, or on a 30-minute call if talking it through is easier.",
  helpful: [
    "What the thing does, and who it is for",
    "Where it is stuck — a bug, a rebuild, a feature nobody has time for, or a blank page",
    "Roughly when you need it, and whether there is a budget",
    "A link to the code, the product, or a screenshot — anything concrete beats a description",
  ],
  honest: [
    "If it is a two-week project and I cannot do it justice, I will say so rather than take it.",
    "If you need a designer more than an engineer, I will tell you that too.",
  ],
};

/** The bio, told three ways. Same person, three depths. */
export const bio: Record<Channel, { lede: string; body: string }> = {
  client: {
    lede: "I build the software your business actually runs on.",
    body:
      "SaaS platforms, AI features that do real work, and automation that takes the busywork off your team. Subscriptions that bill correctly, email that reaches people, dashboards that tell you the truth. I take a product from an idea to something live, then keep it alive — and you get one person accountable for the whole stack instead of a handoff between three.",
  },
  recruiter: {
    lede: "Full-stack developer, two years shipping production platforms on MERN and Next.js.",
    body:
      "Currently delivering client platforms end to end — architecture, build and client communication. Next.js and React on the front; Node, Express and Prisma over PostgreSQL, plus Supabase, on the back. The specialism is AI-powered products and workflow automation: RAG assistants, OpenAI pipelines and multi-tenant SaaS, with integration work across Stripe, Mailgun and twenty-odd third-party services.",
  },
  engineer: {
    lede: "I like the parts that page you at 3am.",
    body:
      "Webhook idempotency. Migration drift on a database you cannot reset. An N+1 hiding behind a nice-looking repository method. A require cycle that only bites standalone scripts. I write the boring layers deliberately — repository and service split, Zod at every boundary, one transport for email, observer taps rather than call-site edits — because that is what makes the interesting layers survivable.",
  },
};

/** Runs in the capability band. Keep them short and physical. */
export const capabilities = [
  "AI agents & assistants",
  "Workflow automation",
  "API design",
  "Database schema & migrations",
  "Payments & billing lifecycles",
  "Real-time systems",
  "Retrieval / RAG pipelines",
  "Background jobs & scheduling",
  "Admin & analytics tooling",
  "Email infrastructure",
  "Next.js product UI",
  "Security & access testing",
];

/** What a client can hire me for. Each one points at the work that proves it. */
export const services: { title: string; body: string; proof: string[] }[] = [
  {
    title: "SaaS & web apps",
    body: "From first version to production: multi-tenant platforms with auth, billing, dashboards and the admin tools behind them.",
    proof: ["tomodomo", "go-lancer", "insyteiq"],
  },
  {
    title: "AI features & agents",
    body: "Assistants, report generation, retrieval over your own data — AI that does real work inside the product, with the guardrails production needs.",
    proof: ["oncology-trial-matcher", "algoricum", "ai-labs"],
  },
  {
    title: "Automation & integrations",
    body: "n8n workflows and the glue between CRMs, Stripe, Google, Zoom and WhatsApp, so work moves on its own instead of being copied by hand.",
    proof: ["ai-meeting-platform", "discover-live", "employee-milestones"],
  },
  {
    title: "Rescue & maintenance",
    body: "Take over an existing app, find what is fragile, fix it and keep it running — security and access testing included.",
    proof: ["company-erp", "ai-meeting-platform", "tomodomo"],
  },
];

export type FlowNode = {
  id: string;
  label: string;
  sub?: string;
  /** grid column (1-5) and row (1-3) */
  col: number;
  row: number;
  kind: "edge" | "service" | "store" | "worker";
};

export type FlowEdge = { from: string; to: string; label?: string; dashed?: boolean };

/**
 * How much of the site a project gets.
 *   showcase — its own page, a place in the /work index, a diagram
 *   short    — its own page, but listed as a card rather than in the index
 * Anything smaller goes in `alsoBuilt` and gets one line, no page.
 */
export type Depth = "showcase" | "short";

export type Project = {
  id: string;
  name: string;
  tier: Tier;
  depth: Depth;
  /** In the home page reel. Keep it to about eight so the reel stays tight. */
  featured?: boolean;
  year: string;
  role: string;
  /** One line, per channel. This is the disclosure system. */
  lede: Record<Channel, string>;
  stack: string[];
  links?: { label: string; href: string }[];
  /** Shown on the Client channel. Business-side outcomes. */
  outcomes?: string[];
  /** Shown on the Engineer channel. The real internals. */
  internals?: string[];
  /** Animated architecture. Stands in for a screenshot on closed work. */
  flow?: { nodes: FlowNode[]; edges: FlowEdge[] };
};

/* ------------------------------------------------------------------
   Every client name and link here was cleared project by project.
   Anything not cleared carries no name and no link, and is described
   only by what the product does and how it fits together.

   Where a stack lists capabilities or integrations rather than
   frameworks, that is deliberate: it names only what is true of the
   product, never a framework it was not built with.
   ------------------------------------------------------------------ */

export const projects: Project[] = [
  /* ============================ featured ============================ */
  {
    id: "tomodomo",
    name: "TomoDomo — Coliving Operations Platform",
    tier: "live",
    depth: "showcase",
    featured: true,
    year: "2025",
    role: "Tech lead",
    lede: {
      client:
        "The operating system for a Swiss coliving operator running eight communities — intake, booking, contracts, residency and checkout unified in one platform.",
      recruiter:
        "Led architecture and delivery. React and TypeScript on Vite over Supabase — Postgres with row-level security, around 45 edge functions and 125 migrations — integrated with Stripe, Skribble, Abacus, Wix, Calendly, VideoAsk, Jira and Google Sheets.",
      engineer:
        "The resident lifecycle is a forward-only state machine with server-validated transitions, advanced by a daily multi-pass cron for time-based events, with a dedicated webhook endpoint per integration.",
    },
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Supabase",
      "PostgreSQL",
      "Row-Level Security",
      "Edge Functions",
      "Stripe",
      "Skribble",
      "Abacus (OData)",
      "Redux Toolkit",
      "React Query",
      "Vitest",
      "i18n",
    ],
    links: [{ label: "Live", href: "https://hub.tomodomo.ch" }],
    outcomes: [
      "Eight communities running on one system instead of scattered tools",
      "Booking fees taken by Stripe, contracts signed through Skribble",
      "Recurring invoicing and finance kept in step with Abacus",
      "Intake automated across Wix, VideoAsk, Calendly, Jira and Google Sheets",
    ],
    internals: [
      "Resident lifecycle modelled as a forward-only state machine — applicant, approved, pre-check-in, post-check-in, resident, former resident — validated server-side, so no client can skip a step",
      "A daily multi-pass cron advances time-based events: move-in and move-out, room changes, contract extensions",
      "One webhook endpoint per integration rather than a shared handler, so a failing partner never takes the others down",
      "Passwordless magic-link auth, with roles kept in their own table and enforced by row-level security rather than the UI",
      "125 migrations and 31 test files keep a live platform changeable",
    ],
    flow: {
      nodes: [
        { id: "intake", label: "Intake", sub: "Wix · VideoAsk", col: 1, row: 1, kind: "edge" },
        { id: "spa", label: "React SPA", sub: "TypeScript", col: 1, row: 2, kind: "edge" },
        { id: "edge", label: "Edge Functions", sub: "Supabase", col: 2, row: 2, kind: "service" },
        { id: "cron", label: "Daily cron", sub: "multi-pass", col: 3, row: 3, kind: "worker" },
        { id: "pg", label: "Postgres", sub: "row-level security", col: 4, row: 2, kind: "store" },
        { id: "store", label: "Storage", sub: "contracts", col: 4, row: 1, kind: "store" },
        {
          id: "partners",
          label: "Stripe · Skribble",
          sub: "Abacus (OData)",
          col: 3,
          row: 1,
          kind: "edge",
        },
      ],
      edges: [
        { from: "intake", to: "edge", label: "webhook" },
        { from: "spa", to: "edge", label: "rpc" },
        { from: "edge", to: "pg" },
        { from: "edge", to: "store", label: "files" },
        { from: "edge", to: "cron", label: "schedule" },
        { from: "cron", to: "pg", dashed: true },
        { from: "partners", to: "edge", label: "events" },
      ],
    },
  },
  {
    id: "oncology-trial-matcher",
    name: "Oncology Trial Matcher",
    tier: "closed",
    depth: "showcase",
    featured: true,
    year: "2026",
    role: "Full-stack developer",
    lede: {
      client:
        "Matches cancer patients to the clinical trials that actually fit them, then writes the report a clinician, nurse or insurer needs — with the compliance a healthcare product has to carry.",
      recruiter:
        "Full-stack on a HIPAA-grade oncology platform: NestJS, Prisma and Postgres behind a React and TypeScript front end, with BullMQ report queues, Socket.IO, S3 and Stripe. Also ran the platform's compliance programme in Sprinto.",
      engineer:
        "ClinicalTrials.gov returns anything that mentions the words, so a custom ranker re-scores the results on token-level cancer, biomarker and gene-symbol matches and the patient-relevant trials surface first.",
    },
    stack: [
      "NestJS",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "BullMQ + Redis",
      "Socket.IO",
      "React",
      "LLM (Fireworks AI)",
      "ClinicalTrials.gov API",
      "AWS S3",
      "Stripe",
      "Paubox",
      "Sentry",
      "Docker",
      "Sprinto",
    ],
    outcomes: [
      "Patients matched to open trials by cancer type, stage, biomarkers and line of therapy",
      "AI reports with NCCN guideline summaries and drug-efficacy context, delivered as PDFs",
      "Separate portals for patients, nurses, insurers and admins — including bulk report runs for insurers",
      "Compliance handled end to end: audit logs, two-factor auth, encrypted email and a Sprinto-run programme",
    ],
    internals: [
      "Relevance ranking over ClinicalTrials.gov v2 at token level, so “lung” matches “non-small cell lung cancer” but not “plunge”",
      "Report generation runs on a BullMQ queue, with progress pushed to the browser over Socket.IO",
      "Every LLM call goes through a circuit breaker, streams where it can and logs its token cost; system prompts are versioned in the database",
      "De-identified patient profiles kept apart from identified ones, and every sensitive action written to an audit log",
      "TOTP two-factor auth, HIPAA-compliant email through Paubox, presigned S3 uploads, helmet and rate limiting on the API",
    ],
    flow: {
      nodes: [
        { id: "portals", label: "Role portals", sub: "patient · insurer", col: 1, row: 2, kind: "edge" },
        { id: "api", label: "NestJS API", sub: "2FA · rate limits", col: 2, row: 2, kind: "service" },
        { id: "trials", label: "Trial registry", sub: "ClinicalTrials.gov", col: 3, row: 1, kind: "edge" },
        { id: "queue", label: "Report queue", sub: "BullMQ · Redis", col: 3, row: 2, kind: "worker" },
        { id: "pg", label: "Postgres", sub: "Prisma · audit log", col: 3, row: 3, kind: "store" },
        { id: "llm", label: "LLM", sub: "NCCN · drug match", col: 4, row: 2, kind: "worker" },
        { id: "pdf", label: "PDF report", sub: "Socket.IO status", col: 5, row: 2, kind: "edge" },
      ],
      edges: [
        { from: "portals", to: "api", label: "REST" },
        { from: "api", to: "trials", label: "search" },
        { from: "api", to: "queue" },
        { from: "api", to: "pg", label: "audit" },
        { from: "trials", to: "llm", label: "ranked" },
        { from: "queue", to: "llm" },
        { from: "llm", to: "pdf" },
      ],
    },
  },
  {
    id: "discover-live",
    name: "Discover Live — Tour Marketplace",
    tier: "live",
    depth: "showcase",
    featured: true,
    year: "2026",
    role: "Full-stack developer",
    lede: {
      client:
        "The marketplace behind live virtual tours: experts create and sell tours, explorers book and pay, and everything after the booking — the hand-off to the live session, feedback, cancellations and refunds — runs on its own.",
      recruiter:
        "Built the booking marketplace for a live virtual-tour company: tour creation, Stripe checkout, an API integration that provisions each tour on the separate streaming platform, post-tour feedback, cancellations and refunds, and dashboards for experts and explorers.",
      engineer:
        "Two systems with a clean boundary: the marketplace owns people and payments, the streaming platform owns the live tour. A confirmed booking provisions the tour through that platform's API; everything around it stays in the marketplace.",
    },
    stack: [
      "Stripe checkout",
      "Stripe refunds",
      "REST API integration",
      "Booking engine",
      "Expert dashboard",
      "Explorer dashboard",
    ],
    links: [{ label: "Live", href: "https://marketplace.discover.live/" }],
    outcomes: [
      "Experts create and publish tours without touching code",
      "Explorers book and pay through Stripe",
      "Each booking provisions the live tour on the streaming platform automatically",
      "Feedback, cancellations and refunds handled after the tour",
      "Separate dashboards for experts and for explorers",
    ],
    internals: [
      "The marketplace and the live platform are separate systems; the only thing that crosses between them is the API call that creates the tour",
      "Payment, cancellation and refund all run through Stripe from the marketplace side",
    ],
    flow: {
      nodes: [
        { id: "expert", label: "Expert", sub: "creates tours", col: 1, row: 1, kind: "edge" },
        { id: "explorer", label: "Explorer", sub: "books a tour", col: 1, row: 2, kind: "edge" },
        { id: "market", label: "Marketplace", sub: "tours · bookings", col: 2, row: 2, kind: "service" },
        { id: "stripe", label: "Stripe", sub: "pay · refund", col: 3, row: 1, kind: "edge" },
        { id: "api", label: "Tour API", sub: "provisions a tour", col: 3, row: 2, kind: "worker" },
        { id: "after", label: "After the tour", sub: "feedback · refunds", col: 3, row: 3, kind: "service" },
        { id: "live", label: "Live platform", sub: "separate system", col: 4, row: 2, kind: "edge" },
      ],
      edges: [
        { from: "expert", to: "market", label: "publish" },
        { from: "explorer", to: "market" },
        { from: "market", to: "stripe", label: "checkout" },
        { from: "market", to: "api" },
        { from: "api", to: "live", label: "create" },
        { from: "market", to: "after", label: "follow-up" },
      ],
    },
  },
  {
    id: "algoricum",
    name: "Algoricum — AI Lead Conversion for Clinics",
    tier: "live",
    depth: "showcase",
    featured: true,
    year: "2025",
    role: "Full-stack developer",
    lede: {
      client:
        "Captures, nurtures and converts patient leads with no manual follow-up, and answers patient questions around the clock. HIPAA-compliant, with a BAA and data-use consent.",
      recruiter:
        "Next.js 15 over Supabase — Postgres and around thirty edge functions — pulling leads from CRMs, ad platforms and form tools, with OpenAI Assistants, Mailgun email, Twilio SMS and Stripe billing.",
      engineer:
        "Per-clinic addresses on wildcard subdomains with SPF, DKIM and DMARC; inbound-parse webhooks; AI-drafted replies routed back to the clinic that owns the thread.",
    },
    stack: [
      "Next.js 15",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Edge Functions",
      "OpenAI Assistants",
      "Mailgun",
      "Twilio",
      "Stripe",
      "HubSpot",
      "Pipedrive",
      "GoHighLevel",
      "Meta Lead Ads",
      "SonarQube",
    ],
    links: [{ label: "Live", href: "https://algoricum.hashlogics.com" }],
    outcomes: [
      "Leads answered without anyone at the clinic touching an inbox",
      "Nurture sequences of up to 35 SMS and email steps",
      "An embedded assistant that answers questions and books consultations around the clock",
      "Self-serve onboarding: booking-link validation, branded booking pages, CSV import",
    ],
    internals: [
      "Wildcard subdomains give every clinic its own address, with SPF, DKIM and DMARC set per domain",
      "Inbound-parse webhooks feed replies to the assistant and route the answer back to the right clinic",
      "Subdomain warm-up, because a cold domain sending 35-step sequences lands in spam",
      "A dozen lead sources normalised behind one lead shape — HubSpot, Pipedrive, GoHighLevel, NextHealth, Meta and Google lead forms, Gravity Forms, Calendly, Jotform, Typeform",
      "One edge function per job — ingestion, nurture follow-ups, SMS processing, payment reminders, Stripe webhooks",
    ],
    flow: {
      nodes: [
        { id: "ads", label: "Lead sources", sub: "ads · forms", col: 1, row: 1, kind: "edge" },
        { id: "crm", label: "CRMs", sub: "HubSpot · GHL", col: 1, row: 3, kind: "edge" },
        { id: "api", label: "Edge Functions", sub: "Supabase", col: 2, row: 2, kind: "service" },
        { id: "ai", label: "OpenAI", sub: "Assistants API", col: 3, row: 1, kind: "worker" },
        { id: "mail", label: "Mailgun · Twilio", sub: "email · SMS", col: 3, row: 3, kind: "service" },
        { id: "db", label: "Leads", sub: "state + consent", col: 4, row: 2, kind: "store" },
        { id: "patient", label: "Patient", sub: "replies in", col: 5, row: 3, kind: "edge" },
      ],
      edges: [
        { from: "ads", to: "api", label: "oauth" },
        { from: "crm", to: "api", label: "rest" },
        { from: "api", to: "db" },
        { from: "api", to: "ai", label: "context" },
        { from: "ai", to: "mail", label: "reply" },
        { from: "mail", to: "patient", label: "send" },
        { from: "patient", to: "mail", label: "inbound" },
      ],
    },
  },
  {
    id: "insyteiq",
    name: "InsyteIQ — AI Pricing Reports for Real Estate",
    tier: "live",
    depth: "showcase",
    featured: true,
    year: "2026",
    role: "Full-stack developer",
    lede: {
      client:
        "A real estate agent enters an address and, in under 45 seconds, gets a report that defends the listing price to the seller. Not a CMA, not an appraisal — a pricing defensibility system.",
      recruiter:
        "Full-stack on an AI SaaS for US real estate agents: a fifteen-module OpenAI pipeline, PDF rendering through PDFMonkey templates, Stripe subscriptions across three tiers, SendGrid email and Chart.js dashboards.",
      engineer:
        "One AI run, two renders: the agent's full analysis and a sanitised client version are built from the same result, so the two can never disagree about the numbers.",
    },
    stack: ["OpenAI", "PDFMonkey", "Handlebars templates", "Stripe subscriptions", "SendGrid", "Chart.js"],
    links: [{ label: "Live", href: "https://insyteiq.ai/" }],
    outcomes: [
      "A pricing report from a single address in under 45 seconds",
      "Fifteen analysis modules: market response, pricing and valuation, price-path scenarios, a seller stress test",
      "A client-ready PDF for the listing appointment, plus the agent's full internal version",
      "A confidence level that tells the agent exactly what would raise it",
      "Three subscription tiers, from five reports a month to unlimited",
    ],
    internals: [
      "Each report snapshots the agent's tier when it is created, so a plan change mid-cycle never rewrites a finished report",
      "The client render is stripped of the internal analysis before it is generated, never hidden with styling",
      "Report limits are metered per billing cycle against the tier, straight from the Stripe subscription",
    ],
    flow: {
      nodes: [
        { id: "market", label: "Market data", sub: "comps · scenarios", col: 1, row: 1, kind: "edge" },
        { id: "agent", label: "Agent", sub: "enters an address", col: 1, row: 2, kind: "edge" },
        { id: "stripe", label: "Stripe", sub: "tier · limits", col: 1, row: 3, kind: "edge" },
        { id: "pipeline", label: "AI pipeline", sub: "15 modules", col: 2, row: 2, kind: "worker" },
        { id: "report", label: "Report", sub: "one run · <45s", col: 3, row: 2, kind: "store" },
        { id: "render", label: "PDFMonkey", sub: "Handlebars", col: 4, row: 2, kind: "service" },
        { id: "agentpdf", label: "Agent PDF", sub: "full analysis", col: 5, row: 1, kind: "edge" },
        { id: "clientpdf", label: "Client PDF", sub: "sanitised", col: 5, row: 3, kind: "edge" },
      ],
      edges: [
        { from: "market", to: "pipeline", label: "comps" },
        { from: "agent", to: "pipeline" },
        { from: "stripe", to: "pipeline", label: "tier" },
        { from: "pipeline", to: "report" },
        { from: "report", to: "render" },
        { from: "render", to: "agentpdf", label: "agent" },
        { from: "render", to: "clientpdf", label: "client" },
      ],
    },
  },
  {
    id: "ai-meeting-platform",
    name: "AI Meeting Management & Automation",
    tier: "closed",
    depth: "showcase",
    featured: true,
    year: "2025",
    role: "Tech lead",
    lede: {
      client:
        "Meetings end to end, across two engagements: a workspace that runs a team's meetings — scheduling, agendas, minutes and attendance — and, for Little Tree Confections, an automation that turns every recorded meeting into assigned, prioritised tasks and a CEO dashboard that is already current.",
      recruiter:
        "Tech lead on a multi-tenant meeting SaaS integrating Zoom, Google Meet and WhatsApp, owning the AI features and the Google integrations; and automation engineer on the n8n workflows that turn meeting data into structured ClickUp and Notion tasks.",
      engineer:
        "Both halves put a model where a decision is, not where the work is: the assistant decides whether a conversation needs a meeting or just an email, and the agent returns structured output rather than prose, so every downstream node parses instead of guessing.",
    },
    stack: [
      "Zoom",
      "Google Meet",
      "Google Workspace APIs",
      "WhatsApp",
      "n8n",
      "OpenAI (GPT-5.1, GPT-4.1, GPT-4o-mini)",
      "LangChain agent",
      "ClickUp API",
      "Notion API",
      "Multi-tenant SaaS",
    ],
    outcomes: [
      "Summaries, notes and action items produced from Zoom and Google Meet calls",
      "An AI assistant that decides whether a conversation needs a meeting or just an email",
      "Meetings scheduled and participants notified through WhatsApp groups and messages",
      "No note-taking or task entry after a meeting: every action item lands in the right list with an owner, a due date and a link back to the notes",
      "A CEO dashboard rebuilt every morning, sorted into what to do first and what to schedule",
    ],
    internals: [
      "A structured-output parser on the AI agent, so the task list is data the next node can trust",
      "Tasks fan out to department lists, the CEO master list and the project list, each back-linked to its meeting page",
      "The daily scan finds CEO-related work by assignment, mention or unresolved comment across every space, subtasks included",
      "Any workflow failure routes to a global error handler — silent automation failure is worse than no automation",
    ],
    flow: {
      nodes: [
        { id: "team", label: "Team", sub: "web workspace", col: 1, row: 2, kind: "edge" },
        { id: "assistant", label: "AI assistant", sub: "meeting or email?", col: 2, row: 2, kind: "worker" },
        { id: "email", label: "Email", sub: "no meeting needed", col: 3, row: 1, kind: "edge" },
        { id: "scheduler", label: "Scheduler", sub: "agendas · polls", col: 3, row: 2, kind: "service" },
        { id: "whatsapp", label: "WhatsApp", sub: "notifications", col: 4, row: 1, kind: "edge" },
        { id: "calls", label: "Zoom · Meet", sub: "video calls", col: 4, row: 2, kind: "edge" },
        { id: "workspace", label: "Workspace", sub: "per organisation", col: 4, row: 3, kind: "store" },
        { id: "minutes", label: "AI minutes", sub: "summary · actions", col: 5, row: 2, kind: "worker" },
        { id: "tasks", label: "ClickUp · Notion", sub: "tasks · pages", col: 5, row: 3, kind: "store" },
      ],
      edges: [
        { from: "team", to: "assistant" },
        { from: "assistant", to: "scheduler" },
        { from: "assistant", to: "email", label: "or email" },
        { from: "scheduler", to: "whatsapp", label: "notify" },
        { from: "scheduler", to: "calls" },
        { from: "scheduler", to: "workspace", label: "attendance" },
        { from: "calls", to: "minutes" },
        { from: "minutes", to: "tasks", label: "tasks" },
      ],
    },
  },
  {
    id: "go-lancer",
    name: "Go Lancer — Freelance Business Workspace",
    tier: "live",
    depth: "showcase",
    featured: true,
    year: "2026",
    role: "Full-stack developer",
    lede: {
      client:
        "One workspace that runs a freelance business — clients, projects, time tracking, invoices and payment reminders — instead of five tools that never agree.",
      recruiter:
        "Full-stack on a freelancer SaaS with users in 30+ countries: Google sign-in, Google Calendar bookings, Stripe payments, invoicing with reminders, and a dashboard with a live activity feed.",
      engineer:
        "The dashboard is the product: active projects, hours this week, tasks due and outstanding invoices counted live, with every invoice sent and payment received landing in one activity feed.",
    },
    stack: ["Google Sign-In", "Google Calendar", "Stripe", "Time tracking", "Invoicing", "Bookings"],
    links: [{ label: "Live", href: "https://golancer.io" }],
    outcomes: [
      "Clients, projects, time logs and invoices in one place",
      "Invoices and payment reminders that go out without anyone chasing",
      "Meetings booked straight into Google Calendar",
      "One-click Google sign-up and a seven-day free trial",
    ],
    flow: {
      nodes: [
        { id: "freelancer", label: "Freelancer", sub: "Google sign-in", col: 1, row: 2, kind: "edge" },
        { id: "workspace", label: "Workspace", sub: "projects · time", col: 2, row: 2, kind: "service" },
        { id: "calendar", label: "Google Calendar", sub: "bookings", col: 3, row: 1, kind: "edge" },
        { id: "invoices", label: "Invoices", sub: "auto reminders", col: 3, row: 2, kind: "service" },
        { id: "feed", label: "Activity feed", sub: "live dashboard", col: 3, row: 3, kind: "store" },
        { id: "stripe", label: "Stripe", sub: "payments", col: 4, row: 2, kind: "edge" },
        { id: "client", label: "Client", sub: "pays online", col: 5, row: 2, kind: "edge" },
      ],
      edges: [
        { from: "freelancer", to: "workspace" },
        { from: "workspace", to: "calendar", label: "book" },
        { from: "workspace", to: "invoices" },
        { from: "workspace", to: "feed", label: "log" },
        { from: "invoices", to: "stripe" },
        { from: "stripe", to: "client" },
      ],
    },
  },
  {
    id: "ai-labs",
    featured: true,
    name: "AI-Augmented Learning Platform",
    tier: "closed",
    depth: "showcase",
    year: "2026 — now",
    role: "Full-stack developer",
    lede: {
      client:
        "A learning platform where members take AI courses, ask an assistant trained on the whole course library, earn certificates, and talk to each other in one community.",
      recruiter:
        "Next.js 14 front end and a Node/Express API over Prisma and Postgres. RAG assistant, Stripe subscriptions, real-time community, certificates, and the admin analytics behind them.",
      engineer:
        "Express API with a repository/service split over Prisma and Postgres. Redis carries presence and caching, ChromaDB carries retrieval, Bull carries anything scheduled, Socket.IO carries the live surface.",
    },
    stack: [
      "Next.js 14",
      "TypeScript",
      "Node.js",
      "Express",
      "Prisma",
      "PostgreSQL",
      "OpenAI",
      "LangChain",
      "ChromaDB",
      "Redis + Bull",
      "Socket.IO",
      "Stripe",
      "AWS S3/CloudFront",
      "Docker",
      "Sentry",
      "Cypress",
    ],
    links: [{ label: "Preview environment", href: "https://dev.labs.firstmovers.ai/" }],
    outcomes: [
      "Courses, cohorts and certificates delivered to paying members",
      "Subscription billing, invoices and failed-payment recovery",
      "A community members actually post in, with live presence",
      "Admin analytics that answer who is at risk of leaving, and why",
      "Full redesign: 22 modules and 446 components restyled, with no features removed",
    ],
    internals: [
      "RAG assistant over the course library with a bounded function-calling loop, so it reports real member data instead of inventing metrics",
      "Stripe webhook lifecycle mirrored into an invoices table — idempotent, and the first payment is counted correctly",
      "Socket-driven presence roster in Redis; last-login timestamps proved unreliable, so activity is derived from connections",
      "One email transport with an observer tap, so every send is logged and body-redacted without touching a single call site",
      "Hand-written idempotent migrations — the production database cannot be reset",
      "Full redesign across 22 modules and 446 components (542 files) with zero features dropped; 25 gaps in backend data were logged for the API, not faked in the UI",
    ],
    flow: {
      nodes: [
        { id: "web", label: "Next.js 14", sub: "app router", col: 1, row: 2, kind: "edge" },
        { id: "api", label: "Express API", sub: "service / repo", col: 2, row: 2, kind: "service" },
        { id: "sock", label: "Socket.IO", sub: "live rooms", col: 2, row: 1, kind: "service" },
        { id: "queue", label: "Bull", sub: "scheduled jobs", col: 3, row: 3, kind: "worker" },
        { id: "pg", label: "PostgreSQL", sub: "Prisma", col: 4, row: 2, kind: "store" },
        { id: "redis", label: "Redis", sub: "presence · cache", col: 4, row: 1, kind: "store" },
        { id: "chroma", label: "ChromaDB", sub: "embeddings", col: 4, row: 3, kind: "store" },
        { id: "stripe", label: "Stripe", sub: "webhooks", col: 1, row: 3, kind: "edge" },
      ],
      edges: [
        { from: "web", to: "api", label: "REST" },
        { from: "web", to: "sock", label: "ws" },
        { from: "sock", to: "redis", label: "roster" },
        { from: "api", to: "pg" },
        { from: "api", to: "redis", label: "cache" },
        { from: "api", to: "chroma", label: "retrieve" },
        { from: "api", to: "queue", label: "enqueue" },
        { from: "queue", to: "pg", dashed: true },
        { from: "stripe", to: "api", label: "events" },
      ],
    },
  },
  {
    id: "imanly",
    name: "Imanly — Islamic Lifestyle Platform",
    tier: "live",
    depth: "showcase",
    year: "2025",
    role: "Full-stack developer",
    lede: {
      client:
        "A faith app that turns daily practice into progress — points, streaks and tiers — with tutors to learn from and halal matchmaking built in.",
      recruiter:
        "Full-stack on a gamified Islamic lifestyle platform: a points and streak engine with tier progression, a tutor and digital-product marketplace, and matchmaking with verified, private profiles.",
      engineer:
        "Three products under one account — learn, grow, connect — sharing one points economy, with a daily cap so progress rewards consistency rather than a single binge.",
    },
    stack: [
      "Points & streaks",
      "Tier progression",
      "Tutor marketplace",
      "Digital products",
      "Matchmaking",
      "Verified profiles",
    ],
    links: [{ label: "Live", href: "https://imanly.app" }],
    outcomes: [
      "Iman points, daily streaks and tiers that reward showing up every day",
      "A marketplace to find a tutor or start teaching, plus digital products",
      "Halal matchmaking in a private, verified environment",
    ],
    flow: {
      nodes: [
        { id: "member", label: "Member", sub: "one account", col: 1, row: 2, kind: "edge" },
        { id: "learn", label: "Learn", sub: "tutors · products", col: 2, row: 1, kind: "service" },
        { id: "grow", label: "Grow", sub: "deeds · streaks", col: 2, row: 2, kind: "service" },
        { id: "connect", label: "Connect", sub: "halal matching", col: 2, row: 3, kind: "service" },
        { id: "market", label: "Marketplace", sub: "teach · sell", col: 3, row: 1, kind: "store" },
        { id: "points", label: "Points engine", sub: "daily cap · tiers", col: 3, row: 2, kind: "store" },
        { id: "verify", label: "Verification", sub: "private profiles", col: 3, row: 3, kind: "worker" },
      ],
      edges: [
        { from: "member", to: "learn" },
        { from: "member", to: "grow" },
        { from: "member", to: "connect" },
        { from: "learn", to: "market" },
        { from: "grow", to: "points" },
        { from: "connect", to: "verify" },
      ],
    },
  },
  {
    id: "ethergreen",
    name: "EtherGreen — ESG Performance Platform",
    tier: "closed",
    depth: "showcase",
    year: "2025",
    role: "Full-stack developer",
    lede: {
      client:
        "Companies measure, manage and improve their ESG performance in one place — an overall score, their carbon footprint, and how close each certification is to audit.",
      recruiter:
        "Full-stack on a bilingual (English and Spanish) ESG platform: scoring across environmental, social and governance pillars, carbon accounting, certification readiness and trend dashboards.",
      engineer:
        "Pillar scores, carbon footprint and certification readiness sit on one dashboard, tracked month on month, with a performance radar showing which area is holding the score back.",
    },
    stack: ["ESG scoring", "Carbon accounting", "Certification tracking", "Data visualisation", "i18n (EN / ES)"],
    outcomes: [
      "An overall ESG score with its month-on-month change",
      "Carbon footprint tracked in tonnes of CO₂e per year",
      "Certifications tracked through to audit readiness",
      "Environmental, social and governance scores compared month by month",
    ],
    flow: {
      nodes: [
        { id: "data", label: "Company data", sub: "E · S · G inputs", col: 1, row: 2, kind: "edge" },
        { id: "carbon", label: "Carbon", sub: "t CO₂e per year", col: 2, row: 1, kind: "worker" },
        { id: "scoring", label: "ESG scoring", sub: "three pillars", col: 2, row: 2, kind: "worker" },
        { id: "certs", label: "Certifications", sub: "audit readiness", col: 2, row: 3, kind: "service" },
        { id: "dash", label: "Dashboard", sub: "score · trends", col: 3, row: 2, kind: "edge" },
      ],
      edges: [
        { from: "data", to: "carbon" },
        { from: "data", to: "scoring" },
        { from: "data", to: "certs" },
        { from: "carbon", to: "dash" },
        { from: "scoring", to: "dash" },
        { from: "certs", to: "dash" },
      ],
    },
  },
  {
    id: "employee-milestones",
    name: "Employee Milestones & Gifting Platform",
    tier: "closed",
    depth: "showcase",
    year: "2025",
    role: "Tech lead",
    lede: {
      client:
        "HR teams never miss a birthday or work anniversary again. It tracks every milestone, reminds them in time, and sends a real printed card or a gift to the person's home.",
      recruiter:
        "Tech lead on a multi-tenant SaaS for HR and office teams in Europe — team import, email and calendar reminders, and physical cards and gifts sent on time. Owned the Google integrations and ongoing maintenance.",
      engineer:
        "The hard part is data nobody keeps current: dates imported once, home addresses kept up to date by the employees themselves, and every send held for review until a team turns on auto-send.",
    },
    stack: [
      "Google APIs",
      "Email & calendar reminders",
      "Print & mail fulfilment",
      "Company registry data",
      "Bulk import",
      "Multi-tenant SaaS",
    ],
    outcomes: [
      "Birthdays and work anniversaries tracked automatically, plus moments like a new baby, a permanent contract or a house move",
      "Employees add their own home address, so a card reaches the right door",
      "Every card and gift can be reviewed, edited or stopped before it ships — or sent automatically",
      "Client relationships covered too: partnership and company anniversaries, and a key contact's birthday",
    ],
    flow: {
      nodes: [
        { id: "employees", label: "Employees", sub: "add own address", col: 1, row: 1, kind: "edge" },
        { id: "hr", label: "HR team", sub: "one-time import", col: 1, row: 2, kind: "edge" },
        { id: "registry", label: "Trade register", sub: "company dates", col: 1, row: 3, kind: "edge" },
        { id: "people", label: "People & dates", sub: "home addresses", col: 2, row: 2, kind: "store" },
        { id: "scheduler", label: "Scheduler", sub: "upcoming moments", col: 3, row: 2, kind: "worker" },
        { id: "reminder", label: "Reminder", sub: "email · calendar", col: 4, row: 1, kind: "edge" },
        { id: "review", label: "Review", sub: "or auto-send", col: 4, row: 2, kind: "service" },
        { id: "card", label: "Printed card", sub: "stamped · posted", col: 5, row: 2, kind: "edge" },
        { id: "gift", label: "Gift", sub: "delivered home", col: 5, row: 3, kind: "edge" },
      ],
      edges: [
        { from: "hr", to: "people" },
        { from: "employees", to: "people", label: "address" },
        { from: "registry", to: "people", label: "clients" },
        { from: "people", to: "scheduler" },
        { from: "scheduler", to: "reminder", label: "notify" },
        { from: "scheduler", to: "review" },
        { from: "review", to: "card" },
        { from: "review", to: "gift", label: "or gift" },
      ],
    },
  },
  {
    id: "lumaya",
    name: "Lumaya — Swiss Business Marketplace",
    tier: "live",
    depth: "showcase",
    year: "2025",
    role: "Full-stack developer",
    lede: {
      client:
        "A two-sided marketplace for buying and selling Swiss SMEs — vetted listings, anonymised public previews, and confidential detail released only to verified buyers under NDA.",
      recruiter:
        "Next.js and TypeScript on Vercel. Searchable listings, separate buyer and seller journeys, multi-stage buyer vetting, multi-language support and scheduling.",
      engineer:
        "The interesting constraint is disclosure: a listing has a public face and a confidential one, and the gate between them is NDA status rather than a UI toggle.",
    },
    stack: ["Next.js", "TypeScript", "Vercel", "i18n", "Google Tag Manager", "Lemcal"],
    links: [{ label: "Live", href: "https://lumaya.ch" }],
    outcomes: [
      "Sellers list without exposing their business publicly",
      "Buyers are vetted in stages before confidential detail unlocks",
      "Multi-language, with scheduling and analytics wired in",
    ],
    flow: {
      nodes: [
        { id: "seller", label: "Seller", sub: "lists privately", col: 1, row: 2, kind: "edge" },
        { id: "listing", label: "Listing", sub: "anonymised preview", col: 2, row: 2, kind: "store" },
        { id: "buyer", label: "Buyer", sub: "vetted in stages", col: 2, row: 3, kind: "edge" },
        { id: "gate", label: "NDA gate", sub: "signed NDA", col: 3, row: 2, kind: "service" },
        { id: "full", label: "Full listing", sub: "verified buyers", col: 4, row: 2, kind: "edge" },
      ],
      edges: [
        { from: "seller", to: "listing" },
        { from: "listing", to: "gate" },
        { from: "buyer", to: "gate", label: "vetting" },
        { from: "gate", to: "full", label: "unlock" },
      ],
    },
  },
  {
    id: "company-erp",
    name: "Company ERP — Security Audit & AI Notetaker",
    tier: "closed",
    depth: "showcase",
    year: "2025 — now",
    role: "Security auditor & developer",
    lede: {
      client:
        "An internal operations platform tested the way an attacker would test it — and a meeting notetaker rolled out to every team in the company.",
      recruiter:
        "Security auditor and black-box tester across the ERP's whole role-based access model; also integrated Fireflies as the company-wide AI notetaker, organised by team.",
      engineer:
        "Black-box and role by role, with no source access: I found three separate paths from a standard account to admin.",
    },
    stack: ["Black-box testing", "Role-based access control", "Privilege escalation", "Fireflies"],
    outcomes: [
      "Every role tested for what it could reach that it should not",
      "Three privilege-escalation paths to admin found before anyone else found them",
      "Meeting notes captured automatically across the company through Fireflies",
    ],
    internals: [
      "Tested from the outside only — what a real user or attacker would see, nothing more",
      "Role boundaries probed across every screen and action, not just the ones the UI offers",
    ],
    flow: {
      nodes: [
        { id: "user", label: "Standard account", sub: "black-box", col: 1, row: 2, kind: "edge" },
        { id: "roles", label: "Role checks", sub: "every screen", col: 2, row: 2, kind: "service" },
        { id: "admin", label: "Admin", sub: "reached 3 times", col: 3, row: 1, kind: "edge" },
        { id: "meetings", label: "Meetings", sub: "every team", col: 1, row: 3, kind: "edge" },
        { id: "fireflies", label: "Fireflies", sub: "AI notetaker", col: 2, row: 3, kind: "worker" },
        { id: "notes", label: "Meeting notes", sub: "by team", col: 3, row: 3, kind: "store" },
      ],
      edges: [
        { from: "user", to: "roles" },
        { from: "roles", to: "admin", label: "escalated", dashed: true },
        { from: "meetings", to: "fireflies" },
        { from: "fireflies", to: "notes" },
      ],
    },
  },
  {
    id: "kennel-ops",
    name: "Kennel Operations Platform",
    tier: "live",
    depth: "showcase",
    year: "2025",
    role: "Full-stack developer",
    lede: {
      client:
        "Runs a protection-dog kennel day to day: every dog, kennel and staff member, with activity check-ins, missed activities flagged, health reports and analytics.",
      recruiter:
        "Full-stack on an internal operations app for a protection-dog breeder: dog and kennel records, staff check-in and check-out per activity, health reporting, analytics and an activity log.",
      engineer:
        "Every activity is logged against a dog, a staff member and a time, so “missed” is computed from what did not happen rather than reported by anyone.",
    },
    stack: ["Role-based access", "Check-in / check-out", "Health records", "Analytics", "Activity log"],
    links: [
      {
        label: "Internal app — no custom domain",
        href: "https://dog-kennels.bubbleapps.io/version-test/",
      },
    ],
    outcomes: [
      "All dogs, kennels and staff in one system",
      "Daily activities checked in and out per dog, with missed ones flagged",
      "Health reports on every dog",
      "Analytics and a full activity log for the owner",
    ],
    flow: {
      nodes: [
        { id: "staff", label: "Staff", sub: "check in · out", col: 1, row: 1, kind: "edge" },
        { id: "dogs", label: "Dogs", sub: "kennel assigned", col: 1, row: 3, kind: "edge" },
        { id: "activity", label: "Activity log", sub: "who · what · when", col: 2, row: 2, kind: "service" },
        { id: "health", label: "Health reports", sub: "per dog", col: 3, row: 1, kind: "store" },
        { id: "missed", label: "Missed check", sub: "flags gaps", col: 3, row: 3, kind: "worker" },
        { id: "analytics", label: "Analytics", sub: "owner dashboard", col: 4, row: 2, kind: "edge" },
      ],
      edges: [
        { from: "staff", to: "activity" },
        { from: "dogs", to: "activity" },
        { from: "activity", to: "health" },
        { from: "activity", to: "missed" },
        { from: "activity", to: "analytics", label: "counts" },
        { from: "missed", to: "analytics" },
      ],
    },
  },
  {
    id: "ai-manager",
    name: "AI Manager — Early Warning for Teams",
    tier: "closed",
    depth: "showcase",
    year: "2026 — now",
    role: "Personal project · ongoing",
    lede: {
      client:
        "An ongoing product built on one idea: trouble in a business rarely arrives unannounced. It shows up first as small signals in everyday tools — and AI Manager exists to notice them and tell the right person early.",
      recruiter:
        "Ongoing solo product in TypeScript: connectors into everyday work tools, an AI judgement layer, and routing that decides who needs to know. Shown here as a concept while it is in development.",
      engineer:
        "The principle is that an alert has to earn its interruption: signals are normalised into one shape, judged with a confidence floor, then escalated, gathered into a digest, or dropped.",
    },
    stack: ["TypeScript", "Node.js", "LLMs", "Webhooks", "Event normalisation"],
    outcomes: [
      "Problems surface while they are still cheap to fix",
      "Each manager gets the one alert that matters, not another feed to read",
      "Quiet by default — silence means nothing needs you",
    ],
    internals: [
      "Wildly different tools reduced to one event shape before anything is judged",
      "A confidence floor and a digest tier, so false alarms never train people to ignore it",
    ],
    flow: {
      nodes: [
        { id: "tools", label: "Everyday tools", sub: "where work happens", col: 1, row: 2, kind: "edge" },
        { id: "signals", label: "Signals", sub: "one shape", col: 2, row: 2, kind: "service" },
        { id: "judge", label: "AI judgement", sub: "confidence floor", col: 3, row: 2, kind: "worker" },
        { id: "digest", label: "Digest", sub: "can wait", col: 4, row: 3, kind: "store" },
        { id: "route", label: "Routing", sub: "who owns it", col: 4, row: 2, kind: "service" },
        { id: "person", label: "The right person", sub: "told early", col: 5, row: 2, kind: "edge" },
      ],
      edges: [
        { from: "tools", to: "signals" },
        { from: "signals", to: "judge" },
        { from: "judge", to: "route", label: "urgent" },
        { from: "judge", to: "digest", label: "later" },
        { from: "route", to: "person" },
      ],
    },
  },
  {
    id: "case-study-generator",
    name: "AI Case Study Generator",
    tier: "closed",
    depth: "showcase",
    year: "2024",
    role: "Full-stack developer",
    lede: {
      client:
        "Generated complete EPSO-style case-study exercises for EU civil-service exam practice — the scenario and its documents — delivered as a finished document.",
      recruiter:
        "Full-stack on an AI case-study generator built on OpenAI's Assistants API, with an assistant seeded from a library of past case studies. The product has since been retired.",
      engineer:
        "Generation was a conversation, not a single prompt: each case study opened a thread, was refined over several turns against the seeded library, then finalised into a document.",
    },
    stack: ["OpenAI Assistants API", "Assistant threads", "Seeded example library", "Document export"],
    outcomes: [
      "Complete EPSO-style case studies generated on demand",
      "Grounded in a library of real past exercises rather than written from nothing",
      "Delivered as a finished document",
    ],
    flow: {
      nodes: [
        { id: "library", label: "Case library", sub: "past exercises", col: 1, row: 1, kind: "store" },
        { id: "request", label: "Request", sub: "new case study", col: 1, row: 2, kind: "edge" },
        { id: "assistant", label: "Assistant", sub: "OpenAI Assistants", col: 2, row: 2, kind: "worker" },
        { id: "thread", label: "Thread", sub: "multi-turn refine", col: 3, row: 2, kind: "service" },
        { id: "doc", label: "Document", sub: "final export", col: 4, row: 2, kind: "edge" },
      ],
      edges: [
        { from: "library", to: "assistant", label: "seeded" },
        { from: "request", to: "assistant" },
        { from: "assistant", to: "thread" },
        { from: "thread", to: "doc" },
      ],
    },
  },
  {
    id: "junassan",
    name: "Closet by Junassan — Fashion Storefront",
    tier: "open",
    depth: "showcase",
    year: "2026",
    role: "Design & full-stack",
    lede: {
      client:
        "A mobile-first storefront for a Pakistani fashion thrift label, shoppable like an Instagram feed — with an admin the owners run the whole shop from.",
      recruiter:
        "Designed and built end to end: Next.js 16, React 19, Tailwind v4 and Supabase, with a full admin for products, drops, orders, customers, reviews and sales analytics, and cash-on-delivery checkout.",
      engineer:
        "Orders go through one Postgres function that locks each product row, re-prices from the database and decrements stock atomically — the browser never decides a price, and an out-of-stock item fails the whole order.",
    },
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind v4",
      "Supabase",
      "PostgreSQL",
      "Row-Level Security",
      "Zustand",
      "Supabase Storage",
    ],
    links: [
      { label: "Live", href: "https://closet-by-junassan.vercel.app" },
      { label: "Source", href: "https://github.com/MAmmaadTehseen/closet-by-junassan" },
    ],
    outcomes: [
      "A shop that feels like the label's Instagram — product grid, rails, and weekly drops pinned under the hero as stories",
      "Filters, deals, a wishlist, order tracking and stock-urgency badges built for shopping on a phone",
      "Social proof from real recent orders, and reviews collected through a personal link on each order",
      "An admin with revenue and orders by day, top products, CSV order export and a command palette to jump anywhere",
    ],
    internals: [
      "create_order is one Postgres function: row locks, trusted price rehydration and an atomic stock decrement",
      "Row-level security leaves products readable and everything else deny-by-default; the admin sits behind its own auth",
      "Product images through Supabase Storage with an admin uploader; drops, reviews and order email each added as their own migration",
      "Brand details, contact and WhatsApp number live in one config file, so the owners change copy without touching components",
      "Checkout is structured so a payment gateway can be added later without rewriting the flow",
    ],
    flow: {
      nodes: [
        { id: "shopper", label: "Shopper", sub: "mobile-first", col: 1, row: 2, kind: "edge" },
        { id: "store", label: "Storefront", sub: "Next.js 16", col: 2, row: 2, kind: "service" },
        { id: "drops", label: "Drops", sub: "weekly stories", col: 3, row: 1, kind: "edge" },
        { id: "rpc", label: "Order function", sub: "locks · stock", col: 3, row: 2, kind: "worker" },
        { id: "reviews", label: "Reviews", sub: "per-order link", col: 3, row: 3, kind: "edge" },
        { id: "db", label: "Supabase", sub: "RLS · storage", col: 4, row: 2, kind: "store" },
        { id: "admin", label: "Admin", sub: "analytics · orders", col: 5, row: 2, kind: "service" },
      ],
      edges: [
        { from: "shopper", to: "store" },
        { from: "store", to: "drops", label: "stories" },
        { from: "store", to: "rpc" },
        { from: "store", to: "reviews", label: "review" },
        { from: "rpc", to: "db", label: "atomic" },
        { from: "drops", to: "db" },
        { from: "reviews", to: "db" },
        { from: "admin", to: "db", label: "manage" },
      ],
    },
  },
  {
    id: "finance-manager",
    name: "Batwa — Personal Finance Tracker",
    tier: "live",
    depth: "showcase",
    year: "2026",
    role: "Solo build",
    lede: {
      client:
        "A personal finance tracker for Pakistan that you never have to type into: it reads the SMS your bank already sends, files each transaction, and only asks when it genuinely does not know.",
      recruiter:
        "Solo build across web and mobile: a Vite and React 19 PWA and an Expo Android app sharing one TypeScript core, on Supabase with row-level security, plus a native Kotlin SMS capture module and over-the-air updates.",
      engineer:
        "There is no bespoke API: both apps talk to Postgres directly behind row-level security, and bank SMS reach one ingest function through a native receiver, a notification-listener fallback and a retry queue.",
    },
    stack: [
      "React 19",
      "TypeScript",
      "Vite PWA",
      "Expo (React Native)",
      "Kotlin",
      "Supabase",
      "PostgreSQL",
      "Row-Level Security",
      "React Query",
      "EAS Update",
    ],
    links: [{ label: "Live", href: "https://finance-manager-eight-omega.vercel.app" }],
    outcomes: [
      "Spending logged automatically from the bank SMS you already receive",
      "Transactions categorised from what you have taught it, with a review inbox for anything new",
      "Installable on the web, with a native Android app",
      "Multi-user, with every person's data private to them",
    ],
    internals: [
      "An npm-workspaces monorepo: the PWA and the Android app share one core — types, money handling, the Supabase client and the whole React Query data layer",
      "Android capture through a manifest-registered SMS receiver, a notification-listener fallback and a WorkManager retry queue, all posting to one Edge Function",
      "Money stored as numeric(14,2), always positive, with direction taken from the transaction type — never a signed float",
      "iOS has no SMS API, so capture there is deliberately manual rather than faked",
    ],
    flow: {
      nodes: [
        { id: "bank", label: "Bank SMS", sub: "every transaction", col: 1, row: 2, kind: "edge" },
        { id: "android", label: "Android app", sub: "Kotlin receiver", col: 2, row: 2, kind: "service" },
        { id: "retry", label: "Retry queue", sub: "WorkManager", col: 3, row: 3, kind: "worker" },
        { id: "ingest", label: "sms-ingest", sub: "categorises", col: 3, row: 2, kind: "worker" },
        { id: "db", label: "Supabase", sub: "RLS · per user", col: 4, row: 2, kind: "store" },
        { id: "inbox", label: "Review inbox", sub: "only the unknowns", col: 5, row: 1, kind: "edge" },
        { id: "web", label: "Web PWA", sub: "installable", col: 5, row: 3, kind: "edge" },
      ],
      edges: [
        { from: "bank", to: "android", label: "SMS" },
        { from: "android", to: "ingest", label: "POST" },
        { from: "android", to: "retry", label: "offline" },
        { from: "ingest", to: "db" },
        { from: "db", to: "inbox", label: "unsure" },
        { from: "db", to: "web", label: "sync" },
      ],
    },
  },

  /* ========================== short entries ========================= */
  {
    id: "destiny-ai",
    name: "Destiny AI — Inventory Forecasting",
    tier: "closed",
    depth: "short",
    year: "2025",
    role: "Full-stack developer",
    lede: {
      client:
        "Stock that manages itself: it forecasts demand, says what to reorder and when, and answers questions about the inventory in plain English.",
      recruiter:
        "Full-stack on an AI inventory manager: demand forecasting from sales history, reorder suggestions and low-stock alerts, a chat over inventory data, and AI-written reports.",
      engineer:
        "Reorder suggestions carry a quantity and a date, not just a low-stock warning — the forecast is what decides both.",
    },
    stack: ["Demand forecasting", "Reorder engine", "LLM chat", "AI reports"],
    outcomes: [
      "Demand forecast from sales history",
      "What to restock, when, and how much — with low-stock alerts",
      "Ask the inventory questions in plain English",
      "AI-written reports on trends, dead stock and best sellers",
    ],
  },
  {
    id: "jarvis",
    name: "Jarvis — Accountability Bot",
    tier: "open",
    depth: "short",
    year: "2026 — now",
    role: "Personal project · ongoing",
    lede: {
      client:
        "An ongoing personal project: a bot that runs my learning in public — one focus a day, an evening check-in, and a weekly scorecard I post on LinkedIn.",
      recruiter:
        "Self-hosted Discord bot in TypeScript on AWS Lambda and DynamoDB, running at $0 a month on the free tier. Every AWS and DevOps skill I pick up gets applied to it first.",
      engineer:
        "It started on Telegram; when that API turned out to be blocked where I live, the transport moved to Discord without the domain or database layers changing a line.",
    },
    stack: ["TypeScript", "Discord API", "AWS Lambda", "DynamoDB", "Fastify", "Zod", "GitHub Actions"],
    links: [{ label: "Source", href: "https://github.com/MAmmaadTehseen/jarvis" }],
    outcomes: [
      "Each morning names the day's one focus; each evening asks whether it happened",
      "Notices two missed days in a row and says so",
      "Turns the logs into a weekly scorecard with streaks, and drafts the daily “what I learned” post",
    ],
    internals: [
      "The rule: every AWS and DevOps skill gets applied to Jarvis first — Terraform, least-privilege IAM, OIDC deploys, alarms that report through Jarvis itself",
      "Tests cover date maths, scoring, streaks and Discord signature verification",
    ],
  },
  {
    id: "namaz-reminder",
    name: "Namaz Reminder — Slack Prayer Bot",
    tier: "open",
    depth: "short",
    year: "2026",
    role: "Built for my company",
    lede: {
      client:
        "Built for my company: the team keeps prayer times in a Slack Canvas, and a few minutes before each one the bot posts the reminder in the channel — nobody has to remember to.",
      recruiter:
        "Slack bot in TypeScript, driven by a team-edited Slack Canvas and run free on GitHub Actions every five minutes, with a kill switch, weekend and holiday skips and per-prayer messages.",
      engineer:
        "Exactly-once on a five-minute cron: each tick parses the Canvas, posts whatever is due, then commits a dedupe marker back to the repo so a retry never double-posts.",
    },
    stack: ["TypeScript", "Slack API", "Slack Canvas", "GitHub Actions", "Zod", "Next.js"],
    links: [{ label: "Source", href: "https://github.com/MAmmaadTehseen/namaz-reminder" }],
    outcomes: [
      "Prayer reminders posted to the team channel a few minutes before each time",
      "Times edited by anyone in a Slack Canvas — no code, no redeploy",
      "Weekends and holidays skipped, with a kill switch and custom messages per prayer",
    ],
    internals: [
      "All logic in framework-agnostic TypeScript, shared by the CI script and an optional dashboard",
      "A strict line parser over the Canvas: anything that does not match is ignored, never guessed at",
      "Runs free on a GitHub Actions cron, with the committed dedupe marker making every post exactly-once",
    ],
  },
  {
    id: "rain-alert",
    name: "Rain Alert",
    tier: "closed",
    depth: "short",
    year: "2026",
    role: "Built for the office",
    lede: {
      client:
        "A rain alert for the office: it checks three weather services every hour and messages me when rain is likely that afternoon — so plans get made before the rain, not after.",
      recruiter:
        "Hourly GitHub Actions job in Node.js that queries Open-Meteo, MET Norway and WeatherAPI in parallel and sends a Slack DM on a majority vote.",
      engineer:
        "Three sources vote on the 1–6pm window and two must agree; a source that times out drops out of the vote instead of failing the run, and a cached marker keeps it to one message a day.",
    },
    stack: ["Node.js", "GitHub Actions", "Open-Meteo", "MET Norway", "WeatherAPI", "Slack API", "Luxon"],
    outcomes: [
      "A Slack message only when rain is genuinely likely that afternoon",
      "At most one alert a day",
    ],
    internals: [
      "A source votes rain if any hour in the window crosses a 40% chance or 0.2 mm an hour",
      "Eight-second timeout per source; a dead source is dropped from the vote, never fatal",
      "OpenWeatherMap left out on purpose — its free tier is three-hourly, too coarse for a five-hour window",
    ],
  },
];

/** One line each, no page: real work, too small or too private for more. */
export const alsoBuilt: { name: string; note: string }[] = [
  { name: "Event Snapshot", note: "QR-code event photo sales — guests scan, pay and download their photos" },
  { name: "Porta-cabin booking site", note: "Landing page, booking form and admin table for a luxury cabin rental" },
];

/**
 * Merged pull requests to other people's projects. To add one, put a line in
 * that project's `prs`, or add the project; the totals in the headline are
 * counted from this list. `featured` gives a PR a card, in the order listed
 * here; the rest go in the "Show all" list. `stars` is approximate and written
 * by hand. `partOf` folds a second repository into its parent project's count.
 * The wording is "contributor": never maintainer, member or employee.
 * `quote` is what a maintainer wrote on that PR, shown in a card on hover: their
 * exact words, linked to the comment, never a bot's.
 */
export type Quote = { text: string; by: string; href: string };
export type PullRequest = { what: string; href: string; featured?: boolean; quote?: Quote };
export type OpenSourceProject = { name: string; stars?: string; partOf?: string; prs: PullRequest[] };
export const openSource: { title: string; note: string; all: string; projects: OpenSourceProject[] } = {
  title: "Open source contributions",
  note: "Bug fixes, features and docs in JavaScript and TypeScript projects, including Ionic, Swiper, discord.js, IBM's Carbon, Microsoft's Lage and Google Chrome Labs' Bubblewrap.",
  all: "https://github.com/search?q=author%3AMAmmaadTehseen+is%3Apr+is%3Amerged&type=pullrequests",
  projects: [
    {
      name: "Ionic Framework",
      stars: "52k+",
      prs: [
        {
          what: "Fixed overlays so they respect the keyboardClose setting and no longer close the phone keyboard.",
          href: "https://github.com/ionic-team/ionic-framework/pull/31867",
          quote: {
            text: "Congrats on your first contribution to Ionic Framework, and thanks for turning the review around so quickly! This fix will be included in the next release.",
            by: "@thetaPC, Ionic Framework",
            href: "https://github.com/ionic-team/ionic-framework/pull/31867#issuecomment-7428124800",
          },
          featured: true,
        },
      ],
    },
    {
      name: "Sequelize",
      stars: "30k+",
      prs: [
        {
          what: 'Fixed sync() adding indexes to existing tables when "alter" was not requested.',
          href: "https://github.com/sequelize/sequelize/pull/18689",
        },
      ],
    },
    {
      name: "Swiper",
      stars: "41k+",
      prs: [
        {
          what: "Fixed slides being cut off when the phone's address bar shows or hides.",
          href: "https://github.com/nolimits4web/swiper/pull/8296",
          featured: true,
        },
      ],
    },
    {
      name: "discord.js",
      stars: "26k+",
      prs: [
        {
          what: "Fixed an error thrown when checking or changing message flags by name.",
          href: "https://github.com/discordjs/discord.js/pull/11822",
          featured: true,
        },
      ],
    },
    {
      name: "Ember.js",
      stars: "22k+",
      prs: [
        {
          what: "Clearer error message for named blocks nested inside other blocks.",
          href: "https://github.com/emberjs/ember.js/pull/21959",
        },
        {
          what: "Documented that {{#each}} does not support sparse arrays.",
          href: "https://github.com/emberjs/ember.js/pull/21953",
        },
      ],
    },
    {
      name: "Carbon Design System, by IBM",
      stars: "9k+",
      prs: [
        {
          what: "Fixed very large dropdowns freezing the page: 50,000 options now render in 4 seconds, not 200.",
          href: "https://github.com/carbon-design-system/carbon/pull/24586",
          featured: true,
        },
      ],
    },
    {
      name: "Bubblewrap, by Google Chrome Labs",
      stars: "3k+",
      prs: [
        {
          what: "Fixed the install command failing when you name the app file.",
          href: "https://github.com/GoogleChromeLabs/bubblewrap/pull/1097",
          featured: true,
        },
        {
          what: "Folder paths starting with ~ now work for the JDK and Android SDK settings.",
          href: "https://github.com/GoogleChromeLabs/bubblewrap/pull/1098",
        },
      ],
    },
    {
      name: "Lage, by Microsoft",
      stars: "800+",
      prs: [
        {
          what: "Scripts run through Yarn or pnpm no longer get a stray extra argument.",
          href: "https://github.com/microsoft/lage/pull/1300",
          featured: true,
        },
      ],
    },
    {
      name: "Elastic Charts, by Elastic",
      stars: "400+",
      prs: [
        {
          what: "Fixed the wrong bar being highlighted on charts with 1-millisecond intervals.",
          href: "https://github.com/elastic/elastic-charts/pull/2996",
          quote: {
            text: "thanks for looking into this @MAmmaadTehseen. looks good! also tested locally with the story in the issue description and the bug is gone.",
            by: "@biamalveiro, Elastic Charts",
            href: "https://github.com/elastic/elastic-charts/pull/2996#pullrequestreview-6543593139",
          },
        },
      ],
    },
    {
      name: "stdlib",
      stars: "6k+",
      prs: [
        {
          what: "Fixed a statistics function (signrank CDF) that rounded values instead of flooring them.",
          href: "https://github.com/stdlib-js/stdlib/pull/17800",
          quote: {
            text: "Thanks for updating all three! This looks good to me.",
            by: "Mara Averick, stdlib",
            href: "https://github.com/stdlib-js/stdlib/pull/17800#pullrequestreview-6470771549",
          },
        },
      ],
    },
    {
      name: "JS-Interpreter, by Neil Fraser",
      stars: "2k+",
      prs: [
        {
          what: "Fixed an error thrown when breaking out of a labelled try statement.",
          href: "https://github.com/NeilFraser/JS-Interpreter/pull/294",
          quote: {
            text: "Yes, this looks good to me. This bug was a challenging one to understand. Thanks!",
            by: "Neil Fraser, creator of JS-Interpreter",
            href: "https://github.com/NeilFraser/JS-Interpreter/pull/294#issuecomment-8139655391",
          },
        },
      ],
    },
    {
      name: "Zag, by Chakra UI",
      stars: "5k+",
      prs: [
        {
          what: "Fixed the drawer reporting the wrong height during transitions.",
          href: "https://github.com/chakra-ui/zag/pull/3860",
        },
      ],
    },
    {
      name: "Sequelize website",
      partOf: "Sequelize",
      prs: [
        {
          what: "Updated the docs for the sync() change.",
          href: "https://github.com/sequelize/website/pull/861",
        },
      ],
    },
    {
      name: "JavaScript Obfuscator",
      stars: "16k+",
      prs: [
        {
          what: "Fixed the options argument of dynamic import() being dropped.",
          href: "https://github.com/javascript-obfuscator/javascript-obfuscator/pull/1491",
        },
      ],
    },
    {
      name: "Vditor",
      stars: "11k+",
      prs: [
        {
          what: "Fixed bold, italic and strikethrough when the selection has a space at the edge.",
          href: "https://github.com/Vanessa219/vditor/pull/1962",
          quote: {
            text: "Thank you for the fix and the regression tests.",
            by: "@88250, Vditor",
            href: "https://github.com/Vanessa219/vditor/pull/1962#issuecomment-8028866194",
          },
        },
      ],
    },
    {
      name: "TiddlyWiki",
      stars: "8k+",
      prs: [
        {
          what: "Links now work when there are spaces around the URL.",
          href: "https://github.com/TiddlyWiki/TiddlyWiki5/pull/10191",
        },
        {
          what: "Text boxes set to take focus now do so inside pop-up windows too.",
          href: "https://github.com/TiddlyWiki/TiddlyWiki5/pull/10193",
          quote: {
            text: "thank you, much appreciated.",
            by: "Jeremy Ruston, creator of TiddlyWiki",
            href: "https://github.com/TiddlyWiki/TiddlyWiki5/pull/10193#issuecomment-8221664657",
          },
        },
      ],
    },
    {
      name: "AntV X6",
      stars: "6k+",
      prs: [
        {
          what: "Fixed cell tools staying visible after their diagram cell was hidden.",
          href: "https://github.com/antvis/X6/pull/5143",
        },
      ],
    },
    {
      name: "Stretchly",
      stars: "6k+",
      prs: [
        {
          what: "Added break ideas that help avoid dry eyes.",
          href: "https://github.com/hovancik/stretchly/pull/1927",
        },
      ],
    },
    {
      name: "flow-typed",
      stars: "3k+",
      prs: [
        {
          what: "Fixed the Prettier type definitions on modern Flow.",
          href: "https://github.com/flow-typed/flow-typed/pull/4707",
        },
        {
          what: "Added the missing cache property to the lodash memoize types.",
          href: "https://github.com/flow-typed/flow-typed/pull/4709",
        },
      ],
    },
    {
      name: "Obsidian Fast Note Sync",
      stars: "3k+",
      prs: [
        {
          what: "Read-only mode no longer uploads settings to the server.",
          href: "https://github.com/haierkeys/obsidian-fast-note-sync/pull/343",
        },
      ],
    },
    {
      name: "Obsidian Linter",
      stars: "2k+",
      prs: [
        {
          what: "Footnotes are now matched to their references even when upper and lower case differ.",
          href: "https://github.com/platers/obsidian-linter/pull/1707",
        },
        {
          what: "Pasting code no longer loses numbers that only look like footnotes.",
          href: "https://github.com/platers/obsidian-linter/pull/1708",
          quote: {
            text: "I will go ahead and accept this as it was likely not the original intent to hit pasted code blocks or inline code.",
            by: "Peter Kaufman, Obsidian Linter",
            href: "https://github.com/platers/obsidian-linter/pull/1708#issuecomment-8222065734",
          },
        },
      ],
    },
    {
      name: "Obsidian Spaced Repetition",
      stars: "2k+",
      prs: [
        {
          what: "Fixed text below a flashcard disappearing when schedules are saved in callouts.",
          href: "https://github.com/st3v3nmw/obsidian-spaced-repetition/pull/1697",
        },
      ],
    },
    {
      name: "TypeScriptToLua",
      stars: "2k+",
      prs: [
        {
          what: "Removed a needless argument from the generated Map and Set code that editors flagged.",
          href: "https://github.com/TypeScriptToLua/TypeScriptToLua/pull/1783",
        },
      ],
    },
    {
      name: "MathLive",
      stars: "2k+",
      prs: [
        {
          what: "Screen readers now speak overlines, underlines and arrows drawn over math.",
          href: "https://github.com/arnog/mathlive/pull/3186",
        },
      ],
    },
    {
      name: "Nanocoder",
      stars: "2k+",
      prs: [
        {
          what: "Fixed the wrong AI model being used after approving a plan.",
          href: "https://github.com/Nano-Collective/nanocoder/pull/2533",
          quote: {
            text: "Sharing one helper between Shift+Tab and plan approval is the right way to stop the two drifting again, and awaiting the switch before the mode flip is the detail that matters: it keeps the implementation turn off the plan-mode client.",
            by: "@will-lamerton, Nanocoder",
            href: "https://github.com/Nano-Collective/nanocoder/pull/2533#pullrequestreview-6188055378",
          },
        },
      ],
    },
    {
      name: "Kobalte",
      stars: "1.9k+",
      prs: [
        {
          what: "Toast timers now resume after a hovered or focused toast is dismissed.",
          href: "https://github.com/kobaltedev/kobalte/pull/951",
          quote: {
            text: "Thanks for iterating through all of these edge cases — this is looking great!",
            by: "@davedbase, Kobalte",
            href: "https://github.com/kobaltedev/kobalte/pull/951#pullrequestreview-6515874304",
          },
        },
      ],
    },
    {
      name: "Bulwark Webmail",
      stars: "1.7k+",
      prs: [
        {
          what: "Added a way for a send check to replace the message subject.",
          href: "https://github.com/bulwarkmail/webmail/pull/2276",
        },
        {
          what: "Fixed Backspace interrupting IME text input (such as Japanese) in the composer.",
          href: "https://github.com/bulwarkmail/webmail/pull/2320",
        },
      ],
    },
    {
      name: "CSpell",
      stars: "1.7k+",
      prs: [
        {
          what: "Unreadable config files are now reported instead of ignored.",
          href: "https://github.com/streetsidesoftware/cspell/pull/9769",
        },
      ],
    },
    {
      name: "ONEARMY Community Platform",
      stars: "1.4k+",
      prs: [
        {
          what: "Moved the profile badge label to the new UI library.",
          href: "https://github.com/ONEARMY/community-platform/pull/5092",
        },
        {
          what: "Fixed long profile badge names not wrapping.",
          href: "https://github.com/ONEARMY/community-platform/pull/5112",
          quote: {
            text: "Great @MAmmaadTehseen, thank you!",
            by: "@mariojsnunes, ONEARMY",
            href: "https://github.com/ONEARMY/community-platform/pull/5112#issuecomment-7589872405",
          },
        },
        {
          what: "Moved the user settings buttons to the new UI library.",
          href: "https://github.com/ONEARMY/community-platform/pull/5185",
          quote: {
            text: "Lovely, thanks!",
            by: "@benfurber, ONEARMY",
            href: "https://github.com/ONEARMY/community-platform/pull/5185#issuecomment-7989833100",
          },
        },
      ],
    },
    {
      name: "e18e module-replacements",
      stars: "1k+",
      prs: [
        {
          what: "Added hash.js to the list of packages with better replacements.",
          href: "https://github.com/e18e/module-replacements/pull/1434",
        },
      ],
    },
    {
      name: "React Bootstrap Typeahead",
      stars: "1k+",
      prs: [
        {
          what: "Fixed search highlighting for text with accents and special characters.",
          href: "https://github.com/ericgio/react-bootstrap-typeahead/pull/884",
        },
      ],
    },
    {
      name: "Kule",
      stars: "500+",
      prs: [
        {
          what: "On phones, the video caption now gets out of the way when the sign-in card opens, instead of covering the inputs and buttons.",
          href: "https://github.com/zaylora/video-canvas/pull/392",
        },
      ],
    },
    {
      name: "ioBroker",
      stars: "290+",
      prs: [
        {
          what: "An add-on's settings tab no longer stays behind in the admin menu after a new version removes it.",
          href: "https://github.com/ioBroker/ioBroker.js-controller/pull/3832",
          quote: {
            text: "lgtm",
            by: "@GermanBluefox, ioBroker",
            href: "https://github.com/ioBroker/ioBroker.js-controller/pull/3832#pullrequestreview-6584925027",
          },
        },
      ],
    },
    {
      name: "date-holidays",
      stars: "1.1k+",
      prs: [
        {
          what: "Corrected Ukraine's public holidays: Victory Day moved to 8 May from 2024 onward.",
          href: "https://github.com/commenthol/date-holidays/pull/770",
        },
      ],
    },
  ],
};

// pure-annotated so a client bundle that never uses these can still drop the
// project data — a bare top-level call would pin all of it into every chunk
export const showcase = /* @__PURE__ */ projects.filter((project) => project.depth === "showcase");
export const featured = /* @__PURE__ */ projects.filter((project) => project.featured);
export const shortEntries = /* @__PURE__ */ projects.filter((project) => project.depth === "short");

/** Grouped honestly by how often it is actually in my hands. */
export const stackGroups: { label: string; note: string; items: string[] }[] = [
  {
    label: "Daily",
    note: "In my hands most days",
    items: ["TypeScript", "Node.js", "Express", "Prisma", "PostgreSQL", "Next.js", "React", "Tailwind"],
  },
  {
    label: "Regular",
    note: "Reached for when the work calls for them",
    items: [
      "Supabase",
      "NestJS",
      "OpenAI",
      "LangChain",
      "ChromaDB",
      "Redis + Bull",
      "Socket.IO",
      "Stripe",
      "Docker",
      "AWS S3 / CloudFront",
      "Redux Toolkit",
      "React Query",
      "Zod",
    ],
  },
  {
    label: "Working knowledge",
    note: "Shipped with them, would not call myself a specialist",
    items: [
      "n8n",
      "Twilio",
      "MongoDB",
      "Mailgun",
      "Zustand",
      "shadcn/ui",
      "Cypress",
      "Sentry",
      "Vercel",
      "GitHub Actions",
    ],
  },
];

export const meta = {
  /** Under ~60 characters so Google shows it whole; name first, because the
   *  highest-intent search for a portfolio is the person's own name. */
  title: "Ammaad Tehseen — Full-stack & AI Engineer, Lahore",
  description:
    "Muhammad Ammaad Tehseen — full-stack and AI engineer in Lahore, Pakistan, taking freelance work. SaaS platforms, AI features and agents, workflow automation and app rescues, shipped to production for clients in healthcare, real estate, travel and more.",
};
