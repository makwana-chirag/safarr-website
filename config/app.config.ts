import { useLoaderData } from "@remix-run/react";

export interface AppConfig {
  appBaseUrl: string;
  apiBaseUrl: string;
  publicKey: string;
  isProduction: string;
  sentryDsn: string;
  gTag: string;
  gtmId: string;
}

export function useConfig(): AppConfig {
  const config = useLoaderData<AppConfig>();

  return config;
}
