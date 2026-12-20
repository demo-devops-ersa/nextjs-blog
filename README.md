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

Workflow dipisah per environment di `.github/workflows/` dan berjalan otomatis saat `push` (langsung build & push Docker image, dengan `cancel-in-progress: true`):

| Branch | Environment | Workflow | Docker Image Tags (`ghcr.io/<owner>/nextjs-blog`) | GitHub Release |
| :--- | :--- | :--- | :--- | :--- |
| `development` | `development` | `.github/workflows/development.yaml` | `:development`, `:development-<ddmmyy>-<shortsha>` | - |
| `testing` | `testing` | `.github/workflows/testing.yaml` | `:testing`, `:testing-<ddmmyy>-<shortsha>` | - |
| `staging` | `staging` | `.github/workflows/staging.yaml` | `:staging`, `:staging-<ddmmyy>-<shortsha>` | - |
| `master` | `production` | `.github/workflows/production.yaml` | `:production`, `:production-<ddmmyy>-<shortsha>`, `:latest` | `production-<ddmmyy>-<shortsha>` |
