import { NextResponse } from "next/server";
import { apiFetch } from "@/lib/api";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const res = await apiFetch("/api/admin/status");
    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch {
    return NextResponse.json({ error: "Failed to reach golang-blog-api" }, { status: 502 });
  }
}
