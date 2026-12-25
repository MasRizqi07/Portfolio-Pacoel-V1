import { defineArrayMember, defineField, defineType } from "sanity";
import { httpUrlField, orderField, visibleField } from "./shared";

const uniqueProjectSlug = defineField({
  name: "slug",
  title: "Project slug",
  type: "slug",
  options: { source: "title", maxLength: 96 },
  validation: (Rule) =>
    Rule.required().custom(async (value, context) => {
      if (
        typeof value !== "object" ||
        value === null ||
        !("current" in value) ||
        typeof value.current !== "string"
      ) {
        return "A project slug is required.";
      }

      const currentId = context.document?._id?.replace(/^drafts\./, "");
      const client = context.getClient({ apiVersion: "2025-02-19" });
      const duplicate = await client.fetch<boolean>(
        'count(*[_type == "project" && slug.current == $slug && !(_id in [$id, $draftId])]) > 0',
        {
          slug: value.current,
          id: currentId ?? "",
          draftId: currentId ? `drafts.${currentId}` : "",
        },
      );

      return duplicate ? "This project slug is already in use." : true;
    }),
});

export const projectSchema = defineType({
  name: "project",
  title: "Project",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Project title",
      type: "string",
      validation: (Rule) => Rule.required().min(2).max(120),
    }),
    uniqueProjectSlug,
    defineField({
      name: "featured",
      title: "Featured flagship case study",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "statusLabel",
      title: "Project status label",
      type: "string",
      description: "Real deployment state such as Active development or Deployed preview.",
      validation: (Rule) => Rule.max(60),
    }),
    defineField({
      name: "year",
      title: "Year",
      type: "string",
      validation: (Rule) => Rule.max(20),
    }),
    defineField({
      name: "role",
      title: "Role",
      type: "string",
      validation: (Rule) => Rule.max(80),
    }),
    defineField({
      name: "description",
      title: "Project summary",
      type: "text",
      rows: 4,
      validation: (Rule) => Rule.required().min(20).max(900),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      validation: (Rule) => Rule.required().min(2).max(80),
    }),
    defineField({
      name: "technologies",
      title: "Technologies",
      type: "array",
      of: [{ type: "string" }],
      validation: (Rule) => Rule.max(16),
    }),
    defineField({
      name: "problemStatement",
      title: "Problem statement",
      type: "text",
      rows: 4,
      validation: (Rule) => Rule.max(1200),
    }),
    defineField({
      name: "architectureSummary",
      title: "Architecture summary",
      type: "text",
      rows: 4,
      validation: (Rule) => Rule.max(1400),
    }),
    defineField({
      name: "keyDecisions",
      title: "Key engineering decisions",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({
              name: "title",
              title: "Decision title",
              type: "string",
              validation: (Rule) => Rule.required().min(2).max(120),
            }),
            defineField({
              name: "rationale",
              title: "Rationale",
              type: "text",
              rows: 3,
              validation: (Rule) => Rule.required().min(10).max(500),
            }),
          ],
          preview: { select: { title: "title", subtitle: "rationale" } },
        }),
      ],
      validation: (Rule) => Rule.max(8),
    }),
    defineField({
      name: "evidenceNotes",
      title: "Verified evidence and boundaries",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      validation: (Rule) => Rule.max(8),
    }),
    httpUrlField("repositoryUrl", "Source repository"),
    httpUrlField("websiteUrl", "Public website"),
    httpUrlField("adminPreviewUrl", "Access-controlled admin preview"),
    defineField({
      name: "cover",
      title: "Cover image",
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
                ? "Alternative text is required when a cover image is uploaded."
                : true;
            }).max(200),
        }),
      ],
    }),
    orderField,
    visibleField,
  ],
  preview: {
    select: { title: "title", subtitle: "category", media: "cover" },
  },
});
