"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { AdminStatus } from "@/lib/api";

interface AdminControlsProps {
  initialStatus: AdminStatus | null;
}

export function AdminControls({ initialStatus }: AdminControlsProps) {
  const router = useRouter();
  const [busy, setBusy] = useState<"migrate" | "seed" | null>(null);
  const [message, setMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [adminKey, setAdminKey] = useState("");
  const [showKeyInput, setShowKeyInput] = useState(false);

  async function triggerAction(action: "migrate" | "seed") {
    setBusy(action);
    setMessage(null);
    try {
      const headers: Record<string, string> = {};
      if (adminKey.trim()) {
        headers["x-admin-key"] = adminKey.trim();
      }
      const res = await fetch(`/api/admin/${action}`, { method: "POST", headers });
      const data = await res.json().catch(() => ({}));
      if (res.status === 401) {
        setShowKeyInput(true);
        setMessage({ type: "err", text: data.error || "Unauthorized: enter Admin API Key below." });
        return;
      }
      if (!res.ok) {
        setMessage({ type: "err", text: data.error || `Failed (${res.status})` });
        return;
      }
      const detail =
        action === "seed" && typeof data.inserted_posts === "number"
          ? ` (${data.inserted_posts} new posts inserted)`
          : "";
      setMessage({ type: "ok", text: `${data.message || "Success"}${detail}` });
      router.refresh();
    } catch (err) {
      setMessage({ type: "err", text: err instanceof Error ? err.message : "Request failed" });
    } finally {
      setBusy(null);
    }
  }

  return (
    <section
      style={{
        padding: "1rem",
        border: "1px solid #cbd5e1",
        borderRadius: "8px",
        background: "#f8fafc",
        marginBottom: "1.5rem",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.75rem" }}>
        <div>
          <h2 style={{ margin: "0 0 0.25rem", fontSize: "1.05rem" }}>Database Administration</h2>
          {initialStatus ? (
            <p style={{ margin: 0, fontSize: "0.875rem", color: "#475569" }}>
              Status:{" "}
              <strong style={{ color: initialStatus.migrated ? "#16a34a" : "#dc2626" }}>
                {initialStatus.migrated ? "Migrated" : "Not Migrated"}
              </strong>{" "}
              &middot; Posts: <strong>{initialStatus.post_count}</strong> &middot; Comments:{" "}
              <strong>{initialStatus.comment_count}</strong>
            </p>
          ) : (
            <p style={{ margin: 0, fontSize: "0.875rem", color: "#dc2626" }}>
              Unable to reach golang-blog-api
            </p>
          )}
        </div>

        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          <button
            type="button"
            onClick={() => triggerAction("migrate")}
            disabled={busy !== null}
            style={{
              padding: "0.5rem 0.9rem",
              background: "#0f172a",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
              cursor: busy ? "not-allowed" : "pointer",
            }}
          >
            {busy === "migrate" ? "Migrating..." : "Run Migration"}
          </button>
          <button
            type="button"
            onClick={() => triggerAction("seed")}
            disabled={busy !== null}
            style={{
              padding: "0.5rem 0.9rem",
              background: "#2563eb",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
              cursor: busy ? "not-allowed" : "pointer",
            }}
          >
            {busy === "seed" ? "Seeding..." : "Run Seeder"}
          </button>
        </div>
      </div>

      {showKeyInput && (
        <div style={{ marginTop: "0.75rem", display: "flex", gap: "0.5rem", alignItems: "center" }}>
          <input
            type="password"
            placeholder="Enter ADMIN_API_KEY"
            value={adminKey}
            onChange={(e) => setAdminKey(e.target.value)}
            style={{ padding: "0.4rem 0.6rem", flex: 1, maxWidth: "280px" }}
          />
        </div>
      )}

      {message && (
        <p
          style={{
            margin: "0.75rem 0 0",
            padding: "0.5rem 0.75rem",
            borderRadius: "6px",
            fontSize: "0.875rem",
            background: message.type === "ok" ? "#dcfce7" : "#fee2e2",
            color: message.type === "ok" ? "#166534" : "#991b1b",
          }}
        >
          {message.text}
        </p>
      )}
    </section>
  );
}
