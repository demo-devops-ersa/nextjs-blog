import Link from "next/link";
import { Article, ensureSchema, pool } from "@/lib/db";
import { ArticleForm } from "@/components/ArticleForm";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  await ensureSchema();
  const { rows: articles } = await pool.query<Article>(
    "SELECT id, title, content, author, created_at FROM articles ORDER BY created_at DESC"
  );

  return (
    <main>
      <header style={{ marginBottom: "2rem" }}>
        <h1 style={{ marginBottom: "0.25rem" }}>Next.js Fullstack Blog</h1>
        <p style={{ color: "#475569", margin: 0 }}>
          Powered by Next.js App Router + PostgreSQL
        </p>
      </header>

      <ArticleForm />

      <section style={{ display: "grid", gap: "1rem" }}>
        {articles.map((article) => (
          <article
            key={article.id}
            style={{
              padding: "1rem",
              border: "1px solid #e2e8f0",
              borderRadius: "8px",
            }}
          >
            <h2 style={{ margin: "0 0 0.25rem" }}>
              <Link href={`/articles/${article.id}`} style={{ color: "#2563eb", textDecoration: "none" }}>
                {article.title}
              </Link>
            </h2>
            <small style={{ color: "#64748b" }}>
              By {article.author} &middot; {new Date(article.created_at).toLocaleDateString()}
            </small>
            <p style={{ marginBottom: 0 }}>{article.content.slice(0, 160)}...</p>
          </article>
        ))}
      </section>
    </main>
  );
}
