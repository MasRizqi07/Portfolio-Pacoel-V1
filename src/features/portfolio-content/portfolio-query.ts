import { rawPortfolioResponseSchema, type PortfolioContent } from "./content-types";
import { defaultPortfolioContent } from "@/content/portfolio-defaults";
import { sanityConfig } from "./sanity-client";

export const portfolioQuery = `{
  "settings": *[_type == "siteSettings" && _id == "siteSettings"][0] {
    displayName, role, location, availabilityStatus, heroEyebrow, heroHeadline, heroDescription,
    heroPrimaryCta, heroSecondaryCta,
    aboutHeading, aboutIntro, aboutDetail, "highlights": highlights[]{label, description},
    skillsHeading, skillsDescription, projectsHeading, projectsDescription,
    experienceHeading, philosophyHeading, philosophyDescription,
    "principles": principles[]{label, description},
    notesHeading, notesDescription,
    contactHeading, contactDescription, contactEmail, "socialLinks": socialLinks[]{label, href},
    metaTitle, metaDescription,
    "profileImageAssetId": profilePhoto.asset->_id,
    "profileImageAlt": profilePhoto.alt
  },
  "projects": *[_type == "project" && visible != false] | order(order asc, _id asc)[0...20] {
    title, "slug": slug.current, featured, statusLabel, year, role, description, category,
    "technologies": technologies[], problemStatement, architectureSummary,
    "keyDecisions": keyDecisions[]{title, rationale},
    "evidenceNotes": evidenceNotes[],
    order, repositoryUrl, websiteUrl, adminPreviewUrl,
    "imageAssetId": cover.asset->_id,
    "imageAlt": cover.alt
  },
  "experiences": *[_type == "experience" && visible != false] | order(order asc, _id asc)[0...20] {
    title, organization, kind, dateLabel, description, "highlights": highlights[], order
  },
  "skillGroups": *[_type == "skillGroup" && visible != false] | order(order asc, _id asc)[0...12] {
    title, description, "skills": skills[], order
  },
  "notes": *[_type == "note" && visible != false] | order(publishedAt desc, order asc, _id asc)[0...20] {
    title, "slug": slug.current, summary, publishedAt, "topics": topics[], "body": body[], order
  }
}`;

type ImageUrlResolver = (assetId: string) => string | undefined;

export const normalizePortfolioResponse = (
  response: unknown,
  resolveImageUrl: ImageUrlResolver = () => undefined,
): PortfolioContent => {
  const result = rawPortfolioResponseSchema.safeParse(response);
  if (!result.success) {
    const details = result.error.issues
      .map((issue) => `${issue.path.join(".") || "content"}: ${issue.message}`)
      .join("; ");
    throw new Error(`Sanity returned invalid portfolio content: ${details}`);
  }

  const content = result.data;
  return {
    settings: content.settings
      ? {
          ...content.settings,
          profileImageUrl:
            (content.settings.profileImageAssetId && resolveImageUrl(content.settings.profileImageAssetId)) ||
            content.settings.profileImageUrl,
        }
      : defaultPortfolioContent.settings,
    projects: content.projects.map((project) => ({
      ...project,
      imageUrl: (project.imageAssetId && resolveImageUrl(project.imageAssetId)) || project.imageUrl,
    })),
    experiences: content.experiences,
    skillGroups: content.skillGroups,
    notes: content.notes,
  };
};

export const fetchPortfolioContent = async (): Promise<PortfolioContent> => {
  if (!sanityConfig) {
    throw new Error("Sanity is not configured. Set the public project ID and dataset before requesting CMS content.");
  }

  const [{ createClient }, { default: imageUrlBuilder }] = await Promise.all([
    import("@sanity/client"),
    import("@sanity/image-url"),
  ]);
  const client = createClient({
    ...sanityConfig,
    apiVersion: "2025-02-19",
    useCdn: true,
    perspective: "published",
  });
  const builder = imageUrlBuilder(client);
  const response = await client.fetch<unknown>(portfolioQuery);
  return normalizePortfolioResponse(response, (assetId) =>
    builder
      .image({ _type: "image", asset: { _type: "reference", _ref: assetId } })
      .width(1200)
      .auto("format")
      .url(),
  );
};
