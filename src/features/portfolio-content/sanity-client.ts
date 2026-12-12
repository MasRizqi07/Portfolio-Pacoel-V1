export interface PublicSanityEnvironment {
  readonly VITE_SANITY_PROJECT_ID?: string;
  readonly VITE_SANITY_DATASET?: string;
}

export interface PublicSanityConfig {
  projectId: string;
  dataset: string;
}

export const getSanityConfig = (
  environment: PublicSanityEnvironment = import.meta.env,
): PublicSanityConfig | null => {
  const projectId = environment.VITE_SANITY_PROJECT_ID?.trim();
  const dataset = environment.VITE_SANITY_DATASET?.trim();

  if (!projectId && !dataset) return null;
  if (!projectId || !dataset) {
    throw new Error("Sanity public reads require both VITE_SANITY_PROJECT_ID and VITE_SANITY_DATASET.");
  }
  if (!/^[a-z0-9]+$/i.test(projectId) || !/^[a-z0-9_-]+$/i.test(dataset)) {
    throw new Error("Invalid Sanity project ID or dataset. Use the identifiers shown in Sanity Manage.");
  }

  return { projectId, dataset };
};

const publicConfigResult = (() => {
  try {
    return { config: getSanityConfig(), error: null };
  } catch (error) {
    if (error instanceof Error) return { config: null, error };
    throw error;
  }
})();

export const sanityConfigurationError = publicConfigResult.error;
export const sanityConfig = publicConfigResult.config;
