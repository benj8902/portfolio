export const site = {
  name: "Ben Jacobs",
  // PLACEHOLDER: update once the real production domain is known (custom domain or *.vercel.app).
  url: "https://benjacobs.dev",
  role: "Software Developer · QA / Test Automation · AI Automation",
  tagline: "I build and test AI-powered tools, and I prove they work.",
  location: "Clearwater, FL",
  email: "benj080902@gmail.com",
  linkedin: "https://linkedin.com/in/benjaminjacobs8902",
  github: "https://github.com/benj8902",
  resumeHref: "/Ben_Jacobs_Resume.pdf",
};

export const frontdeskAI = {
  name: "FrontDesk AI",
  oneLiner:
    "A multi-tenant AI front desk for local service businesses: a one-line embeddable widget answers from each business's own info, never invents prices, captures leads and emails the owner.",
  demoHref: "https://frontdesk-by-ben.vercel.app/demo.html",
  repoHref: "https://github.com/benj8902/frontdesk-ai",
  caseStudyHref: "/projects/frontdesk-ai",
  videoUrl: "", // PLACEHOLDER: paste the YouTube demo link here
  stack: ["Next.js", "TypeScript", "Claude API (tool use)", "Supabase Postgres", "Vercel"],
  evalProgression: [
    { label: "v1", score: 24, total: 26 },
    { label: "v2", score: 26, total: 26 },
    { label: "v3", score: 28, total: 28 },
  ],
  highlights: [
    "28-case eval suite (behavior and prompt injection) using code checks, database assertions, and an LLM judge. Caught 3 real bugs.",
    "Eval score went 24/26 → 26/26 → 28/28; the suite gates CI at a 90% pass rate.",
    "Secured with Postgres row-level security tested across two tenants, per-visitor and global rate limits, and Sentry.",
    "Playwright E2E tests run on desktop and mobile in CI.",
  ],
};

export const frontdeskCaseStudy = {
  problem:
    "Local service businesses lose leads after hours and on weekends: no one answers the phone, and a generic chatbot either makes things up or can't take a message. FrontDesk AI is a one-line embeddable widget that answers from each business's own information, never invents prices or availability, and captures the lead with a notification to the owner — multi-tenant, so one deployment serves many businesses with isolated data.",
  architecture: {
    nodes: [
      { id: "widget", label: "Embed Widget", sub: "one <script> tag" },
      { id: "api", label: "Next.js API", sub: "tool-use orchestration" },
      { id: "claude", label: "Claude API", sub: "tool use, grounded answers" },
      { id: "supabase", label: "Supabase Postgres", sub: "RLS per tenant" },
      { id: "dashboard", label: "Owner Dashboard", sub: "leads, RLS-scoped" },
    ],
  },
  debuggingStory: {
    title: "The lead that lost its city",
    body: [
      "An owner reported a lead that came through with a phone number and a message, but no city — just enough missing that a callback took an extra round of back-and-forth to figure out where the customer actually was.",
      "The capture tool's address field was optional, so the model would sometimes omit the city when a conversation moved fast. I reproduced it with an eval that asserts directly against the database record for the captured lead, not just the chat reply — and it failed 2 of 3 runs.",
      "The fix was in the schema, not the prompt: making the tool's address field required forces the model to ask for it before the tool call can succeed, instead of hoping it remembers to. Full suite went from 26/28 to 28/28.",
    ],
  },
};

export const saucedemo = {
  name: "Saucedemo Playwright Test Suite",
  repoHref: "https://github.com/benj8902/saucedemo-playwright",
  oneLiner:
    "31 UI and API tests in Playwright + TypeScript using the Page Object Model, across Chromium, Firefox, and WebKit, on every push through GitHub Actions.",
  highlights: [
    "Found and documented 7 defects through exploratory testing.",
    "API tests with token auth and a 403 negative test.",
    "Fixed a flaky test that passed on an empty list.",
  ],
};

export const experience = [
  {
    title: "Junior Developer",
    company: "Microf LLC",
    location: "Atlanta, GA",
    period: "April 2025 – Nov 2026",
    bullets: [
      "Redesigned the customer chatbot's conversation flows with the CTO, using Claude to analyze complaints and chat logs; drove $120,000+ in business impact and 110+ new applications in the first month.",
      "Designed positive and negative Postman test cases to validate database upgrades and schema changes during an enterprise system upgrade affecting thousands of daily transactions.",
      "Migrated legacy .asp reports to SQL on a modern RDBMS; built a Django reporting app with 50+ reusable queries, scheduled email reports, and data visualizations.",
    ],
  },
];

export const skills = [
  {
    group: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "SQL", "Java", "C", "HTML/CSS"],
  },
  {
    group: "Testing & QA",
    items: [
      "Playwright",
      "E2E & Regression Testing",
      "REST API Testing (Postman)",
      "Page Object Model",
      "LLM Evals",
      "CI/CD",
    ],
  },
  {
    group: "AI",
    items: [
      "Claude API",
      "Tool Use",
      "Structured Outputs",
      "Prompt Design",
      "LLM-as-Judge Evals",
    ],
  },
  {
    group: "Frameworks & Data",
    items: ["Next.js", "React", "Django", "PostgreSQL / Supabase (RLS)", "MySQL"],
  },
  {
    group: "Tools",
    items: ["Git", "GitHub Actions", "Vercel", "Sentry"],
  },
];

export const about = {
  paragraphs: [
    "B.S. in Computer Science from the University of Georgia (2024). I originally wanted to study graphic design and came to computer science to build things creatively; that's why I care how things look and whether they work.",
    "Based in Clearwater, FL. Open to remote, or on-site/hybrid across Tampa Bay. Available immediately.",
  ],
};

export const workWithMe = {
  // PLACEHOLDER: copy below is a draft for Ben to approve before publishing.
  body:
    "I build websites and AI automations for Tampa Bay small businesses — from a site that actually converts to a front-desk assistant that answers after hours. [PLACEHOLDER: add pricing/engagement model, e.g. flat-fee site builds or a monthly retainer for automations.]",
  ctaLabel: "Let's talk",
};
