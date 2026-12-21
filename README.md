# Next.js Blog CMS (`nextjs-blog`)

Aplikasi **CMS & Admin Page** berbasis **Next.js (App Router, Standalone)** yang terintegrasi penuh dengan `golang-blog-api` dan terhubung ke **Vue.js Public Blog**.

Pemetaan domain per branch:
- `development` -> `https://dev-cms.exportweb.app` (API: `https://dev-api.exportweb.app`, Blog: `https://dev-blog.exportweb.app`)
- `testing` -> `https://test-cms.exportweb.app` (API: `https://test-api.exportweb.app`, Blog: `https://test-blog.exportweb.app`)

## Local Development (Docker Compose)

Pastikan `golang-blog-api` sudah berjalan di `http://localhost:8080`, lalu jalankan:

```bash
cp .env.example .env
docker compose up --build
```

Akses CMS Admin di `http://localhost:3000`:
- `/` — Panel **Database Administration** (Migration & Seeder), form publish post baru, dan daftar post + tombol hapus
- `/articles/[id]` — Halaman detail artikel beserta view count & komentar (MongoDB via API)
- `/api/health` — Healthcheck Next.js & konektivitas ke `golang-blog-api`
- `/api/articles` & `/api/articles/[id]` — Proxy REST API ke `golang-blog-api`
- `/api/admin/migrate` & `/api/admin/seed` — Proxy endpoint untuk menjalankan migrasi & seeder

## Database Migration & Seeding (Admin Page)

`golang-blog-api` tidak menjalankan migrasi/seeding secara otomatis saat startup. Anda dapat menjalankannya langsung dari halaman admin ini (atau via CLI di `golang-blog-api`):

1. Buka halaman utama CMS (`http://localhost:3000` atau `https://dev-cms.exportweb.app` / `https://test-cms.exportweb.app`).
2. Pada bagian **Database Administration**, lihat status migrasi (`Not Migrated` / `Migrated`).
3. Klik tombol **Run Migration** untuk menginisialisasi collection & index MongoDB (`posts`, `counters`, `comments`, `page_views`, `schema_migrations`).
4. Klik tombol **Run Seeder** untuk mengisi contoh artikel & komentar awal (idempotent, aman dijalankan ulang).
5. Jika `ADMIN_API_KEY` diaktifkan pada API tanpa diset di server Next.js, UI akan meminta input `ADMIN_API_KEY`.

## Environment Variables

| Variable | Keterangan | Default |
| :--- | :--- | :--- |
| `PORT` | Port Next.js server | `3000` |
| `APP_ENV` | `development` (`dev`), `testing` (`test`), atau `local` | `local` |
| `API_BASE_URL` | URL `golang-blog-api` untuk server-side fetch (bisa internal cluster URL di K8s). Otomatis `https://<env>-api.exportweb.app` jika `APP_ENV=development\|testing` | `http://localhost:8080` |
| `PUBLIC_API_URL` | URL publik API yang ditampilkan di UI | Sama dengan `API_BASE_URL` |
| `BLOG_URL` | URL `vuejs-blog` untuk tombol navigasi **Open Public Blog** | `https://<env>-blog.exportweb.app` / `http://localhost:8081` |
| `ADMIN_API_KEY` | Opsional. Dikirim sebagai header `X-Admin-Key` ke `golang-blog-api` | `""` |

## CI/CD (GitHub Actions)

Workflow dipisah per environment (`cicd-{env}.yaml`) dan per scope kualitas/keamanan (`scan-{scope}.yaml`) di `.github/workflows/`. Keempat scan (`scan-sonarqube.yaml`, `scan-secret.yaml`, `scan-dependency.yaml`, `scan-iac.yaml`) berjalan paralel pada Pull Request (`scan-pr.yaml`), lalu digabung menjadi satu laporan terpadu oleh `scan-report.yaml`. Workflow `cicd-{env}.yaml` pada `push` langsung menjalankan build/push/release tanpa mengulang scan (gunakan branch protection wajib PR + status check scan di GitHub):

| Branch | Environment | Workflow | Docker Image Tags (`ghcr.io/<owner>/nextjs-blog`) | GitHub Release |
| :--- | :--- | :--- | :--- | :--- |
| `development` | `development` | `.github/workflows/cicd-development.yaml` | `:development`, `:development-<ddmmyy>-<shortsha>` | - |
| `testing` | `testing` | `.github/workflows/cicd-testing.yaml` | `:testing`, `:testing-<ddmmyy>-<shortsha>` | - |
| `staging` | `staging` | `.github/workflows/cicd-staging.yaml` | `:staging`, `:staging-<ddmmyy>-<shortsha>` | - |
| `master` | `production` | `.github/workflows/cicd-production.yaml` | `:production`, `:production-<ddmmyy>-<shortsha>`, `:latest` | `production-<ddmmyy>-<shortsha>` |
