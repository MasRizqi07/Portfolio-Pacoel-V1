import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { getStudioConfiguration } from "./configuration";
import { schemaTypes } from "./schemas";

const { projectId, dataset } = getStudioConfiguration(process.env);

export default defineConfig({
  name: "portfolio",
  title: "Pacoel.dev Portfolio",
  projectId,
  dataset,
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Portfolio content")
          .items([
            S.listItem()
              .title("Site settings")
              .id("siteSettings")
              .child(
                S.document()
                  .schemaType("siteSettings")
                  .documentId("siteSettings"),
              ),
            S.divider(),
            S.documentTypeListItem("project").title("Projects"),
            S.documentTypeListItem("experience").title("Experience"),
            S.documentTypeListItem("skillGroup").title("Skill groups"),
            S.documentTypeListItem("note").title("Engineering notes"),
          ]),
    }),
  ],
  schema: { types: schemaTypes },
});
