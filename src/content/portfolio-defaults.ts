import type {
  PortfolioContent,
  PortfolioExperience,
  PortfolioProject,
  PortfolioSkillGroup,
  SiteSettings,
} from "@/features/portfolio-content/content-types";

export const defaultSiteSettings: SiteSettings = {
  displayName: "Achmad Rizqi Mubarok",
  role: "Software engineer",
  location: "Surabaya, Indonesia",
  heroEyebrow: "Software engineer · Surabaya, Indonesia",
  heroHeadline: "Building digital things that matter.",
  heroDescription:
    "I'm Achmad Rizqi Mubarok — a software engineer and informatics engineering student shaping thoughtful web experiences from idea to interface.",
  aboutHeading: "Curiosity is where the good work starts.",
  aboutIntro:
    "I’m Achmad Rizqi Mubarok, an Informatics Engineering student based in Surabaya, Indonesia. I love turning complex ideas into useful, considered digital products.",
  aboutDetail:
    "My work brings together full-stack development, clean architecture, and an eye for the details people feel every time they use a product. I’m always exploring better ways to build software that is both capable and genuinely enjoyable.",
  highlights: [
    { label: "Thoughtful engineering", description: "Building maintainable foundations that are easy to extend." },
    { label: "User-first decisions", description: "Keeping clarity and accessibility at the heart of the experience." },
    { label: "Purposeful details", description: "Sweating the small things that make a product feel complete." },
  ],
  skillsHeading: "A toolkit for making ideas real.",
  skillsDescription: "A growing set of technologies I use to move from the first sketch to a polished, working product.",
  projectsHeading: "Ideas, shaped into digital experiences.",
  projectsDescription: "A look at a verified digital platform project and the product decisions behind it.",
  experienceHeading: "Learning, building, and moving forward.",
  philosophyHeading: "Good software should feel effortless.",
  philosophyDescription: "The best work happens when solid engineering and empathy meet. These are the principles I bring to every project.",
  principles: [
    { label: "Clean Code", description: "Readable, well-structured code that is easier to maintain." },
    { label: "Scalable Architecture", description: "Building systems designed to grow gracefully with increasing demands." },
    { label: "Performance First", description: "Considering speed and responsiveness throughout the build." },
    { label: "Great UX", description: "Technology should feel clear and considerate to the people using it." },
  ],
  contactHeading: "Let's make something meaningful.",
  contactDescription: "Have a project in mind, want to collaborate, or just want to say hi? I’d love to hear from you.",
  contactEmail: "achmadriskim07@gmail.com",
  socialLinks: [
    { label: "GitHub", href: "https://github.com/MasRizqi07" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/achmad-rizqi-mubarok-1863143a3/" },
    { label: "X / Twitter", href: "https://x.com/paacool07" },
    { label: "Email", href: "mailto:achmadriskim07@gmail.com" },
  ],
  metaTitle: "Achmad Rizqi Mubarok — Software Engineer",
  metaDescription:
    "Portfolio of Achmad Rizqi Mubarok, a software engineer and informatics engineering student building thoughtful web experiences in Surabaya, Indonesia.",
};

export const defaultProjects: PortfolioProject[] = [
  {
    title: "Warkop Ya'reh Digital Platform",
    slug: "warkop-yareh",
    description:
      "A reality-first digital platform for Warkop Ya'reh, with evidence-backed information and clear gates around operations that are not yet activated.",
    category: "Digital platform",
    technologies: ["Next.js 16.3", "NestJS 11.2", "PostgreSQL 16", "Prisma 5.22", "TypeScript 5.9"],
    order: 1,
    repositoryUrl: "https://github.com/MasRizqi07/warkop-yareh",
    adminPreviewUrl: "https://warkop-yareh-admin.vercel.app/",
  },
];

export const defaultExperiences: PortfolioExperience[] = [
  {
    title: "Full-Stack Web Developer",
    dateLabel: "Present",
    description: "Building complete web applications from frontend to backend, focusing on modern stacks and maintainable architecture.",
    order: 1,
  },
  {
    title: "Frontend Developer",
    dateLabel: "2023",
    description: "Deepened expertise in React, Next.js, and modern CSS frameworks while building responsive interfaces.",
    order: 2,
  },
  {
    title: "Informatics Engineering Student",
    dateLabel: "2022",
    description: "Began studying computer science and software engineering, building a foundation in algorithms and data structures.",
    order: 3,
  },
];

export const defaultSkillGroups: PortfolioSkillGroup[] = [
  {
    title: "Frontend",
    description: "Interfaces that feel as good as they work.",
    skills: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind CSS"],
    order: 1,
  },
  {
    title: "Backend",
    description: "Application logic and APIs.",
    skills: ["Node.js", "Express"],
    order: 2,
  },
  {
    title: "Database",
    description: "Structured and flexible data foundations.",
    skills: ["MongoDB", "PostgreSQL"],
    order: 3,
  },
  {
    title: "Tools & Design",
    description: "The craft and collaboration behind the build.",
    skills: ["Git", "GitHub", "UI/UX Design"],
    order: 4,
  },
];

export const defaultPortfolioContent: PortfolioContent = {
  settings: defaultSiteSettings,
  projects: defaultProjects,
  experiences: defaultExperiences,
  skillGroups: defaultSkillGroups,
};
