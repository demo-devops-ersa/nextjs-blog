import { NextRequest, NextResponse } from "next/server";
import { apiFetch } from "@/lib/api";
import { logError, logInfo } from "@/lib/logger";

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await req.json();
    const adminKey = req.headers.get("x-admin-key") || undefined;
    const res = await apiFetch(
      `/api/posts/${encodeURIComponent(id)}`,
      { method: "PUT", body: JSON.stringify(body) },
      adminKey
    );
    const data = await res.json();
    if (!res.ok) return NextResponse.json(data, { status: res.status });
    logInfo("update_article", { id });
    return NextResponse.json(data);
  } catch (error) {
    logError("update_article_failed", error);
    return NextResponse.json({ error: "Failed to update article" }, { status: 502 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const adminKey = req.headers.get("x-admin-key") || undefined;
    const res = await apiFetch(
      `/api/posts/${encodeURIComponent(id)}`,
      { method: "DELETE" },
      adminKey
    );
    const data = await res.json();
    if (!res.ok) return NextResponse.json(data, { status: res.status });
    logInfo("delete_article", { id });
    return NextResponse.json(data);
  } catch (error) {
    logError("delete_article_failed", error);
    return NextResponse.json({ error: "Failed to delete article" }, { status: 502 });
  }
}
