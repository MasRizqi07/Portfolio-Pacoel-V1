import type { SchemaTypeDefinition } from "sanity";
import { experienceSchema } from "./experience";
import { projectSchema } from "./project";
import { siteSettingsSchema } from "./site-settings";
import { skillGroupSchema } from "./skill-group";

export const schemaTypes: SchemaTypeDefinition[] = [
  siteSettingsSchema,
  projectSchema,
  experienceSchema,
  skillGroupSchema,
];
