import { defineArrayMember, defineField, defineType } from "sanity";
import { orderField, visibleField } from "./shared";

export const skillGroupSchema = defineType({
  name: "skillGroup",
  title: "Skill group",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Group title",
      type: "string",
      validation: (Rule) => Rule.required().min(2).max(80),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "string",
      validation: (Rule) => Rule.required().min(1).max(240),
    }),
    defineField({
      name: "skills",
      title: "Skills",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      validation: (Rule) => Rule.required().min(1).max(24),
    }),
    orderField,
    visibleField,
  ],
  preview: {
    select: { title: "title", subtitle: "description" },
  },
});
