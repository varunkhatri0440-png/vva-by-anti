import { defineField, defineType } from "sanity";

export const siteSettingsSchema = defineType({
  name: "siteSettings",
  title: "Studio Site Settings",
  type: "document",
  fields: [
    defineField({
      name: "phone",
      title: "Primary Studio Phone",
      type: "string",
    }),
    defineField({
      name: "email",
      title: "Enquiry Email Address",
      type: "string",
    }),
    defineField({
      name: "whatsappUrl",
      title: "WhatsApp Consultation Link",
      type: "url",
    }),
    defineField({
      name: "officeAddress",
      title: "Verified Studio Address",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "instagramUrl",
      title: "Instagram Profile URL",
      type: "url",
    }),
    defineField({
      name: "linkedinUrl",
      title: "LinkedIn Profile URL",
      type: "url",
    }),
  ],
});
