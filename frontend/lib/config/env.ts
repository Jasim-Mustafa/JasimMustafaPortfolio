import { parseBoolean, parseUrl } from "@/lib/validations/common";

const DEFAULT_SITE_URL = "http://localhost:3000";
const DEFAULT_API_BASE_URL = "http://localhost:4000/api/v1";

function readEnv(name: string) {
  const value = process.env[name];

  return typeof value === "string" ? value.trim() : "";
}

export const frontendEnv = {
  siteUrl: parseUrl(readEnv("NEXT_PUBLIC_SITE_URL"), DEFAULT_SITE_URL),
  apiBaseUrl: parseUrl(
    readEnv("NEXT_PUBLIC_API_BASE_URL"),
    DEFAULT_API_BASE_URL,
  ),
  enableAiDemos: parseBoolean(readEnv("NEXT_PUBLIC_ENABLE_AI_DEMOS"), true),
} as const;