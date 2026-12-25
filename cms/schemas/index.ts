import { experienceSchema } from "./experience";
import { noteSchema } from "./note";
import { projectSchema } from "./project";
import { siteSettingsSchema } from "./site-settings";
import { skillGroupSchema } from "./skill-group";

export const schemaTypes = [
  siteSettingsSchema,
  projectSchema,
  experienceSchema,
  skillGroupSchema,
  noteSchema,
];
