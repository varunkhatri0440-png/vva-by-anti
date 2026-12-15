import { defineField } from "sanity";

export function buildVerifiedImageField(
  name: string,
  title: string,
  requiredRights = true,
) {
  return defineField({
    name,
    title,
    type: "image",
    options: { hotspot: true },
    fields: [
      defineField({
        name: "alt",
        title: "Alternative Text",
        type: "string",
        description: "Describe what appears in the photograph for accessibility.",
        validation: (rule) => rule.required().min(8),
      }),
      defineField({
        name: "caption",
        title: "Caption",
        type: "string",
      }),
      defineField({
        name: "usageRightsConfirmed",
        title: "Photography Rights Confirmed",
        type: "boolean",
        initialValue: false,
        description:
          "Confirm VVA holds written permission/ownership to publish this visual.",
        validation: requiredRights
          ? (rule) =>
              rule.custom((val) =>
                val === true
                  ? true
                  : "Rights confirmation must be ticked before publishing.",
              )
          : undefined,
      }),
    ],
  });
}
