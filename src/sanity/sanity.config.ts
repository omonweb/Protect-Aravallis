import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./schemaTypes";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "mock-project-id";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-01-01";

export default defineConfig({
  basePath: "/studio",
  name: "save-aravalli-studio",
  title: "Save Aravalli Studio",
  projectId,
  dataset,
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Content")
          .items([
            S.listItem()
              .title("Site Settings")
              .id("siteSettings")
              .child(
                S.document()
                  .schemaType("siteSettings")
                  .documentId("siteSettings")
              ),
            S.documentTypeListItem("partnerNgo").title("Partner NGOs"),
            S.documentTypeListItem("officialLetter").title("Official Letters"),
            S.documentTypeListItem("supporterDirectory").title("Endorsees / Supporters List"),
            S.documentTypeListItem("citizenVideo").title("Citizen Videos"),
            S.documentTypeListItem("demoVideo").title("Demo Videos"),
            S.documentTypeListItem("samplePoster").title("Sample Posters"),
            S.documentTypeListItem("region").title("Regions"),
          ]),
    }),
    ...(process.env.NODE_ENV !== "production"
      ? [visionTool({ defaultApiVersion: apiVersion })]
      : []),
  ],
  schema: {
    types: schemaTypes,
  },
});
