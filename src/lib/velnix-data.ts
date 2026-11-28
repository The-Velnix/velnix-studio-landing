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

export interface CaseStudyFeature {
  feature: string;
  whatItDoes: string;
  howItHelps: string;
}

export interface CaseStudyHighlight {
  title: string;
  description: string;
}

export interface CaseStudyTechArea {
  area: string;
  technologies: string[];
}

export interface CaseStudy {
  id: string;
  name: string;
  subtitle: string;
  status: "Completed" | "Ongoing";
  category: string;
  industry: string;
  projectType: string;
  services: string;
  builtBy: string;
  filterGroup: "ai-web" | "design" | "web-mobile";
  cardDescription: string;
  cardTags: string[];
  ctaLabel: string;
  seoTitle: string;
  seoDescription: string;
  overview: string[];
  challenge?: string[];
  solutionFeatures?: CaseStudyFeature[];
  standoutPoints?: CaseStudyHighlight[];
  deliverablesHeading: string;
  delivered: string[];
  outcomeHeading: string;
  outcome: string;
  tech: string[];
  techAreas?: CaseStudyTechArea[];
  mark: string;
  accent: string;
  mockupType: "restaurant-ai" | "temple-creatives" | "business-discovery";
  specs: Array<{ label: string; value: string }>;
  closingCta?: {
    title: string;
    description: string;
    buttonLabel: string;
  };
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
  slug: string;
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
    relatedProjects: ["ai-restaurant-ordering-platform", "business-discovery-networking-platform"],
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
    relatedProjects: ["business-discovery-networking-platform"],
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
    relatedProjects: [
      "ai-restaurant-ordering-platform",
      "instagram-post-invitation-design",
      "business-discovery-networking-platform",
    ],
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
    relatedProjects: ["ai-restaurant-ordering-platform", "business-discovery-networking-platform"],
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
    relatedProjects: ["ai-restaurant-ordering-platform"],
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
    relatedProjects: ["ai-restaurant-ordering-platform"],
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
    relatedProjects: ["ai-restaurant-ordering-platform", "business-discovery-networking-platform"],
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
    relatedProjects: ["ai-restaurant-ordering-platform", "business-discovery-networking-platform"],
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
    relatedProjects: ["ai-restaurant-ordering-platform", "business-discovery-networking-platform"],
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
    id: "ai-restaurant-ordering-platform",
    name: "AI Restaurant Ordering & Operations Platform",
    subtitle: "From phone call to kitchen workflow, connected in one platform.",
    status: "Completed",
    category: "Custom Web Application & AI Integration",
    industry: "Restaurants & Hospitality",
    projectType: "Custom Web Application & AI Integration",
    services: "Full Stack Development, AI Voice Integration, API Development, Workflow Automation",
    builtBy: "The Velnix",
    filterGroup: "ai-web",
    cardDescription:
      "A custom restaurant platform connecting AI phone ordering with live order management, kitchen workflows, menu controls, customer records, and sales reporting.",
    cardTags: ["AI Voice", "Restaurant Technology", "Web Application", "Automation"],
    ctaLabel: "View Project",
    seoTitle: "AI Restaurant Ordering Platform | The Velnix",
    seoDescription:
      "Explore The Velnix’s restaurant platform connecting AI phone ordering, live order management, kitchen workflows, customer records, and sales reporting.",
    overview: [
      "The Velnix developed a restaurant ordering and operations platform that connects an AI voice assistant with a central staff dashboard.",
      "Customers can place orders over the phone while the assistant checks menu options, collects item choices, builds a cart, and submits the order to the restaurant’s backend. Staff can then manage incoming orders, coordinate kitchen preparation, update availability, and review customer and sales information.",
      "By bringing these workflows together, the platform helps restaurant teams spend less time transferring information between phone conversations and operational tools.",
    ],
    challenge: [
      "During busy service periods, restaurant teams need to answer calls while preparing food and serving customers. Taking orders manually can interrupt kitchen work and create opportunities for missed details or inconsistent handoffs.",
      "The project addressed the need for a connected workflow that captures phone orders and gives staff a clear view of what needs to happen next.",
    ],
    solutionFeatures: [
      {
        feature: "AI phone ordering",
        whatItDoes:
          "Integrates an ElevenLabs voice agent with menu search, cart management, and order submission",
        howItHelps: "Reduces the manual work involved in taking routine phone orders",
      },
      {
        feature: "Menu choices and customisations",
        whatItDoes: "Supports modifiers, quantities, item availability, and kitchen notes",
        howItHelps: "Helps capture more complete order details",
      },
      {
        feature: "Live order management",
        whatItDoes: "Gives staff a central view of orders and status changes",
        howItHelps: "Makes incoming work easier to follow",
      },
      {
        feature: "Kitchen workflow",
        whatItDoes: "Supports preparation, ready, and completion actions",
        howItHelps: "Helps staff coordinate the order handoff",
      },
      {
        feature: "Menu management",
        whatItDoes: "Manages categories, items, prices, and modifiers",
        howItHelps: "Keeps ordering information under restaurant control",
      },
      {
        feature: "Customer records",
        whatItDoes: "Stores customer profiles and order history",
        howItHelps: "Gives staff context for returning customers",
      },
      {
        feature: "Loyalty functionality",
        whatItDoes: "Supports loyalty accounts, transaction history, and point redemption",
        howItHelps: "Provides tools for a repeat customer programme",
      },
      {
        feature: "Sales reporting",
        whatItDoes: "Provides sales summaries, revenue trends, and downloadable daily reports",
        howItHelps: "Helps owners review trading performance",
      },
      {
        feature: "Order tracking",
        whatItDoes: "Provides customer order status lookup",
        howItHelps: "Gives customers visibility into progress",
      },
      {
        feature: "Restaurant settings",
        whatItDoes: "Centralises operational configuration",
        howItHelps: "Makes routine adjustments easier to manage",
      },
    ],
    standoutPoints: [
      {
        title: "Connected voice and staff workflows",
        description:
          "The AI assistant and staff dashboard use the same backend, keeping orders and menu information connected.",
      },
      {
        title: "Built around restaurant operations",
        description:
          "Menu customisations, kitchen notes, preparation stages, and customer history support the details involved in everyday takeaway service.",
      },
      {
        title: "Operational visibility",
        description:
          "Order management and sales reporting give staff and owners a clearer view of daily activity.",
      },
    ],
    deliverablesHeading: "Services delivered",
    delivered: [
      "Full Stack Development",
      "AI Voice Integration",
      "API Development",
      "Workflow Automation",
    ],
    outcomeHeading: "Outcome",
    outcome:
      "The project brings AI assisted phone ordering and restaurant operations into one connected platform. It gives staff a central place to manage orders, menus, customers, and reporting, with fewer manual handoffs between taking an order and preparing it.",
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "NestJS",
      "PostgreSQL",
      "Prisma",
      "ElevenLabs",
      "MCP",
      "Socket.IO",
      "Redis",
      "BullMQ",
      "Turborepo",
      "Docker",
    ],
    techAreas: [
      { area: "Frontend", technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
      { area: "Backend", technologies: ["NestJS", "TypeScript"] },
      { area: "Database", technologies: ["PostgreSQL", "Prisma"] },
      { area: "AI voice", technologies: ["ElevenLabs Conversational AI"] },
      { area: "AI tool integration", technologies: ["Model Context Protocol (MCP)"] },
      { area: "Live updates", technologies: ["Socket.IO"] },
      { area: "Background processing", technologies: ["Redis", "BullMQ"] },
      { area: "Build and containers", technologies: ["Turborepo", "pnpm", "Docker"] },
    ],
    mark: "01",
    accent: "#C66B45",
    mockupType: "restaurant-ai",
    specs: [
      { label: "Industry", value: "Restaurants & Hospitality" },
      { label: "Project type", value: "Custom Web Application & AI Integration" },
      { label: "Built by", value: "The Velnix" },
    ],
    closingCta: {
      title: "Build software around the way your business works.",
      description:
        "From AI integrations to custom operations dashboards, The Velnix helps turn everyday workflows into connected digital tools.",
      buttonLabel: "Discuss Your Project",
    },
  },
  {
    id: "instagram-post-invitation-design",
    name: "Instagram Post & Invitation Design",
    subtitle:
      "Instagram posts and digital invitations designed to share temple celebrations and invite devotees to visit on special religious occasions.",
    status: "Completed",
    category: "Social Media Design · Event Creatives",
    industry: "Community & Cultural",
    projectType: "Social Media Design & Event Creatives",
    services: "Social Media Design, Event Creatives, Digital Invitations",
    builtBy: "The Velnix",
    filterGroup: "design",
    cardDescription:
      "Instagram posts and digital invitations designed to share temple celebrations and invite devotees to visit on special religious occasions.",
    cardTags: ["Social Media Design", "Event Creatives", "Instagram Posts", "Digital Invitations"],
    ctaLabel: "View Designs",
    seoTitle: "Instagram Post & Invitation Design | The Velnix",
    seoDescription:
      "Instagram posts and digital invitations designed by The Velnix to share temple celebrations and invite devotees to visit on special religious occasions.",
    overview: [
      "The Velnix created Instagram content, including invitation posts for special days and temple celebrations. The designs presented event information in a clear, visually appealing style that respected the temple’s spiritual identity.",
    ],
    deliverablesHeading: "What we delivered",
    delivered: [
      "Instagram post designs for the temple account.",
      "Digital invitation creatives for special religious occasions.",
      "Clear presentation of visit dates, timings, and venue details, where provided.",
    ],
    outcomeHeading: "How it helps",
    outcome:
      "These creatives help the temple communicate upcoming occasions, keep devotees informed, and provide invitations that can be shared with family and the wider community.",
    tech: ["Instagram Creatives", "Digital Invitations", "Event Typography", "Visual Identity"],
    mark: "02",
    accent: "#172B25",
    mockupType: "temple-creatives",
    specs: [
      { label: "Category", value: "Social Media Design · Event Creatives" },
      { label: "Format", value: "Instagram Posts & Digital Invitations" },
      { label: "Built by", value: "The Velnix" },
    ],
    closingCta: {
      title: "Build software around the way your business works.",
      description:
        "From thoughtful brand creatives to full-stack digital products, The Velnix helps turn everyday communication and workflows into clear digital experiences.",
      buttonLabel: "Discuss Your Project",
    },
  },
  {
    id: "business-discovery-networking-platform",
    name: "Business Discovery & Networking Platform",
    subtitle:
      "An in-progress platform designed to help Indian businesses showcase products and services, connect with potential buyers, and build business relationships.",
    status: "Ongoing",
    category: "Web and mobile app development",
    industry: "B2B and local business",
    projectType: "Web & Mobile Application",
    services:
      "Product planning, web application development, mobile application development, backend/API development, and platform integration.",
    builtBy: "The Velnix",
    filterGroup: "web-mobile",
    cardDescription:
      "An ongoing web and mobile platform helping Indian businesses showcase their offerings and connect with potential buyers.",
    cardTags: ["Ongoing", "Web & Mobile", "B2B & Local Business", "Next.js & Expo"],
    ctaLabel: "View Project",
    seoTitle: "Business Discovery & Networking Platform | The Velnix",
    seoDescription:
      "An ongoing web and mobile platform developed by The Velnix helping Indian businesses showcase their offerings and connect with potential buyers.",
    overview: [
      "The Velnix is developing a web and mobile platform where businesses can create profiles, publish product and service listings, and share updates. Buyers can discover businesses, browse listings, follow pages, and contact sellers through enquiries or direct messages.",
      "The project is being developed in stages, with core platform features in progress and additional capabilities planned.",
    ],
    challenge: [
      "Smaller businesses can find it difficult to present their offerings online and reach relevant buyers. This platform brings business profiles, product discovery, updates, and buyer–seller communication together in one place.",
    ],
    deliverablesHeading: "What the platform does",
    delivered: [
      "Gives businesses a page to present their company, products, and services.",
      "Helps buyers find businesses and offerings through browsing and search.",
      "Lets users follow businesses and interact with their updates.",
      "Provides enquiries and direct messaging for buyer–seller conversations.",
      "Supports web and mobile experiences through a shared backend.",
    ],
    outcomeHeading: "How it helps",
    outcome:
      "The platform is designed to help businesses build an online presence and make it easier for buyers to find relevant suppliers or services. Bringing discovery and communication together can simplify the process of finding a business and getting in touch.",
    tech: ["Next.js", "React Native (Expo)", "Fastify", "TypeScript", "PostgreSQL", "Prisma"],
    techAreas: [
      { area: "Web application", technologies: ["Next.js", "TypeScript"] },
      { area: "Mobile application", technologies: ["React Native with Expo", "TypeScript"] },
      { area: "Backend & API", technologies: ["Fastify", "TypeScript"] },
      { area: "Database", technologies: ["PostgreSQL", "Prisma"] },
    ],
    mark: "03",
    accent: "#C66B45",
    mockupType: "business-discovery",
    specs: [
      { label: "Status", value: "Ongoing" },
      { label: "Industry", value: "B2B and local business" },
      { label: "Category", value: "Web and mobile app development" },
    ],
    closingCta: {
      title: "Build software around the way your business works.",
      description:
        "From AI integrations to custom web and mobile platforms, The Velnix helps turn everyday workflows into connected digital tools.",
      buttonLabel: "Discuss Your Project",
    },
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
    description: "Responsive web interfaces, design systems, and cross-platform mobile apps.",
    items: [
      {
        name: "Next.js",
        usedIn: [
          "AI Restaurant Ordering & Operations Platform",
          "Business Discovery & Networking Platform",
        ],
      },
      { name: "React", usedIn: ["AI Restaurant Ordering & Operations Platform"] },
      { name: "React Native (Expo)", usedIn: ["Business Discovery & Networking Platform"] },
      {
        name: "TypeScript",
        usedIn: [
          "AI Restaurant Ordering & Operations Platform",
          "Business Discovery & Networking Platform",
        ],
      },
      { name: "Tailwind CSS", usedIn: ["AI Restaurant Ordering & Operations Platform"] },
    ],
  },
  {
    id: "ai",
    layer: "AI Voice & Tooling",
    description: "Conversational voice ordering and structured backend tool integration.",
    items: [
      {
        name: "ElevenLabs Conversational AI",
        usedIn: ["AI Restaurant Ordering & Operations Platform"],
      },
      {
        name: "Model Context Protocol (MCP)",
        usedIn: ["AI Restaurant Ordering & Operations Platform"],
      },
    ],
  },
  {
    id: "backend",
    layer: "Backend & Live Systems",
    description: "Modular APIs, real-time order synchronization, and shared web/mobile backends.",
    items: [
      { name: "NestJS", usedIn: ["AI Restaurant Ordering & Operations Platform"] },
      { name: "Fastify", usedIn: ["Business Discovery & Networking Platform"] },
      { name: "Socket.IO", usedIn: ["AI Restaurant Ordering & Operations Platform"] },
    ],
  },
  {
    id: "data-infra",
    layer: "Data, Queues & Containers",
    description: "Relational persistence, background queues, monorepo builds, and containers.",
    items: [
      {
        name: "PostgreSQL",
        usedIn: [
          "AI Restaurant Ordering & Operations Platform",
          "Business Discovery & Networking Platform",
        ],
      },
      {
        name: "Prisma",
        usedIn: [
          "AI Restaurant Ordering & Operations Platform",
          "Business Discovery & Networking Platform",
        ],
      },
      { name: "Redis & BullMQ", usedIn: ["AI Restaurant Ordering & Operations Platform"] },
      {
        name: "Turborepo, pnpm & Docker",
        usedIn: ["AI Restaurant Ordering & Operations Platform"],
      },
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
      slug: "ai-restaurant-ordering-platform",
      name: "AI Restaurant Ordering & Operations Platform",
      location: "Australia",
      status: "Completed",
      description:
        "A custom restaurant platform connecting AI phone ordering with live order management, kitchen workflows, menu controls, customer records, and sales reporting.",
      tag: "AI Voice · Web Application",
    },
    {
      id: "02",
      slug: "instagram-post-invitation-design",
      name: "Instagram Post & Invitation Design",
      location: "India",
      status: "Completed",
      description:
        "Instagram posts and digital invitations designed to share temple celebrations and invite devotees to visit on special religious occasions.",
      tag: "Social Media Design",
    },
    {
      id: "03",
      slug: "business-discovery-networking-platform",
      name: "Business Discovery & Networking Platform",
      location: "India",
      status: "Ongoing",
      description:
        "An ongoing web and mobile platform helping Indian businesses showcase their offerings and connect with potential buyers.",
      tag: "Web & Mobile App",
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
