import { z } from "zod";

const publicUrlSchema = z
  .string()
  .url()
  .refine((value) => value.startsWith("https://") || value.startsWith("http://"), {
    message: "Only HTTP or HTTPS links are allowed.",
  });

const contentText = (max: number) => z.string().trim().min(1).max(max);
const optionalText = (max: number) =>
  z.string().trim().max(max).nullish().transform((value) => (value && value.length > 0 ? value : undefined)).optional();
const optionalUrl = publicUrlSchema.nullish().transform((value) => value ?? undefined).optional();
const optionalStringList = (maxItemLength: number, maxItems: number) =>
  z
    .array(contentText(maxItemLength))
    .max(maxItems)
    .nullish()
    .transform((value) => value ?? undefined)
    .optional();

export const highlightSchema = z.object({
  label: contentText(80),
  description: contentText(240),
});

export const keyDecisionSchema = z.object({
  title: contentText(120),
  rationale: contentText(500),
});

export const socialLinkSchema = z.object({
  label: contentText(40),
  href: z.union([publicUrlSchema, z.string().regex(/^mailto:[^\s@]+@[^\s@]+\.[^\s@]+$/)]),
});

export const siteSettingsSchema = z.object({
  displayName: contentText(100),
  role: contentText(100),
  location: contentText(100),
  availabilityStatus: optionalText(120),
  heroEyebrow: contentText(120),
  heroHeadline: contentText(180),
  heroDescription: contentText(500),
  heroPrimaryCta: optionalText(60),
  heroSecondaryCta: optionalText(60),
  aboutHeading: contentText(180),
  aboutIntro: contentText(500),
  aboutDetail: contentText(700),
  highlights: z.array(highlightSchema).min(1).max(6),
  skillsHeading: contentText(180),
  skillsDescription: contentText(500),
  projectsHeading: contentText(180),
  projectsDescription: contentText(500),
  experienceHeading: contentText(180),
  philosophyHeading: contentText(180),
  philosophyDescription: contentText(500),
  principles: z.array(highlightSchema).min(1).max(8),
  notesHeading: optionalText(180),
  notesDescription: optionalText(500),
  contactHeading: contentText(180),
  contactDescription: contentText(500),
  contactEmail: z.string().email().max(254),
  socialLinks: z.array(socialLinkSchema).max(12),
  metaTitle: contentText(120),
  metaDescription: contentText(320),
  profileImageAssetId: optionalText(160),
  profileImageAlt: optionalText(200),
  profileImageUrl: optionalUrl,
});

export const projectSchema = z
  .object({
    title: contentText(120),
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    featured: z.boolean().nullish().transform((value) => Boolean(value)).optional(),
    statusLabel: optionalText(60),
    year: optionalText(20),
    role: optionalText(80),
    description: contentText(900),
    category: contentText(80),
    technologies: z.array(contentText(60)).max(16),
    problemStatement: optionalText(1200),
    architectureSummary: optionalText(1400),
    keyDecisions: z
      .array(keyDecisionSchema)
      .max(8)
      .nullish()
      .transform((value) => value ?? undefined)
      .optional(),
    evidenceNotes: optionalStringList(280, 8),
    order: z.number().int().min(0).max(10000),
    repositoryUrl: optionalUrl,
    websiteUrl: optionalUrl,
    adminPreviewUrl: optionalUrl,
    imageAssetId: optionalText(160),
    imageAlt: optionalText(200),
    imageUrl: optionalUrl,
  })
  .refine((project) => !project.imageAssetId || Boolean(project.imageAlt?.trim()), {
    message: "Project image alternative text is required when an image is configured.",
    path: ["imageAlt"],
  });

const projectsSchema = z.array(projectSchema).superRefine((projects, context) => {
  const slugs = new Set<string>();
  for (const [index, project] of projects.entries()) {
    if (slugs.has(project.slug)) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Project slugs must be unique.",
        path: [index, "slug"],
      });
    }
    slugs.add(project.slug);
  }
});

export const experienceSchema = z.object({
  title: contentText(120),
  organization: optionalText(120),
  kind: z
    .enum(["engineering", "leadership", "education"])
    .nullish()
    .transform((value) => value ?? undefined)
    .optional(),
  dateLabel: contentText(80),
  description: contentText(700),
  highlights: optionalStringList(220, 6),
  order: z.number().int().min(0).max(10000),
});

export const skillGroupSchema = z.object({
  title: contentText(80),
  description: contentText(240),
  skills: z.array(contentText(60)).min(1).max(24),
  order: z.number().int().min(0).max(10000),
});

export const engineeringNoteSchema = z.object({
  title: contentText(140),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  summary: contentText(360),
  publishedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  topics: z.array(contentText(40)).min(1).max(6),
  body: z.array(contentText(1600)).min(1).max(30),
  order: z.number().int().min(0).max(10000),
});

const notesSchema = z.array(engineeringNoteSchema).superRefine((notes, context) => {
  const slugs = new Set<string>();
  for (const [index, note] of notes.entries()) {
    if (slugs.has(note.slug)) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Note slugs must be unique.",
        path: [index, "slug"],
      });
    }
    slugs.add(note.slug);
  }
});

export const rawPortfolioResponseSchema = z.object({
  settings: siteSettingsSchema.nullable(),
  projects: projectsSchema,
  experiences: z.array(experienceSchema),
  skillGroups: z.array(skillGroupSchema),
  notes: notesSchema.optional().default([]),
});

export type SiteSettings = z.infer<typeof siteSettingsSchema>;
export type PortfolioProject = z.infer<typeof projectSchema>;
export type PortfolioExperience = z.infer<typeof experienceSchema>;
export type PortfolioSkillGroup = z.infer<typeof skillGroupSchema>;
export type EngineeringNote = z.infer<typeof engineeringNoteSchema>;

export interface PortfolioContent {
  settings: SiteSettings;
  projects: PortfolioProject[];
  experiences: PortfolioExperience[];
  skillGroups: PortfolioSkillGroup[];
  notes: EngineeringNote[];
}
