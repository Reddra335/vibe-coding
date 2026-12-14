# vibe-coding

Fondasi proyek backend menggunakan **Bun**, **ElysiaJS**, **Drizzle ORM**, dan **MySQL**.

## Prasyarat
- [Bun](https://bun.com)
- Server MySQL aktif

## Setup
1. Install dependency:
   ```bash
   bun install
   ```
2. Salin `.env.example` menjadi `.env` dan sesuaikan konfigurasi koneksi MySQL:
   ```bash
   cp .env.example .env
   ```

## Script Tersedia
- `bun run dev` — Menjalankan server dalam mode watch (`src/index.ts`)
- `bun run start` — Menjalankan server
- `bun run typecheck` — Menjalankan pengecekan TypeScript (`bun check`)
- `bun run db:generate` — Membuat file migrasi SQL dari skema Drizzle (`src/db/schema.ts`)
- `bun run db:migrate` — Menjalankan migrasi Drizzle ke database
- `bun run db:push` — Push perubahan skema langsung ke database
- `bun run db:studio` — Membuka Drizzle Studio

## Endpoint Dasar
- `GET /` — Status dasar aplikasi
- `GET /health` — Cek status aplikasi dan koneksi MySQL (`200` jika terhubung, `503` jika terputus)
