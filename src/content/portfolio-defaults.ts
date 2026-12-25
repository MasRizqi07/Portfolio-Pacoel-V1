import type {
  EngineeringNote,
  PortfolioContent,
  PortfolioExperience,
  PortfolioProject,
  PortfolioSkillGroup,
  SiteSettings,
} from "@/features/portfolio-content/content-types";

export const defaultSiteSettings: SiteSettings = {
  displayName: "Achmad Rizqi Mubarok",
  role: "Software Engineer",
  location: "Surabaya, Indonesia",
  availabilityStatus: "Open for software engineering roles and selective freelance builds",
  heroEyebrow: "Surabaya, Indonesia | Full-Stack Web Engineering",
  heroHeadline: "Software built for real operations, from architecture to interface.",
  heroDescription:
    "I am Achmad Rizqi Mubarok (Pacoel), a software engineer and Informatics Engineering student at ITATS Surabaya. I design and build full-stack web applications for Indonesian SMEs, SaaS products, and campus organizations.",
  heroPrimaryCta: "Read case studies",
  heroSecondaryCta: "Start a project inquiry",
  aboutHeading: "Engineering clarity before visual ornament.",
  aboutIntro:
    "I study Informatics Engineering at Institut Teknologi Adhi Tama Surabaya (ITATS) while shipping production-minded web applications under Pacoel.dev.",
  aboutDetail:
    "My work spans TypeScript frontends, typed Node.js and NestJS backends, relational PostgreSQL data modeling, and headless CMS pipelines. Outside solo product builds, I serve as Chair of HMIF ITATS Kabinet Asakusa (2026/2027) and help run hands-on web development sessions for fellow engineering students.",
  highlights: [
    {
      label: "Server-authoritative boundaries",
      description: "Validate inputs at the trust boundary, enforce access rules on the server, and keep state changes atomic.",
    },
    {
      label: "Accessible interfaces by default",
      description: "Verify contrast ratios, keyboard tab order, screen-reader landmarks, and narrow mobile reflow before shipping.",
    },
    {
      label: "Evidence over claims",
      description: "Document real system boundaries, automated checks, and operational status instead of hiding gaps behind marketing copy.",
    },
  ],
  skillsHeading: "Core stack and day-to-day capabilities.",
  skillsDescription:
    "Technologies I use to design data models, build typed APIs, ship accessible React interfaces, and verify releases end to end.",
  projectsHeading: "Selected systems and architecture notes.",
  projectsDescription:
    "Verified software projects with clear documentation of scope, architecture decisions, and real deployment boundaries.",
  experienceHeading: "Engineering, leadership, and academic track.",
  philosophyHeading: "Engineering decisions I hold to on every build.",
  philosophyDescription:
    "These are the concrete standards I apply to code reviews, data modeling, and interface craft across client and community projects.",
  principles: [
    {
      label: "Strict contracts across layers",
      description: "Share explicit TypeScript and Zod schemas between CMS payloads, APIs, and UI read models so malformed data fails early.",
    },
    {
      label: "Complete UI states",
      description: "Design empty, loading, and error recovery views alongside the happy path so real users never hit a silent dead end.",
    },
    {
      label: "Performance by subtraction",
      description: "Keep dependency trees lean, self-host fonts, optimize media, and split secondary routes before reaching for complex caching.",
    },
    {
      label: "Maintainable operational boundaries",
      description: "Separate public content from access-controlled admin surfaces and label unfinished capabilities honestly.",
    },
  ],
  notesHeading: "Engineering notes and architecture logs.",
  notesDescription:
    "Short technical write-ups covering schema boundaries, SME web architecture, and practical lessons from building real software.",
  contactHeading: "Have a system to build or an engineering role to discuss?",
  contactDescription:
    "Reach out with project scope, internship or engineering role details, or a technical collaboration idea. I reply directly from Surabaya (WIB / UTC+7).",
  contactEmail: "achmadriskim07@gmail.com",
  socialLinks: [
    { label: "GitHub", href: "https://github.com/MasRizqi07" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/achmad-rizqi-mubarok-1863143a3/" },
    { label: "Instagram", href: "https://instagram.com/pacoel.dev" },
    { label: "X / Twitter", href: "https://x.com/paacool07" },
    { label: "Email", href: "mailto:achmadriskim07@gmail.com" },
  ],
  metaTitle: "Achmad Rizqi Mubarok | Software Engineer (Pacoel.dev)",
  metaDescription:
    "Portfolio and technical case studies of Achmad Rizqi Mubarok (Pacoel), a software engineer and Informatics Engineering student at ITATS Surabaya.",
};

export const defaultProjects: PortfolioProject[] = [
  {
    title: "Warkop Ya'reh Digital Platform",
    slug: "warkop-yareh",
    featured: true,
    statusLabel: "Verified repository & admin preview",
    year: "2026",
    role: "Full-Stack Engineer",
    description:
      "A reality-first digital platform for Warkop Ya'reh built with a separated Next.js frontend and NestJS API over PostgreSQL, pairing evidence-backed public information with explicit operational gates around features not yet activated.",
    category: "Digital platform",
    technologies: ["Next.js 16.3", "NestJS 11.2", "PostgreSQL 16", "Prisma 5.22", "TypeScript 5.9"],
    problemStatement:
      "Local food-and-beverage businesses often end up with showcase websites that promise online ordering or real-time stock tracking before staff workflows exist to support them. Warkop Ya'reh needed a web platform that accurately reflects active operations while laying down a clean relational backend for future operational modules.",
    architectureSummary:
      "The codebase separates public storefront concerns in Next.js from domain logic and access-controlled administration in NestJS, backed by PostgreSQL 16 via Prisma 5.22. Strict TypeScript contracts keep DTO validation, database models, and admin UI views aligned while keeping unactivated operational flows explicitly gated.",
    keyDecisions: [
      {
        title: "Separate public presentation from access-controlled administration",
        rationale:
          "Deploying the admin preview behind explicit authentication prevents operational controls from leaking into public surfaces and mirrors real staff permissions.",
      },
      {
        title: "Relational PostgreSQL schema with Prisma migrations",
        rationale:
          "Catalog items, operational flags, and future order records require strong referential integrity and repeatable schema migrations rather than loose document blobs.",
      },
      {
        title: "Explicit feature gates for unactivated operations",
        rationale:
          "Surfaces that depend on real offline staff readiness stay gated and clearly labeled instead of faking checkout or delivery confirmations.",
      },
    ],
    evidenceNotes: [
      "Public source repository available for architectural and code inspection on GitHub.",
      "Deployed access-controlled admin preview hosted on Vercel (sign-in required).",
      "Verified stack versions: Next.js 16.3, NestJS 11.2, PostgreSQL 16, Prisma 5.22, TypeScript 5.9.",
    ],
    order: 1,
    repositoryUrl: "https://github.com/MasRizqi07/warkop-yareh",
    adminPreviewUrl: "https://warkop-yareh-admin.vercel.app/",
  },
];

export const defaultExperiences: PortfolioExperience[] = [
  {
    title: "Independent Software Engineer",
    organization: "Pacoel.dev",
    kind: "engineering",
    dateLabel: "Present",
    description:
      "Designing and building full-stack web applications for Indonesian SMEs, internal tools, and portfolio platforms using TypeScript, React, Next.js, NestJS, and PostgreSQL.",
    highlights: [
      "Architected Warkop Ya'reh Digital Platform with separated Next.js frontend and NestJS + Prisma backend.",
      "Built typed Sanity CMS content pipelines with Zod runtime validation and Playwright browser verification.",
    ],
    order: 1,
  },
  {
    title: "Chair (Ketua Umum), HMIF ITATS Kabinet Asakusa",
    organization: "HMIF ITATS",
    kind: "leadership",
    dateLabel: "2026 - 2027",
    description:
      "Leading the Informatics Engineering Student Association at ITATS Surabaya, overseeing organizational execution, student engineering initiatives, and technical community programs.",
    highlights: [
      "Coordinating Informatics Study Club (ISC) web development training for 1st and 2nd year students.",
      "Aligning student technical events and cabinet deliverables across academic semesters.",
    ],
    order: 2,
  },
  {
    title: "Active Member & Technical Organizer",
    organization: "GDGoC ITATS & Informatics Study Club",
    kind: "leadership",
    dateLabel: "2025 - Present",
    description:
      "Participating in Google Developer Groups on Campus at ITATS and facilitating peer study sessions focused on practical web engineering fundamentals.",
    order: 3,
  },
  {
    title: "B.Sc. Informatics Engineering Student",
    organization: "Institut Teknologi Adhi Tama Surabaya (ITATS)",
    kind: "education",
    dateLabel: "2025 - Present",
    description:
      "Undergraduate studies in computer science and software engineering covering algorithms, data structures, object-oriented programming, web engineering, and human-computer interaction.",
    order: 4,
  },
];

export const defaultSkillGroups: PortfolioSkillGroup[] = [
  {
    title: "Frontend & Interface",
    description: "Accessible, responsive web applications with strict TypeScript.",
    skills: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Vite", "HTML & CSS"],
    order: 1,
  },
  {
    title: "Backend & APIs",
    description: "Server-authoritative business logic, validation, and REST services.",
    skills: ["NestJS", "Node.js", "Express", "Zod", "REST APIs"],
    order: 2,
  },
  {
    title: "Data & Content",
    description: "Relational modeling, migrations, and structured headless CMS schemas.",
    skills: ["PostgreSQL", "Prisma", "Sanity CMS", "SQL"],
    order: 3,
  },
  {
    title: "Verification & Delivery",
    description: "Automated testing, CI checks, and release hygiene.",
    skills: ["Vitest", "Playwright", "Git & GitHub", "GitHub Actions", "WCAG Accessibility"],
    order: 4,
  },
];

export const defaultEngineeringNotes: EngineeringNote[] = [
  {
    title: "Enforcing strict Zod boundaries between Sanity CMS and React",
    slug: "strict-zod-boundaries-sanity-react",
    summary:
      "Why trusting remote CMS payloads directly in UI components creates silent layout bugs, and how a normalized projection layer keeps fallback views reliable.",
    publishedAt: "2026-12-20",
    topics: ["TypeScript", "Sanity CMS", "Architecture"],
    body: [
      "Headless CMS responses are external network inputs, even when you authored the Studio schema yourself. Documents can be partially migrated, fields can return null, or an editor can paste an invalid link scheme that breaks rendering or opens security gaps.",
      "In this portfolio, every GROQ response passes through a strict Zod boundary before reaching React components. URLs are restricted to HTTP, HTTPS, or validated mailto formats, project slugs are checked for uniqueness, and images require non-empty alternative text whenever an asset reference is attached.",
      "Once validated, a pure read-model projection layer derives view-specific structures: flagship selection, category and technology facets, cross-referenced skill usage, and deterministic reading times. Components stay focused on rendering and interaction instead of repeating defensive null checks.",
      "If the Sanity API is unreachable or misconfigured, the UI announces the failure visibly, offers a manual retry control, and keeps verified local defaults readable rather than flashing a blank screen.",
    ],
    order: 1,
  },
  {
    title: "Building reality-first web platforms for local SMEs",
    slug: "reality-first-web-platforms-smes",
    summary:
      "Lessons from structuring Warkop Ya'reh around real staff readiness instead of shipping decorative e-commerce flows that break in daily operations.",
    publishedAt: "2026-12-10",
    topics: ["SME Systems", "Next.js", "NestJS"],
    body: [
      "Small businesses rarely suffer from a lack of animations or landing-page sections. They suffer when software promises an online workflow that nobody behind the counter has time or tooling to fulfill.",
      "When structuring the Warkop Ya'reh platform, we separated the public web surface from the access-controlled administrative surface and placed explicit gates around operational modules that were not yet activated on site.",
      "Keeping the backend relational in PostgreSQL with Prisma migrations means the foundation is ready when inventory or order workflows go live, without pretending those features are active before real operations support them.",
      "Honest software earns more long-term trust from both business owners and customers than a polished prototype full of dead buttons.",
    ],
    order: 2,
  },
];

export const defaultPortfolioContent: PortfolioContent = {
  settings: defaultSiteSettings,
  projects: defaultProjects,
  experiences: defaultExperiences,
  skillGroups: defaultSkillGroups,
  notes: defaultEngineeringNotes,
};
