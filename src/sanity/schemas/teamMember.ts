import { defineField, defineType } from "sanity";
import { buildVerifiedImageField } from "@/sanity/schemas/imageField";

export const teamMemberSchema = defineType({
  name: "teamMember",
  title: "Leadership & Studio Team",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Full Name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "role",
      title: "Title / Qualification",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "division",
      title: "Practice Division",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "bio",
      title: "Approved Biography",
      type: "text",
      rows: 4,
      validation: (rule) => rule.required().min(30),
    }),
    defineField({
      name: "orderRank",
      title: "Display Order",
      type: "number",
      initialValue: 10,
    }),
    buildVerifiedImageField("portrait", "Studio Portrait", true),
  ],
});
