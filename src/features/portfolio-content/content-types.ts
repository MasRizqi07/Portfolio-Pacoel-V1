import { z } from "zod";

const publicUrlSchema = z
  .string()
  .url()
  .refine((value) => value.startsWith("https://") || value.startsWith("http://"), {
    message: "Only HTTP or HTTPS links are allowed.",
  });

const contentText = (max: number) => z.string().trim().min(1).max(max);
const optionalText = (max: number) =>
  z.string().trim().max(max).nullish().transform((value) => value ?? undefined).optional();
const optionalUrl = publicUrlSchema.nullish().transform((value) => value ?? undefined).optional();

export const highlightSchema = z.object({
  label: contentText(80),
  description: contentText(240),
});

export const socialLinkSchema = z.object({
  label: contentText(40),
  href: z.union([publicUrlSchema, z.string().regex(/^mailto:[^\s@]+@[^\s@]+\.[^\s@]+$/)]),
});

export const siteSettingsSchema = z.object({
  displayName: contentText(100),
  role: contentText(100),
  location: contentText(100),
  heroEyebrow: contentText(120),
  heroHeadline: contentText(180),
  heroDescription: contentText(500),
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
    description: contentText(900),
    category: contentText(80),
    technologies: z.array(contentText(60)).max(16),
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
  dateLabel: contentText(80),
  description: contentText(700),
  order: z.number().int().min(0).max(10000),
});

export const skillGroupSchema = z.object({
  title: contentText(80),
  description: contentText(240),
  skills: z.array(contentText(60)).min(1).max(24),
  order: z.number().int().min(0).max(10000),
});

export const rawPortfolioResponseSchema = z.object({
  settings: siteSettingsSchema.nullable(),
  projects: projectsSchema,
  experiences: z.array(experienceSchema),
  skillGroups: z.array(skillGroupSchema),
});

export type SiteSettings = z.infer<typeof siteSettingsSchema>;
export type PortfolioProject = z.infer<typeof projectSchema>;
export type PortfolioExperience = z.infer<typeof experienceSchema>;
export type PortfolioSkillGroup = z.infer<typeof skillGroupSchema>;

export interface PortfolioContent {
  settings: SiteSettings;
  projects: PortfolioProject[];
  experiences: PortfolioExperience[];
  skillGroups: PortfolioSkillGroup[];
}
