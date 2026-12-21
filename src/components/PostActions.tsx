"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function PostActions({ postId }: { postId: number }) {
  const router = useRouter();
  const [deleting, setDeleting] = useState(false);

  async function handleDelete() {
    setDeleting(true);
    try {
      const res = await fetch(`/api/articles/${postId}`, { method: "DELETE" });
      if (res.ok) {
        router.refresh();
      }
    } finally {
      setDeleting(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleDelete}
      disabled={deleting}
      style={{
        padding: "0.25rem 0.6rem",
        fontSize: "0.8rem",
        background: "#fee2e2",
        color: "#991b1b",
        border: "1px solid #fecaca",
        borderRadius: "4px",
        cursor: deleting ? "not-allowed" : "pointer",
      }}
    >
      {deleting ? "Deleting..." : "Delete"}
    </button>
  );
}
