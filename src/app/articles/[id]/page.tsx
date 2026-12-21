import Link from "next/link";
import { notFound } from "next/navigation";
import { fetchPostDetailSafe } from "@/lib/api";

export const dynamic = "force-dynamic";

export default async function ArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id: rawId } = await params;
  const id = Number(rawId);
  if (!Number.isInteger(id)) notFound();

  const detail = await fetchPostDetailSafe(id);
  if (!detail) notFound();

  const { post, views, comments } = detail;

  return (
    <main>
      <Link href="/" style={{ color: "#2563eb", textDecoration: "none" }}>
        &larr; Back to CMS
      </Link>
      <h1 style={{ marginBottom: "0.25rem" }}>{post.title}</h1>
      <p style={{ color: "#64748b", marginTop: 0 }}>
        By {post.author} &middot; {new Date(post.created_at).toLocaleString()} &middot; Views: <strong>{views}</strong>
      </p>
      <div style={{ whiteSpace: "pre-wrap", marginTop: "1.5rem" }}>{post.content}</div>

      <hr style={{ margin: "2rem 0" }} />
      <section>
        <h3>Comments ({comments.length})</h3>
        {comments.length === 0 ? (
          <p style={{ color: "#64748b" }}>No comments yet.</p>
        ) : (
          comments.map((c) => (
            <div key={c.id} style={{ padding: "0.5rem 0", borderTop: "1px solid #e2e8f0" }}>
              <strong>{c.author}</strong>: {c.body}
            </div>
          ))
        )}
      </section>
    </main>
  );
}
