import { defineArrayMember, defineField, defineType } from "sanity";

export const servicePageSchema = defineType({
  name: "servicePage",
  title: "Service Pages",
  type: "document",
  fields: [
    defineField({
      name: "divisionId",
      title: "Division",
      type: "string",
      options: {
        list: [
          { title: "Interior Design", value: "interior-design" },
          { title: "Architecture", value: "architecture" },
          { title: "Construction", value: "construction" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Subpage Slug",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "title",
      title: "Service Title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "subtitle",
      title: "Lead Subtitle",
      type: "text",
      rows: 2,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "overview",
      title: "Editorial Overview",
      type: "text",
      rows: 4,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "faqs",
      title: "Service FAQs",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({
              name: "question",
              title: "Question",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "answer",
              title: "Answer",
              type: "text",
              rows: 3,
              validation: (rule) => rule.required(),
            }),
          ],
        }),
      ],
    }),
  ],
});
