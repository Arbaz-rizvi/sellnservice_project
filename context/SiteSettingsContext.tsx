"use client";

import { SiteSettings } from "@/app/states/siteSettingsState";
import React, { createContext, useContext, ReactNode } from "react";
import useSWR from "swr";

const API_DOMAIN =
  process.env.NEXT_PUBLIC_API_URL ||
  "https://admin.sellnservice.com/api/v1";

/**
 * Normalize API response into a single object
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const normalizeResponse = (data: any): SiteSettings | undefined => {
  if (!data) return undefined;

  if (Array.isArray(data)) return data[0];

  if (Array.isArray(data?.results)) return data.results[0];

  if (Array.isArray(data?.data)) return data.data[0];

  return data;
};

/**
 * Generic fetcher
 */
const fetcher = async (url: string): Promise<SiteSettings | undefined> => {
  const res = await fetch(url);

  if (!res.ok) {
    if (res.status >= 500) return undefined; // fail silently for server errors
    throw new Error("Failed to fetch site settings");
  }

  const json = await res.json();
  return normalizeResponse(json);
};

interface SiteSettingsContextType {
  settings?: SiteSettings;
  isLoading: boolean;
  error: Error | null;
  mutate: () => void;
}

const SiteSettingsContext = createContext<SiteSettingsContextType | null>(null);

export function SiteSettingsProvider({ children }: { children: ReactNode }) {
  // const { data, error, isLoading, mutate } = useSWR(
  //   `${API_DOMAIN}/fixtures/misc_data/`,
  //   fetcher,
  //   {
  //     refreshInterval: 30000,
  //     revalidateOnFocus: true,
  //     revalidateOnReconnect: true,
  //     dedupingInterval: 5000,
  //   }
  // );
  const { data, error, isLoading, mutate } = useSWR(
    `${API_DOMAIN}/fixtures/misc_data/`,
    fetcher
  );

  return (
    <SiteSettingsContext.Provider
      value={{
        settings: data,
        isLoading,
        error: error ?? null,
        mutate,
      }}
    >
      {children}
    </SiteSettingsContext.Provider>
  );
}

export function useSiteSettings() {
  const context = useContext(SiteSettingsContext);

  if (!context) {
    throw new Error(
      "useSiteSettings must be used within SiteSettingsProvider"
    );
  }

  return context;
}