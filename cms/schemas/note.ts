import { defineArrayMember, defineField, defineType } from "sanity";
import { orderField, visibleField } from "./shared";

const uniqueNoteSlug = defineField({
  name: "slug",
  title: "Note slug",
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
        return "A note slug is required.";
      }

      const currentId = context.document?._id?.replace(/^drafts\./, "");
      const client = context.getClient({ apiVersion: "2025-02-19" });
      const duplicate = await client.fetch<boolean>(
        'count(*[_type == "note" && slug.current == $slug && !(_id in [$id, $draftId])]) > 0',
        {
          slug: value.current,
          id: currentId ?? "",
          draftId: currentId ? `drafts.${currentId}` : "",
        },
      );

      return duplicate ? "This note slug is already in use." : true;
    }),
});

export const noteSchema = defineType({
  name: "note",
  title: "Engineering note",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Note title",
      type: "string",
      validation: (Rule) => Rule.required().min(4).max(140),
    }),
    uniqueNoteSlug,
    defineField({
      name: "summary",
      title: "Summary",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.required().min(16).max(360),
    }),
    defineField({
      name: "publishedAt",
      title: "Published date (YYYY-MM-DD)",
      type: "string",
      validation: (Rule) => Rule.required().regex(/^\d{4}-\d{2}-\d{2}$/),
    }),
    defineField({
      name: "topics",
      title: "Topics",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      validation: (Rule) => Rule.required().min(1).max(6),
    }),
    defineField({
      name: "body",
      title: "Article paragraphs",
      type: "array",
      of: [defineArrayMember({ type: "text", rows: 4 })],
      validation: (Rule) => Rule.required().min(1).max(30),
    }),
    orderField,
    visibleField,
  ],
  preview: {
    select: { title: "title", subtitle: "publishedAt" },
  },
});
