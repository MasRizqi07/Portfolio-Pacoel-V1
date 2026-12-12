import { defineCliConfig } from "sanity/cli";
import { getStudioConfiguration } from "./configuration";

const { projectId, dataset } = getStudioConfiguration(process.env);

export default defineCliConfig({
  api: { projectId, dataset },
});
