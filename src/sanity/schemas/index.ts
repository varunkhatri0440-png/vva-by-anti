import { cityPageSchema } from "@/sanity/schemas/cityPage";
import { enquirySchema } from "@/sanity/schemas/enquiry";
import { insightArticleSchema } from "@/sanity/schemas/insightArticle";
import { projectSchema } from "@/sanity/schemas/project";
import { servicePageSchema } from "@/sanity/schemas/servicePage";
import { siteSettingsSchema } from "@/sanity/schemas/siteSettings";
import { teamMemberSchema } from "@/sanity/schemas/teamMember";
import { testimonialSchema } from "@/sanity/schemas/testimonial";

export const schemaTypes = [
  projectSchema,
  servicePageSchema,
  testimonialSchema,
  insightArticleSchema,
  cityPageSchema,
  teamMemberSchema,
  siteSettingsSchema,
  enquirySchema,
];
