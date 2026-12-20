import { NextRequest, NextResponse } from "next/server";
import { ensureSchema, pool } from "@/lib/db";
import { logError, logInfo } from "@/lib/logger";

export async function GET() {
  try {
    await ensureSchema();
    const { rows } = await pool.query(
      "SELECT id, title, content, author, created_at FROM articles ORDER BY created_at DESC"
    );
    logInfo("list_articles", { count: rows.length });
    return NextResponse.json(rows);
  } catch (error) {
    logError("list_articles_failed", error);
    return NextResponse.json({ error: "Failed to fetch articles" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await ensureSchema();
    const body = await req.json();
    const title = String(body.title ?? "").trim();
    const content = String(body.content ?? "").trim();
    const author = String(body.author ?? "Anonymous").trim() || "Anonymous";

    if (!title || !content) {
      return NextResponse.json({ error: "title and content are required" }, { status: 400 });
    }

    const { rows } = await pool.query(
      "INSERT INTO articles (title, content, author) VALUES ($1, $2, $3) RETURNING id, title, content, author, created_at",
      [title, content, author]
    );
    logInfo("create_article", { id: rows[0].id, title });
    return NextResponse.json(rows[0], { status: 201 });
  } catch (error) {
    logError("create_article_failed", error);
    return NextResponse.json({ error: "Failed to create article" }, { status: 500 });
  }
}
