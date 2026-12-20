import { Pool } from "pg";

const globalForPg = globalThis as unknown as { pgPool?: Pool; schemaReady?: Promise<void> };

export const pool =
  globalForPg.pgPool ??
  new Pool({
    connectionString:
      process.env.DATABASE_URL || "postgres://postgres:postgres@postgres:5432/nextjs_blog",
  });

if (process.env.NODE_ENV !== "production") {
  globalForPg.pgPool = pool;
}

export interface Article {
  id: number;
  title: string;
  content: string;
  author: string;
  created_at: string;
}

export async function ensureSchema(): Promise<void> {
  if (!globalForPg.schemaReady) {
    globalForPg.schemaReady = (async () => {
      await pool.query(`
        CREATE TABLE IF NOT EXISTS articles (
          id SERIAL PRIMARY KEY,
          title TEXT NOT NULL,
          content TEXT NOT NULL,
          author TEXT NOT NULL DEFAULT 'Editorial',
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `);
      const { rows } = await pool.query<{ count: string }>("SELECT COUNT(*) AS count FROM articles");
      if (Number(rows[0]?.count ?? 0) === 0) {
        await pool.query(`
          INSERT INTO articles (title, content, author) VALUES
          ('Fullstack Next.js on Kubernetes', 'Running Next.js standalone mode with PostgreSQL and eBPF tracing via Grafana Beyla.', 'Platform Team'),
          ('Docker Compose Dev-to-Prod Parity', 'Developing locally with Docker Compose ensures identical behavior from laptop to Kubernetes.', 'DevOps Team');
        `);
      }
    })();
  }
  return globalForPg.schemaReady;
}
