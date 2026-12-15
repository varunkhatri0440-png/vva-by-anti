import { defineField, defineType } from "sanity";

export const testimonialSchema = defineType({
  name: "testimonial",
  title: "Testimonials",
  type: "document",
  fields: [
    defineField({
      name: "quote",
      title: "Verbatim Client Quote",
      type: "text",
      rows: 4,
      validation: (rule) => rule.required().min(20),
    }),
    defineField({
      name: "authorLabel",
      title: "Client Attribution (Approved Form Only)",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "projectType",
      title: "Project Type",
      type: "string",
    }),
    defineField({
      name: "city",
      title: "City",
      type: "string",
    }),
    defineField({
      name: "permissionConfirmed",
      title: "Written Publication Permission Confirmed",
      type: "boolean",
      initialValue: false,
      validation: (rule) =>
        rule.custom((val) =>
          val === true
            ? true
            : "Written client permission confirmation is mandatory before publishing.",
        ),
    }),
  ],
});
