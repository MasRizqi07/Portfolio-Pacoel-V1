import { defineField, defineType } from "sanity";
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
