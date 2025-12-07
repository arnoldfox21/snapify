"use client";

import { createContext, useContext, ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { API_URLS } from "@/lib/constants";

interface SiteSettings {
  site_name?: string;
  maintenance_mode?: boolean;
}

interface Features {
  enable_news?: boolean;
}

interface ConfigData {
  site_settings?: SiteSettings;
  features?: Features;
  [key: string]: any;
}

interface ConfigContextType {
  config: ConfigData;
  texts: Record<string, string>;
  isLoading: boolean;
  error: unknown;
}

const ConfigContext = createContext<ConfigContextType | undefined>(undefined);

export function ConfigProvider({ children }: { children: ReactNode }) {
  const { data, isLoading, error } = useQuery({
    queryKey: ["public-config"],
    queryFn: async () => {
      const response = await axios.get(`${API_URLS.default}/api/config/public`);
      return response.data;
    },
    staleTime: Infinity, // Fetch once and cache indefinitely (until reload)
    gcTime: Infinity,    // Keep in cache
    refetchOnWindowFocus: false,
    refetchOnMount: false,
  });

  const value = {
    config: data?.config || {},
    texts: data?.texts || {},
    isLoading,
    error,
  };

  return (
    <ConfigContext.Provider value={value}>
      {children}
    </ConfigContext.Provider>
  );
}

export function useConfig() {
  const context = useContext(ConfigContext);
  if (context === undefined) {
    throw new Error("useConfig must be used within a ConfigProvider");
  }
  return context;
}
