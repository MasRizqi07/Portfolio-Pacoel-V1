import { defineArrayMember, defineField, defineType } from "sanity";
import { orderField, visibleField } from "./shared";

export const experienceSchema = defineType({
  name: "experience",
  title: "Experience",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Role or milestone",
      type: "string",
      validation: (Rule) => Rule.required().min(2).max(120),
    }),
    defineField({
      name: "organization",
      title: "Organization (optional)",
      type: "string",
      validation: (Rule) => Rule.max(120),
    }),
    defineField({
      name: "kind",
      title: "Track category",
      type: "string",
      options: {
        list: [
          { title: "Engineering", value: "engineering" },
          { title: "Leadership", value: "leadership" },
          { title: "Education", value: "education" },
        ],
      },
      initialValue: "engineering",
    }),
    defineField({
      name: "dateLabel",
      title: "Date label",
      type: "string",
      description: "Use a verified date or a neutral label such as Present.",
      validation: (Rule) => Rule.required().min(1).max(80),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 4,
      validation: (Rule) => Rule.required().min(10).max(700),
    }),
    defineField({
      name: "highlights",
      title: "Key responsibilities or outcomes",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      validation: (Rule) => Rule.max(6),
    }),
    orderField,
    visibleField,
  ],
  preview: {
    select: { title: "title", subtitle: "dateLabel" },
  },
});
