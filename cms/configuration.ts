export interface StudioEnvironment {
  SANITY_STUDIO_PROJECT_ID?: string;
  SANITY_STUDIO_DATASET?: string;
}

export interface StudioConfiguration {
  projectId: string;
  dataset: string;
}

export const getStudioConfiguration = (
  environment: StudioEnvironment,
): StudioConfiguration => {
  const projectId = environment.SANITY_STUDIO_PROJECT_ID?.trim();
  const dataset = environment.SANITY_STUDIO_DATASET?.trim();

  if (!projectId || !dataset) {
    throw new Error(
      "Sanity Studio requires SANITY_STUDIO_PROJECT_ID and SANITY_STUDIO_DATASET. Copy cms/.env.example and provide owner-managed values.",
    );
  }
  if (!/^[a-z0-9]+$/i.test(projectId) || !/^[a-z0-9_-]+$/i.test(dataset)) {
    throw new Error("Invalid Sanity Studio project ID or dataset format.");
  }

  return { projectId, dataset };
};
