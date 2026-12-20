import Link from "next/link";
import { notFound } from "next/navigation";
import { Article, ensureSchema, pool } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function ArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id: rawId } = await params;
  const id = Number(rawId);
  if (!Number.isInteger(id)) notFound();

  await ensureSchema();
  const { rows } = await pool.query<Article>(
    "SELECT id, title, content, author, created_at FROM articles WHERE id = $1",
    [id]
  );
  const article = rows[0];
  if (!article) notFound();

  return (
    <main>
      <Link href="/" style={{ color: "#2563eb", textDecoration: "none" }}>
        &larr; Back to all articles
      </Link>
      <h1 style={{ marginBottom: "0.25rem" }}>{article.title}</h1>
      <p style={{ color: "#64748b", marginTop: 0 }}>
        By {article.author} &middot; {new Date(article.created_at).toLocaleString()}
      </p>
      <div style={{ whiteSpace: "pre-wrap", marginTop: "1.5rem" }}>{article.content}</div>
    </main>
  );
}
