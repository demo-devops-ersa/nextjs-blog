import { NextRequest, NextResponse } from "next/server";
import { apiFetch } from "@/lib/api";

export async function POST(req: NextRequest) {
  try {
    const adminKey = req.headers.get("x-admin-key") || undefined;
    const res = await apiFetch("/api/admin/migrate", { method: "POST" }, adminKey);
    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch {
    return NextResponse.json({ error: "Failed to reach golang-blog-api" }, { status: 502 });
  }
}
