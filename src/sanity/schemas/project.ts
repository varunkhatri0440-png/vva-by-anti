import { defineArrayMember, defineField, defineType } from "sanity";
import { buildVerifiedImageField } from "@/sanity/schemas/imageField";

export const projectSchema = defineType({
  name: "project",
  title: "Projects",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Project Title",
      type: "string",
      validation: (rule) => rule.required().min(3),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "archived",
      title: "Archived (Archive Never Delete)",
      type: "boolean",
      initialValue: false,
      description:
        "Hide this commission from public listings without deleting historical records.",
    }),
    defineField({
      name: "featured",
      title: "Feature on Home",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "category",
      title: "Primary Division Category",
      type: "string",
      options: {
        list: [
          { title: "Interior Design", value: "interior-design" },
          { title: "Architecture", value: "architecture" },
          { title: "Construction", value: "construction" },
          { title: "Turnkey", value: "turnkey" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "propertyType",
      title: "Property Type",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "city",
      title: "City",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "state",
      title: "State",
      type: "string",
    }),
    defineField({
      name: "areaDisplay",
      title: "Area Display (e.g., 4,200 sq ft)",
      type: "string",
    }),
    defineField({
      name: "year",
      title: "Completion Year",
      type: "string",
    }),
    defineField({
      name: "summary",
      title: "Editorial Summary",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required().min(30),
    }),
    defineField({
      name: "clientBrief",
      title: "Client Brief (Only include with explicit permission)",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "concept",
      title: "Design & Architectural Concept",
      type: "text",
      rows: 5,
      validation: (rule) => rule.required().min(40),
    }),
    defineField({
      name: "scopeDelivered",
      title: "Scope Delivered",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      validation: (rule) => rule.required().min(1),
    }),
    buildVerifiedImageField("heroImage", "Hero Photograph", true),
    defineField({
      name: "gallery",
      title: "Project Gallery",
      type: "array",
      of: [
        defineArrayMember({
          name: "galleryImage",
          title: "Verified Project Image",
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "alt",
              title: "Alternative Text",
              type: "string",
              validation: (rule) => rule.required().min(8),
            }),
            defineField({
              name: "caption",
              title: "Caption",
              type: "string",
            }),
            defineField({
              name: "usageRightsConfirmed",
              title: "Usage Rights Confirmed",
              type: "boolean",
              initialValue: false,
            }),
          ],
        }),
      ],
      validation: (rule) =>
        rule.custom((items) => {
          const list = Array.isArray(items)
            ? (items as Array<{ usageRightsConfirmed?: boolean }>)
            : [];
          const hasConfirmed = list.some((item) => item?.usageRightsConfirmed === true);
          return hasConfirmed
            ? true
            : "At least one gallery photograph must have Usage Rights Confirmed checked.";
        }),
    }),
    defineField({
      name: "floorPlans",
      title: "Plans & Elevations",
      type: "array",
      of: [
        defineArrayMember({
          name: "planAsset",
          title: "Plan Image",
          type: "image",
          fields: [
            defineField({
              name: "alt",
              title: "Alternative Text",
              type: "string",
              validation: (rule) => rule.required().min(6),
            }),
            defineField({
              name: "usageRightsConfirmed",
              title: "Usage Rights Confirmed",
              type: "boolean",
              initialValue: false,
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: "materialsPalette",
      title: "Materials & Palette",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({
              name: "name",
              title: "Material Name",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "application",
              title: "Application Note",
              type: "string",
              validation: (rule) => rule.required(),
            }),
          ],
        }),
      ],
    }),
  ],
});
