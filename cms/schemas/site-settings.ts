import { defineArrayMember, defineField, defineType } from "sanity";
import { highlightArray } from "./shared";

const requiredText = (name: string, title: string, maxLength: number) =>
  defineField({
    name,
    title,
    type: "string",
    validation: (Rule) => Rule.required().min(1).max(maxLength),
  });

const requiredLongText = (name: string, title: string, maxLength: number) =>
  defineField({
    name,
    title,
    type: "text",
    rows: 4,
    validation: (Rule) => Rule.required().min(1).max(maxLength),
  });

export const siteSettingsSchema = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  fields: [
    requiredText("displayName", "Display name", 100),
    requiredText("role", "Role", 100),
    requiredText("location", "Location", 100),
    defineField({
      name: "availabilityStatus",
      title: "Availability status",
      type: "string",
      validation: (Rule) => Rule.max(120),
    }),
    requiredText("heroEyebrow", "Hero eyebrow", 120),
    requiredText("heroHeadline", "Hero headline", 180),
    requiredLongText("heroDescription", "Hero introduction", 500),
    defineField({
      name: "heroPrimaryCta",
      title: "Hero primary CTA label",
      type: "string",
      validation: (Rule) => Rule.max(60),
    }),
    defineField({
      name: "heroSecondaryCta",
      title: "Hero secondary CTA label",
      type: "string",
      validation: (Rule) => Rule.max(60),
    }),
    defineField({
      name: "profilePhoto",
      title: "Profile photo",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alternative text",
          type: "string",
          validation: (Rule) =>
            Rule.custom((value, context) => {
              const parent = context.parent;
              const hasImage =
                typeof parent === "object" &&
                parent !== null &&
                "asset" in parent &&
                Boolean(parent.asset);
              return hasImage && (typeof value !== "string" || !value.trim())
                ? "Alternative text is required when a profile photo is uploaded."
                : true;
            }).max(200),
        }),
      ],
    }),
    requiredText("aboutHeading", "About heading", 180),
    requiredLongText("aboutIntro", "About introduction", 500),
    requiredLongText("aboutDetail", "About details", 700),
    highlightArray("highlights", "About highlights", 1, 6),
    requiredText("skillsHeading", "Skills heading", 180),
    requiredLongText("skillsDescription", "Skills introduction", 500),
    requiredText("projectsHeading", "Projects heading", 180),
    requiredLongText("projectsDescription", "Projects introduction", 500),
    requiredText("experienceHeading", "Experience heading", 180),
    requiredText("philosophyHeading", "Philosophy heading", 180),
    requiredLongText("philosophyDescription", "Philosophy introduction", 500),
    highlightArray("principles", "Principles", 1, 8),
    defineField({
      name: "notesHeading",
      title: "Engineering notes heading",
      type: "string",
      validation: (Rule) => Rule.max(180),
    }),
    defineField({
      name: "notesDescription",
      title: "Engineering notes introduction",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.max(500),
    }),
    requiredText("contactHeading", "Contact heading", 180),
    requiredLongText("contactDescription", "Contact introduction", 500),
    defineField({
      name: "contactEmail",
      title: "Public contact email",
      type: "string",
      validation: (Rule) => Rule.required().email().max(254),
    }),
    defineField({
      name: "socialLinks",
      title: "Social links",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({
              name: "label",
              title: "Link label",
              type: "string",
              validation: (Rule) => Rule.required().min(1).max(40),
            }),
            defineField({
              name: "href",
              title: "URL",
              type: "url",
              validation: (Rule) =>
                Rule.required().uri({ scheme: ["http", "https", "mailto"] }),
            }),
          ],
          preview: { select: { title: "label", subtitle: "href" } },
        }),
      ],
      validation: (Rule) => Rule.max(12),
    }),
    requiredText("metaTitle", "Page title", 120),
    requiredLongText("metaDescription", "Page description", 320),
  ],
  preview: {
    prepare: () => ({ title: "Portfolio site settings" }),
  },
});
