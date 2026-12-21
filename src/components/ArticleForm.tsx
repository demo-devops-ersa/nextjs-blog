"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function ArticleForm() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [content, setContent] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/articles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, author, content }),
      });
      if (res.ok) {
        setTitle("");
        setAuthor("");
        setContent("");
        router.refresh();
      } else {
        const data = await res.json().catch(() => ({}));
        setError(data.error || `Failed to publish (HTTP ${res.status})`);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to publish");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "grid",
        gap: "0.75rem",
        padding: "1rem",
        border: "1px solid #e2e8f0",
        borderRadius: "8px",
        marginBottom: "2rem",
      }}
    >
      <h2 style={{ margin: 0 }}>Publish New Post</h2>
      {error && (
        <p style={{ margin: 0, color: "#991b1b", background: "#fee2e2", padding: "0.5rem", borderRadius: "4px" }}>
          {error}
        </p>
      )}
      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
        style={{ padding: "0.5rem" }}
      />
      <input
        placeholder="Author (optional)"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        style={{ padding: "0.5rem" }}
      />
      <textarea
        placeholder="Write your article..."
        rows={4}
        value={content}
        onChange={(e) => setContent(e.target.value)}
        required
        style={{ padding: "0.5rem" }}
      />
      <button type="submit" disabled={submitting} style={{ padding: "0.6rem 1rem", cursor: "pointer" }}>
        {submitting ? "Publishing..." : "Publish"}
      </button>
    </form>
  );
}
