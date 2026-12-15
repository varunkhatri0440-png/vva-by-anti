import { isValidPhoneNumber } from "libphonenumber-js";
import { z } from "zod";

export const DIVISION_OPTIONS = [
  { value: "interior-design", label: "Interior Design" },
  { value: "architecture", label: "Architecture" },
  { value: "construction", label: "Construction" },
  { value: "integrated", label: "Integrated Design & Build" },
] as const;

export const PROPERTY_TYPES = [
  "Private Residence / Villa",
  "Apartment / Penthouse",
  "Commercial / Executive Office",
  "Retail / Hospitality Space",
  "Residential Plot / New Build",
  "Renovation & Civil Works",
] as const;

export const ENQUIRY_MIN_FILL_MS = 500;

export const enquirySchema = z
  .object({
    formType: z.enum(["quick", "brief"]),
    name: z
      .string()
      .trim()
      .min(2, "Please enter your full name (at least 2 characters).")
      .max(120, "Name is too long."),
    email: z.string().trim().email("Please enter a valid email address."),
    phone: z
      .string()
      .trim()
      .refine(
        (value) => isValidPhoneNumber(value, "IN"),
        "Please enter a valid phone number (e.g., +91 98765 43210).",
      ),
    city: z
      .string()
      .trim()
      .min(2, "Please mention your project city.")
      .max(80, "City name is too long."),
    division: z.enum(["interior-design", "architecture", "construction", "integrated"]),
    propertyType: z.string().trim().optional(),
    approxAreaSqFt: z.string().trim().max(40).optional(),
    timelineNote: z.string().trim().max(120).optional(),
    message: z
      .string()
      .trim()
      .min(10, "Please share a few lines about your project requirements.")
      .max(3000, "Message exceeds 3,000 characters."),
    websiteUrl: z.string().max(200).optional(),
    startedAt: z.number().finite().positive(),
    turnstileToken: z.string().optional(),
    sourceUrl: z.string().max(500).optional(),
    utmSource: z.string().max(120).optional(),
    utmMedium: z.string().max(120).optional(),
    utmCampaign: z.string().max(120).optional(),
  })
  .superRefine((data, ctx) => {
    if (
      data.formType === "brief" &&
      (!data.propertyType || data.propertyType.trim().length < 2)
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Please select a property typology.",
        path: ["propertyType"],
      });
    }
  });

export type EnquiryInput = z.infer<typeof enquirySchema>;
