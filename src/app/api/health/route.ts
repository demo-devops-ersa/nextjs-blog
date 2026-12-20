import { NextResponse } from "next/server";
import { pool } from "@/lib/db";
import { logError } from "@/lib/logger";

export async function GET() {
  try {
    await pool.query("SELECT 1");
    return NextResponse.json({ status: "healthy", postgres: "ok" });
  } catch (error) {
    logError("healthcheck_failed", error);
    return NextResponse.json({ status: "unhealthy", postgres: "error" }, { status: 503 });
  }
}
