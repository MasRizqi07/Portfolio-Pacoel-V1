import { defineArrayMember, defineField } from "sanity";

export const visibleField = defineField({
  name: "visible",
  title: "Show on portfolio",
  type: "boolean",
  initialValue: true,
  validation: (Rule) => Rule.required(),
});

export const orderField = defineField({
  name: "order",
  title: "Display order",
  type: "number",
  initialValue: 1,
  validation: (Rule) => Rule.required().integer().min(0).max(10000),
});

export const highlightArray = (name: string, title: string, minimum = 0, maximum = 8) =>
  defineField({
    name,
    title,
    type: "array",
    of: [
      defineArrayMember({
        type: "object",
        fields: [
          defineField({
            name: "label",
            title: "Label",
            type: "string",
            validation: (Rule) => Rule.required().min(1).max(80),
          }),
          defineField({
            name: "description",
            title: "Description",
            type: "text",
            rows: 3,
            validation: (Rule) => Rule.required().min(1).max(240),
          }),
        ],
        preview: {
          select: { title: "label", subtitle: "description" },
        },
      }),
    ],
    validation: (Rule) => Rule.min(minimum).max(maximum),
  });

export const httpUrlField = (
  name: string,
  title: string,
  required = false,
) =>
  defineField({
    name,
    title,
    type: "url",
    validation: (Rule) =>
      required
        ? Rule.required().uri({ scheme: ["http", "https"] })
        : Rule.uri({ scheme: ["http", "https"] }),
  });
