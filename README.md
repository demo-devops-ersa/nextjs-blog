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

Workflow dipisah per environment (`cicd-{env}.yaml`) dan per scope kualitas/keamanan (`scan-{scope}.yaml`) di `.github/workflows/`. Keempat scan (`scan-sonarqube.yaml`, `scan-secret.yaml`, `scan-dependency.yaml`, `scan-iac.yaml`) berjalan paralel pada Pull Request (`scan-pr.yaml`), lalu digabung menjadi satu laporan terpadu oleh `scan-report.yaml`. Workflow `cicd-{env}.yaml` pada `push` langsung menjalankan build/push/release tanpa mengulang scan (gunakan branch protection wajib PR + status check scan di GitHub):

| Branch | Environment | Workflow | Docker Image Tags (`ghcr.io/<owner>/nextjs-blog`) | GitHub Release |
| :--- | :--- | :--- | :--- | :--- |
| `development` | `development` | `.github/workflows/cicd-development.yaml` | `:development`, `:development-<ddmmyy>-<shortsha>` | - |
| `testing` | `testing` | `.github/workflows/cicd-testing.yaml` | `:testing`, `:testing-<ddmmyy>-<shortsha>` | - |
| `staging` | `staging` | `.github/workflows/cicd-staging.yaml` | `:staging`, `:staging-<ddmmyy>-<shortsha>` | - |
| `master` | `production` | `.github/workflows/cicd-production.yaml` | `:production`, `:production-<ddmmyy>-<shortsha>`, `:latest` | `production-<ddmmyy>-<shortsha>` |
