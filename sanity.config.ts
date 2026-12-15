import { defineConfig } from "sanity";
import { schemaTypes } from "@/sanity/schemas";

const projectId = process.env.CMS_PROJECT_ID || "vva-unconfigured";
const dataset = process.env.CMS_DATASET || "production";

export default defineConfig({
  name: "vva-studio",
  title: "VVA Interiors & Architects Studio",
  projectId,
  dataset,
  schema: {
    types: schemaTypes,
  },
});
