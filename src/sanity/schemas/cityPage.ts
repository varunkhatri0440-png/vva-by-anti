import { defineArrayMember, defineField, defineType } from "sanity";

export const cityPageSchema = defineType({
  name: "cityPage",
  title: "City Pages (Genuinely Served Only)",
  type: "document",
  fields: [
    defineField({
      name: "city",
      title: "City Name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "URL Slug (e.g., mumbai)",
      type: "slug",
      options: { source: "city", maxLength: 64 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "genuinelyServed",
      title: "Genuinely Served Region Confirmed",
      type: "boolean",
      initialValue: false,
      description:
        "Enable only when VVA actively accepts and supports projects in this city.",
    }),
    defineField({
      name: "headline",
      title: "City Specific Headline",
      type: "string",
      validation: (rule) => rule.required().min(12),
    }),
    defineField({
      name: "localContext",
      title: "Local Built Typology & Site Context",
      type: "text",
      rows: 4,
      description: "Must be uniquely written for this city — never template copy.",
      validation: (rule) => rule.required().min(60),
    }),
    defineField({
      name: "climaticConsiderations",
      title: "Regional Climate & Material Response",
      type: "text",
      rows: 4,
      validation: (rule) => rule.required().min(60),
    }),
    defineField({
      name: "serviceFocus",
      title: "Division Focus in This Region",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required().min(40),
    }),
    defineField({
      name: "uniqueNarrative",
      title: "Architectural & Execution Notes for City Clients",
      type: "text",
      rows: 5,
      validation: (rule) => rule.required().min(80),
    }),
    defineField({
      name: "faqs",
      title: "City Specific FAQs",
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
              validation: (rule) => rule.required().min(20),
            }),
          ],
        }),
      ],
      validation: (rule) => rule.required().min(2),
    }),
  ],
});
