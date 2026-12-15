import { defineArrayMember, defineField, defineType } from "sanity";
import { buildVerifiedImageField } from "@/sanity/schemas/imageField";

export const insightArticleSchema = defineType({
  name: "insightArticle",
  title: "Insights Articles",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Article Title",
      type: "string",
      validation: (rule) => rule.required().min(8),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "publishedAt",
      title: "Publication Date",
      type: "datetime",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "excerpt",
      title: "Editorial Excerpt",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required().min(30),
    }),
    buildVerifiedImageField("coverImage", "Cover Photograph", true),
    defineField({
      name: "sections",
      title: "Article Sections",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({
              name: "id",
              title: "Anchor ID",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "heading",
              title: "Section Heading",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "body",
              title: "Section Prose",
              type: "text",
              rows: 6,
              validation: (rule) => rule.required().min(40),
            }),
          ],
        }),
      ],
      validation: (rule) => rule.required().min(1),
    }),
  ],
});
