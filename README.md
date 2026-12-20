# Next.js Fullstack Blog (`nextjs-blog`)

Aplikasi Fullstack Blog berbasis **Next.js (App Router, Standalone)** dengan database **PostgreSQL** dan structured JSON logging untuk Grafana Alloy.

## Local Development (Docker Compose)

Wajib dijalankan menggunakan Docker Compose agar behaviour dev hingga production sama persis:

```bash
cp .env.example .env
docker compose up --build
```

Akses aplikasi di `http://localhost:3000`:
- `/` — Daftar artikel & form publish artikel baru
- `/articles/[id]` — Halaman detail artikel
- `/api/health` — Healthcheck koneksi PostgreSQL
- `/api/articles` — REST API (`GET`, `POST`)

## CI/CD (GitHub Actions)

Saat push ke branch `development`, `testing`, `staging`, atau `master`:
1. Menjalankan `tsc --noEmit` dan `npm run build`.
2. Build & push Docker image ke `ghcr.io/<owner>/<repo>` dengan tag terpisah per environment agar tidak bentrok:
   - `development` → `:development` dan `:vYYYY.MM.DD-<short-sha>-development`
   - `testing` → `:testing` dan `:vYYYY.MM.DD-<short-sha>-testing`
   - `staging` → `:staging` dan `:vYYYY.MM.DD-<short-sha>-staging`
   - `master` (`production`) → `:latest`, `:production`, dan `:vYYYY.MM.DD-<short-sha>`
3. Membuat Git Tag dan GitHub Release otomatis (non-`master` ditandai sebagai prerelease).
