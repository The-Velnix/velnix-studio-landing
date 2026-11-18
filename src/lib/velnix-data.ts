export interface Capability {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  deliverables: string[];
  labels: string[];
  accent: string;
  relatedProjects: string[];
}

export interface EngagementModel {
  iconKey: "blocks" | "bot" | "chart" | "compass";
  n: string;
  title: string;
  time: string;
  text: string;
  includes: string[];
}

export interface CaseStudy {
  id: string;
  name: string;
  category: string;
  filterGroup: "ai-dev" | "mobile" | "infra" | "fintech";
  tagline: string;
  description: string;
  challenge: string;
  solution: string;
  shipped: string[];
  tech: string[];
  mark: string;
  accent: string;
  mockupType: "codedog" | "veddb" | "biznest" | "inboxfm" | "doxify" | "fakepe";
  specs: Array<{ label: string; value: string }>;
}

export interface OperatingPrinciple {
  iconKey: "compass" | "blocks" | "layers" | "signal" | "check" | "chart";
  n: string;
  title: string;
  description: string;
}

export interface WorkingStandard {
  iconKey: "layers" | "lock" | "check" | "signal";
  title: string;
  description: string;
}

export interface ProcessStage {
  id: string;
  phase: string;
  label: string;
  title: string;
  detail: string;
  outputs: string[];
}

export interface TechGroup {
  id: string;
  layer: string;
  description: string;
  items: Array<{
    name: string;
    usedIn: string[];
  }>;
}

export interface ClientTrackProject {
  id: string;
  name: string;
  location: string;
  status: "Completed" | "Ongoing";
  description: string;
  tag: string;
}

export interface Founder {
  name: string;
  role: string;
  mark: string;
}

export interface BlogPost {
  slug: string;
  tag: string;
  date: string;
  read: string;
  readFull: string;
  title: string;
  excerpt: string;
  dek: string;
  number: string;
  sections: Array<[string, string[]]>;
}

export const BRAND_PALETTE = {
  deepForest: "#172B25",
  deepForestRecessed: "#11211C",
  warmIvory: "#F3F0E8",
  warmIvoryPaper: "#FAF8F3",
  warmStone: "#EAE5D9",
  burntTerracotta: "#C66B45",
  richCharcoal: "#242522",
  charcoalMuted: "#52544E",
  mutedSage: "#B4B8A3",
  mutedSageTint: "#E2E4D8",
} as const;

export const COMPANY_INFO = {
  name: "Velnix",
  legalName: "The Velnix",
  wordmark: "Velnix",
  tagline: "Building scalable IT solutions for tomorrow",
  legacyMissionTagline: "Building scalable IT solutions for tomorrow",
  heroHeadline: {
    line1: "Engineering",
    line2: "what's next",
  },
  heroSubtext:
    "We design, engineer and ship web platforms, mobile apps, Go infrastructure and grounded AI with direct founder ownership",
  heroSupporting:
    "From foundational product architecture to production software, mobile applications, and applied AI systems, we partner with ambitious companies to build technology that endures.",
  founded: "1 June 2026",
  email: "hello@thevelnix.com",
  address: [
    "FF-09 Saffron Icon,",
    "Near Senior Citizen Garden,",
    "Anand, Gujarat, India",
    "Working globally / IST",
  ],
  officeHours: "Mon-Fri, 10:00 - 19:00 IST",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/the-velnix" },
    { label: "Instagram", href: "https://www.instagram.com/the_velnix?igsh=dDhnNjRmcTB5eWdw" },
    { label: "X / Twitter", href: "https://x.com/The_Velnix" },
    { label: "Dribbble", href: "https://dribbble.com/the-velnix" },
  ],
} as const;

export const CAPABILITIES: Capability[] = [
  {
    id: "01",
    slug: "web-development",
    title: "Web Development",
    shortTitle: "Web",
    summary: "Modern web applications, SaaS platforms, and full-stack product architectures",
    description:
      "We engineer responsive, high-speed web products from interactive dashboards to customer-facing platforms, balancing refined interface craft with clean, maintainable TypeScript codebases.",
    deliverables: [
      "SaaS & web application architecture",
      "Interactive developer & operational consoles",
      "SSR & static performance optimization",
      "Component libraries and design token systems",
    ],
    labels: ["React", "Next.js", "TypeScript", "TailwindCSS", "Vite"],
    accent: "#C66B45",
    relatedProjects: ["codedog", "inboxfm", "doxify"],
  },
  {
    id: "02",
    slug: "mobile-app-development",
    title: "Mobile App Development",
    shortTitle: "Mobile",
    summary: "Cross-platform mobile apps built for smooth native feel and everyday utility",
    description:
      "From commerce applications to unified SMB workspaces, we build mobile products with offline-first caching, push notification pipelines, and clean state synchronization.",
    deliverables: [
      "Cross-platform iOS & Android builds",
      "Offline-first local data caching",
      "Real-time chat & push notification pipelines",
      "Integrated payment and booking workflows",
    ],
    labels: ["Flutter", "Dart", "Firebase", "Stripe API", "Offline-First"],
    accent: "#172B25",
    relatedProjects: ["biznest"],
  },
  {
    id: "03",
    slug: "ui-ux-design",
    title: "UI/UX Design",
    shortTitle: "Design",
    summary: "User-centered interfaces, design systems, and brand-coherent digital experiences",
    description:
      "We shape complex technical and business workflows into simple, intuitive interfaces—establishing reusable Figma component systems and visual consistency from first wireframe to production.",
    deliverables: [
      "Information architecture & user flows",
      "Figma component & design systems",
      "Developer UX & data-heavy console design",
      "Brand-aligned visual & social assets",
    ],
    labels: ["Figma", "Design Systems", "Interaction Design", "Developer UX", "Brand UI"],
    accent: "#C66B45",
    relatedProjects: ["codedog", "veddb", "inboxfm"],
  },
  {
    id: "04",
    slug: "custom-software-development",
    title: "Custom Software Engineering",
    shortTitle: "Software",
    summary: "Purpose-built software systems tailored around real domain workflows",
    description:
      "When off-the-shelf software forces teams into workarounds, we design custom platforms, APIs, and developer tools built directly around your operational requirements.",
    deliverables: [
      "Domain-specific backend engines",
      "High-throughput REST, gRPC & WebSocket APIs",
      "CLI managers & developer sandboxes",
      "Automated testing & simulation tooling",
    ],
    labels: ["Go", "Python", "Node.js", "PostgreSQL", "gRPC"],
    accent: "#242522",
    relatedProjects: ["veddb", "fakepe"],
  },
  {
    id: "05",
    slug: "ai-machine-learning",
    title: "AI & Intelligent Automation",
    shortTitle: "AI & ML",
    summary: "Grounded assistants, RAG pipelines, local embeddings, and conversational voice AI",
    description:
      "We move teams beyond fragile AI demos into production systems—combining evaluation sets, vector retrieval, local client-side classifiers, and conversational voice agents with clear fallbacks.",
    deliverables: [
      "RAG vector indexing & Q&A pipelines",
      "Real-time LLM code & diff analysis",
      "Client-side embedding classification",
      "Conversational voice ordering agents",
    ],
    labels: ["OpenAI API", "LangChain", "Pinecone Vector DB", "Transformers.js", "Voice AI"],
    accent: "#C66B45",
    relatedProjects: ["codedog", "inboxfm", "doxify"],
  },
  {
    id: "06",
    slug: "business-automation",
    title: "Business Automation",
    shortTitle: "Automation",
    summary: "Connected workflows that eliminate repetitive manual coordination",
    description:
      "We automate billing reconciliation, documentation monitoring, conversational order intake, and team Q&A workflows so operators spend time on decisions instead of manual busywork.",
    deliverables: [
      "Automated Stripe invoicing workers",
      "Slack & Discord Q&A integration bots",
      "Git webhook & repository monitors",
      "Conversational customer intake pipelines",
    ],
    labels: ["Slack Bolt SDK", "Stripe Webhooks", "GitHub Actions", "Background Workers"],
    accent: "#172B25",
    relatedProjects: ["biznest", "doxify", "codedog"],
  },
  {
    id: "07",
    slug: "product-development",
    title: "Digital Product Development",
    shortTitle: "Product",
    summary: "End-to-end execution from MVP scope definition to dependable production",
    description:
      "One senior team covers product strategy, architectural trade-offs, design, weekly working demos, and production handover—protecting the core user outcome from day one.",
    deliverables: [
      "MVP scope & release roadmap",
      "Weekly working software demonstrations",
      "Continuous QA & observability setup",
      "Clean handover & documentation",
    ],
    labels: ["MVP Strategy", "Scope Definition", "Weekly Demos", "Production Handover"],
    accent: "#C66B45",
    relatedProjects: ["biznest", "codedog", "fakepe"],
  },
  {
    id: "08",
    slug: "cloud-backend-solutions",
    title: "Cloud & Backend Engineering",
    shortTitle: "Cloud",
    summary: "Observable infrastructure, low-latency cores, and containerized deployments",
    description:
      "We build backend systems with visibility designed in—using Go, Redis, PostgreSQL, Docker, and eBPF profiling so performance spikes and system flows stay transparent in production.",
    deliverables: [
      "In-memory & relational data architecture",
      "Real-time WebSocket telemetry streams",
      "Containerized Docker & Compose setups",
      "Memory & latency profiling instrumentation",
    ],
    labels: ["Docker", "Redis", "FastAPI", "WebSockets", "eBPF Profiling"],
    accent: "#242522",
    relatedProjects: ["veddb", "fakepe"],
  },
  {
    id: "09",
    slug: "digital-transformation",
    title: "Operational Modernization",
    shortTitle: "Modernization",
    summary: "Unifying fragmented operations into coherent, scalable digital platforms",
    description:
      "We help businesses replace disconnected spreadsheets, chats, and manual processes with unified web, mobile, and automated systems built for long-term adaptability.",
    deliverables: [
      "Workflow consolidation & platform audits",
      "Architecture modernization roadmaps",
      "Unified multi-tool operational workspaces",
      "Long-term technical leadership & support",
    ],
    labels: [
      "Platform Consolidation",
      "Architecture Review",
      "System Integration",
      "Technical Direction",
    ],
    accent: "#172B25",
    relatedProjects: ["biznest", "doxify"],
  },
];

export const EXPERTISE_AREAS: string[] = [
  "Web Development",
  "Mobile App Development",
  "UI/UX Design",
  "Software Development",
  "AI & Machine Learning",
  "Business Automation",
  "Custom Digital Solutions",
  "Product Development",
  "Cloud & Backend Solutions",
  "Digital Transformation",
];

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    iconKey: "blocks",
    n: "01",
    title: "MVP to market",
    time: "Typical: 8-12 weeks",
    text: "Turn a validated idea into a launch-ready product with product strategy, UX, engineering and deployment handled by one team.",
    includes: [
      "Product scope and roadmap",
      "UI/UX and design system",
      "Web or mobile build",
      "Production launch",
    ],
  },
  {
    iconKey: "bot",
    n: "02",
    title: "AI systems that work",
    time: "Typical: 4-10 weeks",
    text: "Move beyond demos with grounded assistants, RAG pipelines, agent workflows and human-in-the-loop automation.",
    includes: [
      "Use-case and data audit",
      "Evaluation framework",
      "Secure model integration",
      "Monitoring and handover",
    ],
  },
  {
    iconKey: "chart",
    n: "03",
    title: "Scale an existing product",
    time: "Monthly partnership",
    text: "Improve a product already in market through focused engineering, UX, performance and infrastructure work.",
    includes: [
      "Architecture review",
      "Prioritised delivery sprints",
      "Observability and reliability",
      "Weekly demos",
    ],
  },
  {
    iconKey: "compass",
    n: "04",
    title: "Fractional product & CTO",
    time: "Flexible retainer",
    text: "Senior technical and product leadership for founders building a team, making platform decisions or preparing to scale.",
    includes: [
      "Technical direction",
      "Hiring and vendor support",
      "Roadmap and trade-offs",
      "Direct founder access",
    ],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "codedog",
    name: "CodeDog",
    category: "AI / Developer tools",
    filterGroup: "ai-dev",
    tagline: "AI-assisted security reviews directly in developer pull requests",
    description:
      "CodeDog bridges the gap between complex static analysis and active developer workflows. By running automated scans on incoming Git diffs and explaining vulnerabilities in plain language, it turns security checks from an engineering bottleneck into a collaborative step.",
    challenge:
      "Traditional security scanners output hundreds of false positives, which developers routinely ignore. Generating static reports outside of GitHub or GitLab workflows means vulnerability remediation is delayed until just before shipping, causing major design delays.",
    solution:
      "We designed and built a secure, real-time LLM-powered review pipeline. Instead of bulk reports, CodeDog acts as a junior reviewer on PRs—analyzing the delta of the code, identifying actual vulnerability paths, and providing direct, copy-pasteable diff corrections in comments.",
    shipped: [
      "Real-time secure LLM parsing engine",
      "GitHub Actions & GitLab webhook receivers",
      "PR comment synchronization pipeline",
      "Interactive vulnerabilities status dashboard",
    ],
    tech: ["React", "TypeScript", "Python", "FastAPI", "OpenAI API", "Docker"],
    mark: "CD",
    accent: "#C66B45",
    mockupType: "codedog",
    specs: [
      { label: "Domain", value: "AI / DevSecOps" },
      { label: "Primary Runtime", value: "Python / FastAPI" },
      { label: "Integration", value: "GitHub & GitLab PRs" },
    ],
  },
  {
    id: "veddb",
    name: "VedDB",
    category: "Infrastructure",
    filterGroup: "infra",
    tagline: "High-performance key-value database designed for operational clarity",
    description:
      "VedDB is a lightweight in-memory key-value database written in Go. Built for speed, its core design focuses on visibility, exposing database hit rates, command flows, and memory usage through a real-time terminal interface and reactive web dashboard.",
    challenge:
      "In-memory stores operate as black boxes. When memory spikes occur or key distribution grows lopsided, developers have to parse system logs or run heavy diagnostic tools in production, which risks causing downtime.",
    solution:
      "We engineered an ultra-fast key-value core in Go. We embedded low-overhead metrics tracking directly into the command parser and exposed it via WebSockets. We then built a real-time command dashboard showing distribution stats, active keys, and live profiling logs.",
    shipped: [
      "Low-latency Go key-value core",
      "High-frequency WebSocket instrumentation API",
      "eBPF-driven memory profiling metrics",
      "Real-time diagnostic web interface",
    ],
    tech: ["Go", "React", "TailwindCSS", "WebSockets", "gRPC", "eBPF Profiling"],
    mark: "VD",
    accent: "#172B25",
    mockupType: "veddb",
    specs: [
      { label: "Domain", value: "Infrastructure" },
      { label: "Core Language", value: "Go + eBPF" },
      { label: "Telemetry", value: "WebSocket & CLI" },
    ],
  },
  {
    id: "biznest",
    name: "BizNest",
    category: "Mobile / SMB",
    filterGroup: "mobile",
    tagline: "Unified workspace app consolidating invoicing, chats, and scheduling",
    description:
      "BizNest brings operational coherence to small business owners. Rather than bouncing between three separate tools to send invoices, talk to customers, and schedule staff, BizNest merges all client actions into a single mobile application built on top of a centralized workspace.",
    challenge:
      "SMB owners waste hours manually syncing billing systems, calendar software, and direct chats. This fragmentation leads to delayed client updates, double-bookings, and overdue payments.",
    solution:
      "We designed and developed a cross-platform Flutter application integrated with a robust Node.js server. BizNest uses background Stripe workers to automatically create and reconcile invoices, send scheduling alerts, and sync direct messages in real time.",
    shipped: [
      "Cross-platform Flutter application",
      "Automated Stripe invoice status reconciler",
      "Twilio/Firebase scheduling push scheduler",
      "Offline-first client data caching",
    ],
    tech: ["Flutter", "Dart", "Node.js", "PostgreSQL", "Stripe API", "Firebase"],
    mark: "BN",
    accent: "#C66B45",
    mockupType: "biznest",
    specs: [
      { label: "Domain", value: "Mobile / SMB" },
      { label: "Client App", value: "Flutter & Dart" },
      { label: "Billing Engine", value: "Stripe Workers" },
    ],
  },
  {
    id: "inboxfm",
    name: "InboxFM",
    category: "AI / Productivity",
    filterGroup: "ai-dev",
    tagline: "AI-native email assistant designed for priority-driven workflows",
    description:
      "InboxFM uses local embedding models running directly in the browser to organize and summarize inbound emails. It prioritizes correspondence requiring actions and summarizes complex threads, saving professionals hours of inbox sorting every day.",
    challenge:
      "Modern email clients are cluttered with notifications, marketing materials, and long threads. Finding emails that actually need a reply is tedious and leads to delayed business decisions.",
    solution:
      "We created a local first email client. Integrating lightweight client-side transformers, InboxFM scans inbox deltas, highlights emails containing active questions or requests, and compiles thread updates in key bullet points.",
    shipped: [
      "Transformers.js local embeddings model integration",
      "Thread summary pipeline",
      "IMAP/SMTP socket synchronization service",
      "Vim-inspired keyboard navigation layouts",
    ],
    tech: ["React / Vite", "TypeScript", "Transformers.js", "Redis", "Node.js IMAP", "PostgreSQL"],
    mark: "IF",
    accent: "#172B25",
    mockupType: "inboxfm",
    specs: [
      { label: "Domain", value: "AI / Productivity" },
      { label: "Inference", value: "Transformers.js Local" },
      { label: "Sync Protocol", value: "IMAP / SMTP Sockets" },
    ],
  },
  {
    id: "doxify",
    name: "Doxify",
    category: "AI / Documentation",
    filterGroup: "ai-dev",
    tagline: "Outdated-page scanner and automated team QA assistant",
    description:
      "Doxify monitors your engineering wikis and Slack threads. By indexing code changes and detecting when document files fall out of sync with production code, it prevents document decay and automatically answers developer questions.",
    challenge:
      "Documentation starts clean but decays as code changes. Developers stop trusting search results and resort to asking colleagues in chat, repeating questions and distracting team members.",
    solution:
      "We engineered a wiki parser that monitors Git repository updates, runs difference scoring to identify stale documents, and handles vector search queries from a Discord/Slack bot to resolve questions automatically.",
    shipped: [
      "Wiki monitor webhooks & change parser",
      "LangChain RAG vector lookup module",
      "Slack Bolt SDK conversational chatbot",
      "Stale document reporting dashboard",
    ],
    tech: ["Next.js", "Python", "LangChain", "Pinecone Vector DB", "Slack Bolt SDK", "PostgreSQL"],
    mark: "DX",
    accent: "#C66B45",
    mockupType: "doxify",
    specs: [
      { label: "Domain", value: "AI / Documentation" },
      { label: "Retrieval", value: "LangChain + Pinecone" },
      { label: "Chat Surface", value: "Slack & Discord Bot" },
    ],
  },
  {
    id: "fakepe",
    name: "FakePE",
    category: "Fintech / Developer tools",
    filterGroup: "fintech",
    tagline: "API sandbox enabling developers to test edge-case payment flows",
    description:
      "FakePE simulates credit card processing behaviors and network events. It allows engineering teams to trigger bank declines, webhooks, and rate-limits programmatically to build bulletproof transaction loops.",
    challenge:
      "Production sandboxes are slow, rigid, and make testing error states hard. Simulating a transient network timeout or a specific card decline requires editing backend mock rules repeatedly.",
    solution:
      "We built a mocking gateway where developers specify desired HTTP error states via headers. We accompanied this with a visual console showing live logs, request bodies, and outgoing webhooks.",
    shipped: [
      "Custom error header-driven simulation API",
      "WebSocket-based webhook dispatcher & retry logs",
      "Interactive response console dashboard",
      "API request trace explorer",
    ],
    tech: ["React", "TypeScript", "Go", "PostgreSQL", "Redis Webhooks", "Docker Compose"],
    mark: "FP",
    accent: "#172B25",
    mockupType: "fakepe",
    specs: [
      { label: "Domain", value: "Fintech / Dev Tools" },
      { label: "Gateway Core", value: "Go + Redis Webhooks" },
      { label: "Testing Mode", value: "Header-Driven Errors" },
    ],
  },
];

export const OPERATING_PRINCIPLES: OperatingPrinciple[] = [
  {
    iconKey: "compass",
    n: "01",
    title: "Thoughtful Engineering",
    description:
      "Every architectural call balances immediate delivery speed against long-term operational clarity and maintainability.",
  },
  {
    iconKey: "blocks",
    n: "02",
    title: "Product-Oriented Thinking",
    description:
      "We interrogate the underlying user workflow and business outcome before selecting a framework or writing code.",
  },
  {
    iconKey: "layers",
    n: "03",
    title: "High-Quality Execution",
    description:
      "Typed contracts, predictable component systems, and clean visual craft from initial wireframe to shipped build.",
  },
  {
    iconKey: "chart",
    n: "04",
    title: "Scalable Architecture",
    description:
      "Systems designed cleanly around growth, data integrity, and observability so complexity stays manageable.",
  },
  {
    iconKey: "signal",
    n: "05",
    title: "Transparent Communication",
    description:
      "Direct access to the builders, concise written decisions, shared boards, and working demos every single week.",
  },
  {
    iconKey: "check",
    n: "06",
    title: "Long-Term Technical Support",
    description:
      "Structured repository handover, clear runbooks, and ongoing iteration grounded in real usage after launch.",
  },
];

export const WORKING_STANDARDS: WorkingStandard[] = [
  {
    iconKey: "layers",
    title: "Your IP, your repository",
    description:
      "Source code, design files and deployment access are yours under the agreed engagement terms.",
  },
  {
    iconKey: "lock",
    title: "Security by agreement",
    description:
      "NDA support, least-privilege access and project-specific data controls are established before sensitive work.",
  },
  {
    iconKey: "check",
    title: "Built for handover",
    description:
      "Documentation, predictable architecture and knowledge transfer keep you independent after launch.",
  },
  {
    iconKey: "signal",
    title: "Visible every week",
    description:
      "A working demo, shared delivery board and direct access to the people doing the work.",
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    id: "01",
    phase: "Discover",
    label: "Align",
    title: "Goals, users, constraints and the smallest useful release",
    detail:
      "We define the target user, the outcome that matters and the smallest version worth building before design or engineering begins.",
    outputs: [
      "Problem & constraint brief",
      "Target user journeys",
      "Smallest viable release scope",
    ],
  },
  {
    id: "02",
    phase: "Strategize",
    label: "Architect",
    title: "System topology, milestones and a transparent delivery plan",
    detail:
      "We map the data models, make the critical technical trade-offs early and convert ambiguity into a roadmap the whole team can trust.",
    outputs: [
      "System & data architecture",
      "Technical risk & stack review",
      "Milestone & cost proposal",
    ],
  },
  {
    id: "03",
    phase: "Design",
    label: "Craft",
    title: "Information hierarchy, interface systems and tested user flows",
    detail:
      "We translate complex requirements into clean, intuitive UI structures and reusable component tokens built for effortless engineering.",
    outputs: [
      "Information architecture",
      "Interactive UI/UX prototypes",
      "Component & token library",
    ],
  },
  {
    id: "04",
    phase: "Engineer",
    label: "Build",
    title: "Weekly working software, tight feedback and continuous QA",
    detail:
      "You inspect working software every week. Engineering decisions stay transparent and reliability checks run continuously.",
    outputs: ["Weekly live builds", "Shared delivery board", "Continuous code & QA reviews"],
  },
  {
    id: "05",
    phase: "Launch & Evolve",
    label: "Scale",
    title: "Production release, telemetry, handover and focused iteration",
    detail:
      "Deployment, monitoring and repository handover move as one plan—followed by measured improvements informed by real usage.",
    outputs: [
      "Production environment",
      "Observability & telemetry",
      "Runbook handover & iteration",
    ],
  },
];

export const TECH_ECOSYSTEM: TechGroup[] = [
  {
    id: "frontend",
    layer: "Frontend & Mobile",
    description: "Responsive web interfaces, design systems, and cross-platform native-feel apps.",
    items: [
      { name: "React", usedIn: ["CodeDog", "VedDB", "InboxFM", "FakePE"] },
      { name: "Next.js", usedIn: ["Doxify"] },
      { name: "TypeScript", usedIn: ["CodeDog", "InboxFM", "FakePE"] },
      { name: "Flutter & Dart", usedIn: ["BizNest"] },
      { name: "TailwindCSS", usedIn: ["VedDB"] },
      { name: "Vite", usedIn: ["InboxFM"] },
    ],
  },
  {
    id: "ai",
    layer: "AI, RAG & Intelligence",
    description: "Grounded retrieval, code scanning pipelines, and browser-local embeddings.",
    items: [
      { name: "OpenAI API", usedIn: ["CodeDog"] },
      { name: "LangChain", usedIn: ["Doxify"] },
      { name: "Transformers.js", usedIn: ["InboxFM"] },
      { name: "Pinecone Vector DB", usedIn: ["Doxify"] },
      { name: "Voice AI Agents", usedIn: ["Restaurant Voice Ordering Agent"] },
    ],
  },
  {
    id: "backend",
    layer: "Backend & Systems",
    description: "Low-latency APIs, real-time sockets, and high-throughput service cores.",
    items: [
      { name: "Go", usedIn: ["VedDB", "FakePE"] },
      { name: "Python & FastAPI", usedIn: ["CodeDog", "Doxify"] },
      { name: "Node.js", usedIn: ["BizNest", "InboxFM"] },
      { name: "WebSockets", usedIn: ["VedDB", "FakePE"] },
      { name: "gRPC", usedIn: ["VedDB"] },
    ],
  },
  {
    id: "data-infra",
    layer: "Data, Infra & Integrations",
    description: "Persistent stores, observability instrumentation, containers, and platform APIs.",
    items: [
      { name: "PostgreSQL", usedIn: ["BizNest", "InboxFM", "Doxify", "FakePE"] },
      { name: "Redis", usedIn: ["InboxFM", "FakePE"] },
      { name: "Docker & Compose", usedIn: ["CodeDog", "FakePE"] },
      { name: "eBPF Profiling", usedIn: ["VedDB"] },
      { name: "Stripe API", usedIn: ["BizNest"] },
      { name: "Firebase", usedIn: ["BizNest"] },
      { name: "Slack Bolt SDK", usedIn: ["Doxify"] },
    ],
  },
];

export const CLIENT_TRACK_RECORD: {
  summary: string;
  stats: Array<{ value: string; label: string; sub: string }>;
  projects: ClientTrackProject[];
} = {
  summary:
    "Since our beginning, The Velnix has worked with 3 clients across Australia and India, delivering 3 projects in total. This includes 2 completed projects and 1 ongoing project, demonstrating our experience across different types of digital solutions and creative services.",
  stats: [
    { value: "3", label: "Clients Served", sub: "3 Clients" },
    { value: "3", label: "Total Projects", sub: "3 Projects" },
    { value: "2", label: "Completed Projects", sub: "2 Completed" },
    { value: "1", label: "Ongoing Project", sub: "1 Ongoing" },
  ],
  projects: [
    {
      id: "01",
      name: "Restaurant Voice Ordering Agent",
      location: "Australia",
      status: "Completed",
      description:
        "A voice-based solution designed to help restaurants handle customer orders through a conversational voice agent, reducing manual effort and improving the ordering experience.",
      tag: "Voice AI & Automation",
    },
    {
      id: "02",
      name: "Instagram Post Design",
      location: "India",
      status: "Completed",
      description:
        "Creative social media post design work focused on creating visually engaging content for Instagram and maintaining a consistent brand presence.",
      tag: "UI/UX & Brand Design",
    },
    {
      id: "03",
      name: "E-commerce Mobile Application",
      location: "India",
      status: "Ongoing",
      description:
        "An ongoing mobile application project focused on creating an e-commerce experience for customers, including product discovery, shopping, and other essential commerce functionality.",
      tag: "Mobile App Development",
    },
  ],
};

export const FOUNDERS: Founder[] = [
  { name: "Jignesh Prajapati", role: "Founder", mark: "J" },
  { name: "Karan Mistry", role: "Co-Founder", mark: "K" },
  { name: "Mihir Rabari", role: "Co-Founder", mark: "M" },
  { name: "Jaivik Prajapati", role: "Co-Founder", mark: "JV" },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "ai-features-that-survive-production",
    tag: "AI Engineering",
    date: "June 18, 2026",
    read: "7 min",
    readFull: "7 min read",
    title: "What separates an AI demo from a production feature",
    excerpt:
      "A practical checklist for evaluation, grounding, fallbacks, cost controls and the work that makes AI dependable.",
    dek: "A demo proves a model can produce a compelling answer once. A product has to produce a useful, safe answer repeatedly, for real users, under real constraints.",
    number: "01",
    sections: [
      [
        "Start with the failure modes",
        [
          "Before choosing a model or building an interface, write down how the feature can fail. It may hallucinate a policy, miss a document, expose data across accounts, become too slow, or cost more than the value it creates.",
          "These are product requirements, not cleanup tasks. Each important failure mode needs a way to detect it, a fallback behaviour and an owner.",
        ],
      ],
      [
        "Build an evaluation set early",
        [
          "Collect representative questions, difficult edge cases and examples of unacceptable output. Run them repeatedly as prompts, retrieval logic and models change.",
          "A small evaluation set grounded in real usage is more valuable than a large dashboard of generic benchmark numbers.",
        ],
      ],
      [
        "Make uncertainty visible",
        [
          "Production AI should not pretend to know. Cite sources where useful, show when evidence is weak and create a clean path to human review for high-impact decisions.",
        ],
      ],
      [
        "Operate it like software",
        [
          "Track latency, cost, retrieval quality, user corrections and failure categories. Version prompts and model settings. Plan what happens when a provider is unavailable.",
          "The model is only one component. The dependable product is the entire system around it.",
        ],
      ],
    ],
  },
  {
    slug: "scope-an-mvp-without-building-a-toy",
    tag: "Product Strategy",
    date: "June 9, 2026",
    read: "6 min",
    readFull: "6 min read",
    title: "How to scope an MVP without building a toy",
    excerpt:
      "Cutting scope should reduce surface area, not erase the one outcome that makes a product valuable.",
    dek: "A smaller first release should still complete one valuable job from beginning to end.",
    number: "02",
    sections: [
      [
        "Protect the core outcome",
        [
          "Start with the moment a user receives value, then work backwards. Preserve that path and remove peripheral roles, settings, integrations and edge cases.",
        ],
      ],
      [
        "Reduce breadth, not integrity",
        [
          "A narrow workflow that is reliable earns more trust than a broad product full of unfinished paths. Quality, security and basic observability are not optional scope.",
        ],
      ],
      [
        "Define what you need to learn",
        [
          "Every release should answer a specific product question. Decide what evidence would change the roadmap before development begins.",
        ],
      ],
    ],
  },
  {
    slug: "weekly-demos-change-software-delivery",
    tag: "Delivery",
    date: "May 27, 2026",
    read: "5 min",
    readFull: "5 min read",
    title: "Why weekly demos change the quality of software delivery",
    excerpt:
      "Working software creates sharper conversations than status reports and catches misunderstandings early.",
    dek: "Working software turns abstract progress into a shared, testable reality.",
    number: "03",
    sections: [
      [
        "Demos compress feedback",
        [
          "Stakeholders react differently to a real flow than to a status update. Ambiguity becomes visible while changes are still inexpensive.",
        ],
      ],
      [
        "They improve engineering decisions",
        [
          "A weekly finish line encourages smaller slices, integrated work and fewer long-lived branches. The team learns to ship, not merely stay busy.",
        ],
      ],
      [
        "Keep the ritual honest",
        [
          "Show the current build, including rough edges. Capture decisions and connect the next slice of work to what everyone just learned.",
        ],
      ],
    ],
  },
  {
    slug: "fractional-cto-right-time",
    tag: "Leadership",
    date: "May 14, 2026",
    read: "5 min",
    readFull: "5 min read",
    title: "When a fractional CTO is the right hire",
    excerpt:
      "The signals that you need technical leadership now, but are not ready for a full-time executive.",
    dek: "Technical leadership becomes necessary before a full-time executive is always practical.",
    number: "04",
    sections: [
      [
        "Look for decision debt",
        [
          "Repeated platform reversals, unclear ownership, stalled hiring and vendor confusion are signs that senior technical decisions lack a consistent owner.",
        ],
      ],
      [
        "Buy outcomes, not a title",
        [
          "Define the decisions, systems and team capabilities that should be stronger after the engagement. A fractional leader should reduce dependency over time.",
        ],
      ],
      [
        "Know when to hire full time",
        [
          "When technical leadership is a daily people-management role and the organisation can support an executive mandate, begin the transition to a permanent CTO.",
        ],
      ],
    ],
  },
  {
    slug: "mobile-or-responsive-web",
    tag: "Product Decisions",
    date: "April 30, 2026",
    read: "8 min",
    readFull: "8 min read",
    title: "Mobile app or responsive web: deciding with evidence",
    excerpt:
      "A framework based on user context, hardware access, retention, distribution and operating cost.",
    dek: "The right platform follows user context and product behaviour, not fashion.",
    number: "05",
    sections: [
      [
        "Choose mobile for native advantage",
        [
          "Frequent use, offline behaviour, push notifications, camera or sensor access and app-store distribution can justify a native-feel mobile product.",
        ],
      ],
      [
        "Choose web for reach",
        [
          "A responsive web product reduces installation friction, makes sharing easier and lets one team iterate quickly across devices.",
        ],
      ],
      [
        "Count operational cost",
        [
          "Two stores, release review, device testing and platform-specific behaviour create ongoing cost. Include that cost in the product decision, not only the initial build estimate.",
        ],
      ],
    ],
  },
  {
    slug: "technical-debt-is-a-product-decision",
    tag: "Engineering",
    date: "April 16, 2026",
    read: "6 min",
    readFull: "6 min read",
    title: "Technical debt is a product decision",
    excerpt:
      "Not all debt is dangerous. Know what you borrowed, why, and what will make repayment necessary.",
    dek: "Debt is a trade-off made under uncertainty. The dangerous part is forgetting the terms.",
    number: "06",
    sections: [
      [
        "Name the shortcut",
        [
          "Record what was simplified, why it was reasonable and which future condition would make it a constraint.",
        ],
      ],
      [
        "Connect debt to outcomes",
        [
          "Prioritise debt that slows delivery, harms reliability, raises security exposure or blocks an important product move. Aesthetic discomfort alone is not a business case.",
        ],
      ],
      [
        "Repay continuously",
        [
          "Reserve capacity for targeted improvements and fold cleanup into nearby feature work. Large rewrites should be the exception, backed by evidence.",
        ],
      ],
    ],
  },
];

export const FAQS: Array<[string, string]> = [
  [
    "What does a project usually cost?",
    "We scope around outcomes, not a generic hourly bucket. After a short discovery call, you receive a written range, milestones and assumptions before committing. Smaller focused engagements can start with a paid discovery sprint.",
  ],
  [
    "Who owns the code and designs?",
    "You do. Project IP, source code, design files and deployment access are handed over under the terms agreed for the engagement.",
  ],
  [
    "Can you work with our existing team?",
    "Yes. We can own a workstream, embed alongside your engineers, or provide senior product and technical direction without replacing the team you already trust.",
  ],
  [
    "How will we know what is happening?",
    "You get direct access to the people doing the work, a shared delivery board, concise written updates and a working demo every week.",
  ],
  [
    "What happens after launch?",
    "We plan handover from day one. Choose a defined support window, an ongoing improvement retainer, or a clean transition to your internal team.",
  ],
  [
    "Do you sign NDAs and handle sensitive data?",
    "Yes. We can sign a mutual NDA before detailed discovery and agree practical access, security and data-handling controls for the project.",
  ],
];
