import { defineField, defineType } from "sanity";

export const enquirySchema = defineType({
  name: "enquiry",
  title: "Client Enquiries (Audit Log)",
  type: "document",
  readOnly: true,
  fields: [
    defineField({ name: "submittedAt", title: "Submitted At", type: "datetime" }),
    defineField({ name: "formType", title: "Form Type", type: "string" }),
    defineField({ name: "name", title: "Name", type: "string" }),
    defineField({ name: "email", title: "Email", type: "string" }),
    defineField({ name: "phone", title: "Phone", type: "string" }),
    defineField({ name: "city", title: "City", type: "string" }),
    defineField({ name: "division", title: "Division", type: "string" }),
    defineField({ name: "propertyType", title: "Property Type", type: "string" }),
    defineField({ name: "budgetRange", title: "Investment Indication", type: "string" }),
    defineField({ name: "message", title: "Notes", type: "text" }),
    defineField({ name: "sourceUrl", title: "Source URL", type: "string" }),
  ],
});
