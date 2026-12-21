import { getAppConfig } from "./config";

export interface Post {
  id: number;
  title: string;
  slug: string;
  content: string;
  author: string;
  created_at: string;
}

export interface Comment {
  id: string;
  post_id: number;
  author: string;
  body: string;
  created_at: string;
}

export interface PostDetail {
  post: Post;
  views: number;
  comments: Comment[];
}

export interface AdminStatus {
  env: string;
  migrated: boolean;
  post_count: number;
  comment_count: number;
  admin_key_set: boolean;
  allowed_origins: string[];
}

export async function apiFetch(path: string, init: RequestInit = {}, extraAdminKey?: string): Promise<Response> {
  const cfg = getAppConfig();
  const headers = new Headers(init.headers);
  if (!headers.has("Content-Type") && init.body) {
    headers.set("Content-Type", "application/json");
  }
  const key = extraAdminKey || cfg.adminApiKey;
  if (key && !headers.has("X-Admin-Key")) {
    headers.set("X-Admin-Key", key);
  }
  return fetch(`${cfg.apiBaseUrl}${path}`, {
    ...init,
    headers,
    cache: "no-store",
  });
}

export async function fetchPostsSafe(): Promise<{ posts: Post[]; error: string | null; notMigrated: boolean }> {
  try {
    const res = await apiFetch("/api/posts");
    if (res.status === 503) {
      const data = await res.json().catch(() => ({}));
      return {
        posts: [],
        error: data.error || "Database not migrated yet.",
        notMigrated: true,
      };
    }
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      return { posts: [], error: data.error || `API returned HTTP ${res.status}`, notMigrated: false };
    }
    const posts = (await res.json()) as Post[];
    return { posts, error: null, notMigrated: false };
  } catch (err) {
    return {
      posts: [],
      error: err instanceof Error ? err.message : "Failed to reach golang-blog-api",
      notMigrated: false,
    };
  }
}

export async function fetchPostDetailSafe(id: number): Promise<PostDetail | null> {
  try {
    const res = await apiFetch(`/api/posts/${id}`);
    if (!res.ok) return null;
    return (await res.json()) as PostDetail;
  } catch {
    return null;
  }
}

export async function fetchAdminStatusSafe(): Promise<AdminStatus | null> {
  try {
    const res = await apiFetch("/api/admin/status");
    if (!res.ok) return null;
    return (await res.json()) as AdminStatus;
  } catch {
    return null;
  }
}
