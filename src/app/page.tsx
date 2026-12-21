import Link from "next/link";
import { fetchAdminStatusSafe, fetchPostsSafe } from "@/lib/api";
import { getAppConfig } from "@/lib/config";
import { AdminControls } from "@/components/AdminControls";
import { ArticleForm } from "@/components/ArticleForm";
import { PostActions } from "@/components/PostActions";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const cfg = getAppConfig();
  const [adminStatus, postsResult] = await Promise.all([
    fetchAdminStatusSafe(),
    fetchPostsSafe(),
  ]);

  return (
    <main>
      <header style={{ marginBottom: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "1rem" }}>
        <div>
          <h1 style={{ marginBottom: "0.25rem" }}>
            Next.js Blog CMS{" "}
            <span style={{ fontSize: "0.8rem", padding: "0.15rem 0.5rem", background: "#e2e8f0", borderRadius: "999px", verticalAlign: "middle" }}>
              {cfg.appEnv}
            </span>
          </h1>
          <p style={{ color: "#475569", margin: 0, fontSize: "0.9rem" }}>
            API: <code>{cfg.publicApiUrl}</code>
          </p>
        </div>
        <a
          href={cfg.blogUrl}
          target="_blank"
          rel="noreferrer"
          style={{
            padding: "0.5rem 0.9rem",
            background: "#eff6ff",
            color: "#1d4ed8",
            border: "1px solid #bfdbfe",
            borderRadius: "6px",
            textDecoration: "none",
            fontSize: "0.875rem",
            fontWeight: 500,
          }}
        >
          Open Public Blog &rarr;
        </a>
      </header>

      <AdminControls initialStatus={adminStatus} />

      <ArticleForm />

      {postsResult.error && (
        <p style={{ color: "#991b1b", background: "#fee2e2", padding: "0.75rem", borderRadius: "6px", marginBottom: "1rem" }}>
          {postsResult.error}
          {postsResult.notMigrated && " Click 'Run Migration' above to initialize the database."}
        </p>
      )}

      <section style={{ display: "grid", gap: "1rem" }}>
        {postsResult.posts.length === 0 && !postsResult.error && (
          <p style={{ color: "#64748b" }}>
            No posts yet. Publish one above or click &ldquo;Run Seeder&rdquo; to insert sample posts.
          </p>
        )}
        {postsResult.posts.map((article) => (
          <article
            key={article.id}
            style={{
              padding: "1rem",
              border: "1px solid #e2e8f0",
              borderRadius: "8px",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "0.75rem" }}>
              <h2 style={{ margin: "0 0 0.25rem" }}>
                <Link href={`/articles/${article.id}`} style={{ color: "#2563eb", textDecoration: "none" }}>
                  {article.title}
                </Link>
              </h2>
              <PostActions postId={article.id} />
            </div>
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
