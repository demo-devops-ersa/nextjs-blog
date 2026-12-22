export interface AppConfig {
  appEnv: string;
  apiBaseUrl: string;
  publicApiUrl: string;
  blogUrl: string;
  cmsUrl: string;
  adminApiKey: string;
}

export function normalizeEnv(raw?: string): string {
  const val = (raw ?? "").trim().toLowerCase();
  if (val === "development" || val === "dev") return "dev";
  if (val === "testing" || val === "test") return "test";
  if (val === "production" || val === "prod") return "prod";
  return "local";
}

function stripTrailingSlashes(url: string): string {
  let end = url.length;
  while (end > 0 && url[end - 1] === "/") {
    end--;
  }
  return url.slice(0, end);
}

export function getAppConfig(): AppConfig {
  const appEnv = normalizeEnv(process.env.APP_ENV);
  const isRemoteEnv = appEnv === "dev" || appEnv === "test";

  const apiBaseUrl =
    process.env.API_BASE_URL?.trim() ||
    (isRemoteEnv ? `https://${appEnv}-api.exportweb.app` : "http://localhost:8080");

  const publicApiUrl =
    process.env.PUBLIC_API_URL?.trim() ||
    (isRemoteEnv ? `https://${appEnv}-api.exportweb.app` : apiBaseUrl);

  const blogUrl =
    process.env.BLOG_URL?.trim() ||
    (isRemoteEnv ? `https://${appEnv}-blog.exportweb.app` : "http://localhost:8081");

  const cmsUrl =
    process.env.CMS_URL?.trim() ||
    (isRemoteEnv ? `https://${appEnv}-cms.exportweb.app` : "http://localhost:3000");

  return {
    appEnv,
    apiBaseUrl: stripTrailingSlashes(apiBaseUrl),
    publicApiUrl: stripTrailingSlashes(publicApiUrl),
    blogUrl: stripTrailingSlashes(blogUrl),
    cmsUrl: stripTrailingSlashes(cmsUrl),
    adminApiKey: process.env.ADMIN_API_KEY?.trim() || "",
  };
}
