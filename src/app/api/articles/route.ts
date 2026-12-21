import { NextRequest, NextResponse } from "next/server";
import { apiFetch } from "@/lib/api";
import { logError, logInfo } from "@/lib/logger";

export async function GET() {
  try {
    const res = await apiFetch("/api/posts");
    const data = await res.json();
    if (!res.ok) {
      return NextResponse.json(data, { status: res.status });
    }
    logInfo("list_articles", { count: Array.isArray(data) ? data.length : 0 });
    return NextResponse.json(data);
  } catch (error) {
    logError("list_articles_failed", error);
    return NextResponse.json({ error: "Failed to reach golang-blog-api" }, { status: 502 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const adminKey = req.headers.get("x-admin-key") || undefined;
    const res = await apiFetch(
      "/api/posts",
      {
        method: "POST",
        body: JSON.stringify(body),
      },
      adminKey
    );
    const data = await res.json();
    if (!res.ok) {
      return NextResponse.json(data, { status: res.status });
    }
    logInfo("create_article", { id: data.id, title: data.title });
    return NextResponse.json(data, { status: 201 });
  } catch (error) {
    logError("create_article_failed", error);
    return NextResponse.json({ error: "Failed to create article via API" }, { status: 502 });
  }
}
