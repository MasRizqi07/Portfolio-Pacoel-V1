import { useQuery } from "@tanstack/react-query";
import { defaultPortfolioContent } from "@/content/portfolio-defaults";
import { sanityConfig, sanityConfigurationError } from "./sanity-client";
import type { PortfolioContent } from "./content-types";

export type PortfolioContentState =
  | { status: "unconfigured"; data: PortfolioContent; retry?: () => void }
  | { status: "loading"; data: PortfolioContent; retry?: () => void }
  | { status: "ready"; data: PortfolioContent; retry: () => void }
  | { status: "error"; data: PortfolioContent; error: Error; retry?: () => void };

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

  const retry = () => {
    void query.refetch();
  };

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
      retry,
    };
  }
  if (query.isPending) {
    return { status: "loading", data: defaultPortfolioContent, retry };
  }

  return { status: "ready", data: query.data, retry };
};
