import { useQuery } from "@tanstack/react-query";
import { defaultPortfolioContent } from "@/content/portfolio-defaults";
import { sanityConfig, sanityConfigurationError } from "./sanity-client";
import type { PortfolioContent } from "./content-types";

type PortfolioContentState =
  | { status: "unconfigured"; data: PortfolioContent }
  | { status: "loading"; data: PortfolioContent }
  | { status: "ready"; data: PortfolioContent }
  | { status: "error"; data: PortfolioContent; error: Error };

export const usePortfolioContent = (): PortfolioContentState => {
  const query = useQuery({
    queryKey: ["portfolio-content"],
    queryFn: async () => {
      const { fetchPortfolioContent } = await import("./portfolio-query");
      return fetchPortfolioContent();
    },
    enabled: Boolean(sanityConfig),
    staleTime: 60_000,
    retry: 1,
  });

  if (sanityConfigurationError) {
    return { status: "error", data: defaultPortfolioContent, error: sanityConfigurationError };
  }
  if (!sanityConfig) {
    return { status: "unconfigured", data: defaultPortfolioContent };
  }
  if (query.isError) {
    return {
      status: "error",
      data: query.data ?? defaultPortfolioContent,
      error: query.error,
    };
  }
  if (query.isPending) {
    return { status: "loading", data: defaultPortfolioContent };
  }

  return { status: "ready", data: query.data };
};
