# Kabola Digital Hub

Portal informasi digital Kecamatan Kabola, Alor (wisata, UMKM, cerita, peta, statistik) — KKN-PPM UGM. Live at https://jelajah.alorcarita.com.

Next.js (App Router) + Sanity CMS (embedded Studio).

## Environment

- `SANITY_API_READ_TOKEN` — server-only read token for the Sanity dataset.

Sanity project ID and dataset are public identifiers and live in `sanity/env.ts`.

## Development

```bash
npm install
npm run dev
```

Site at http://localhost:3000, Sanity Studio at http://localhost:3000/studio.

## Deploy

Push to `main` — Vercel deploys automatically.
