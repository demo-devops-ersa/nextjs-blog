import { NextResponse } from "next/server";
import { getAppConfig } from "@/lib/config";

export const dynamic = "force-dynamic";

export async function GET() {
  const cfg = getAppConfig();
  let apiStatus = "unreachable";

  try {
    const res = await fetch(`${cfg.apiBaseUrl}/health`, {
      cache: "no-store",
      signal: AbortSignal.timeout(2500),
    });
    apiStatus = res.ok ? "ok" : `http_${res.status}`;
  } catch {
    apiStatus = "unreachable";
  }

  return NextResponse.json({
    status: "healthy",
    env: cfg.appEnv,
    api_base_url: cfg.apiBaseUrl,
    api_status: apiStatus,
  });
}
