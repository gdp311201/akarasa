# Deployment Guide

> Cara deploy akarasa ke Vercel + setup semua service pendukung.

---

## 1. Prasyarat

Sebelum mulai, siapkan akun-akun berikut (semua ada free tier):

| Service | Untuk | Free Tier |
|---|---|---|
| GitHub | Source code repo | Unlimited public repo |
| Vercel | Hosting Next.js | Generous hobby tier |
| Neon | PostgreSQL database | 0.5GB storage, free |
| Cloudflare R2 | Asset storage (foto/video) | 10GB free |
| Midtrans | Payment gateway | Free sandbox, 0% setup fee |
| Resend | Email transaksional | 3000/bulan free |
| PostHog | Analytics | 1M events/bulan free |

---

## 2. Step-by-step Deploy

### Step 1: Push ke GitHub

```bash
cd akarasa
git init
git add .
git commit -m "Initial commit: akarasa monorepo"
git branch -M main
git remote add origin https://github.com/USERNAME/akarasa.git
git push -u origin main
```

### Step 2: Setup Neon PostgreSQL

1. Daftar https://neon.tech
2. Create new project → nama `akarasa`, region `Singapore (ap-southeast-1)`
3. Copy connection string — format:
   ```
   postgresql://user:password@ep-xxx.ap-southeast-1.aws.neon.tech/akarasa?sslmode=require
   ```
4. Simpan sebagai `DATABASE_URL` dan `DIRECT_URL` (sama untuk Neon)

### Step 3: Setup Cloudflare R2

1. Daftar https://cloudflare.com → R2 Object Storage
2. Create bucket → nama `akarasa-assets`, region `APAC` (auto)
3. Settings → R2 API Tokens → Create API token
   - Permission: Object Read & Write
   - Specify bucket: `akarasa-assets`
4. Catat:
   - `S3_ACCESS_KEY_ID`
   - `S3_SECRET_ACCESS_KEY`
   - `S3_ENDPOINT` = `https://<account_id>.r2.cloudflarestorage.com`
   - `S3_BUCKET` = `akarasa-assets`
5. Setup custom domain untuk public access:
   - R2 bucket → Settings → Custom Domains → Add `assets.akarasa.id`
   - Buat CNAME record di DNS: `assets.akarasa.id` → `<bucket>.r2.dev`
   - `NEXT_PUBLIC_S3_PUBLIC_URL` = `https://assets.akarasa.id`

### Step 4: Setup Midtrans

1. Daftar https://dashboard.midtrans.com
2. Pilih environment: **SANDBOX** untuk dev, **PRODUCTION** setelah live
3. Settings → Access Keys → catat:
   - `MIDTRANS_SERVER_KEY` = `SB-Mid_server-xxx` (sandbox)
   - `MIDTRANS_CLIENT_KEY` = `SB-Mid_client-xxx` (sandbox)
4. Settings → Snap Preferences:
   - Enabled payments: Bank Transfer (BCA, Mandiri, BNI, BRI), GoPay, ShopeePay, QRIS, Alfamart, Indomaret
   - Redirect URL: `https://akarasa.id/app/checkout/[id]/status`
5. Settings → Notification URL:
   - Production: `https://akarasa.id/api/midtrans/webhook`
   - Sandbox: `https://staging.akarasa.id/api/midtrans/webhook`

### Step 5: Setup Resend

1. Daftar https://resend.com
2. Add domain `akarasa.id` → verify DNS (SPF, DKIM, DMARC)
3. API Keys → Create → catat `RESEND_API_KEY`
4. `RESEND_FROM` = `akarasa <noreply@akarasa.id>`

### Step 6: Setup PostHog

1. Daftar https://posthog.com (self-host atau cloud)
2. Create project → `akarasa`
3. Catat:
   - `NEXT_PUBLIC_POSTHOG_KEY` = `phc_xxx`
   - `NEXT_PUBLIC_POSTHOG_HOST` = `https://app.posthog.com` (cloud) atau self-host URL

### Step 7: Generate NEXTAUTH_SECRET

```bash
openssl rand -base64 32
```

Simpan sebagai `NEXTAUTH_SECRET`.

### Step 8: Import ke Vercel

1. https://vercel.com → New Project → Import GitHub repo `akarasa`
2. Vercel auto-detect: Next.js + pnpm monorepo
3. **Settings sebelum deploy:**
   - **Framework Preset**: Next.js
   - **Root Directory**: `apps/web`
   - **Build Command**: `cd ../.. && pnpm build`
   - **Install Command**: `pnpm install --frozen-lockfile`
   - **Node Version**: 20.x
4. **Environment Variables** (paste semua, pilih Production + Preview + Development):
   - `DATABASE_URL` (dari Neon)
   - `DIRECT_URL` (sama dengan DATABASE_URL untuk Neon)
   - `NEXTAUTH_SECRET`
   - `NEXTAUTH_URL` = `https://akarasa.id` (production), `https://staging.akarasa.id` (preview)
   - `NEXT_PUBLIC_APP_URL` = sama dengan NEXTAUTH_URL
   - `MIDTRANS_SERVER_KEY`
   - `MIDTRANS_CLIENT_KEY`
   - `MIDTRANS_SNAP_URL` = `https://app.midtrans.com/snap/snap.js` (production)
   - `NEXT_PUBLIC_MIDTRANS_CLIENT_KEY`
   - `NEXT_PUBLIC_MIDTRANS_SNAP_URL` = `https://app.midtrans.com/snap/v1`
   - `S3_ENDPOINT`, `S3_REGION=auto`, `S3_BUCKET=akarasa-assets`
   - `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY`
   - `NEXT_PUBLIC_S3_PUBLIC_URL` = `https://assets.akarasa.id`
   - `RESEND_API_KEY`, `RESEND_FROM`
   - `NEXT_PUBLIC_POSTHOG_KEY`, `NEXT_PUBLIC_POSTHOG_HOST`
5. Deploy. Tunggu 3-5 menit.

### Step 9: Run database migration di Vercel

Setelah deploy pertama sukses, setup database:

**Opsi A: Vercel Build Command (recommended)**

Edit `apps/web/package.json` build script:
```json
"build": "prisma generate && prisma migrate deploy && next build"
```

**Opsi B: Manual via Vercel CLI**

```bash
npm i -g vercel
vercel login
vercel link  # link to your project
vercel env pull .env.production.local  # pull env vars
pnpm db:migrate  # run migration with production DB
```

### Step 10: Seed initial data

```bash
vercel env pull .env.production.local
DATABASE_URL=<production-url> pnpm db:seed
```

Atau setup seed sebagai one-time job di Vercel:
- Storage → Cron Jobs → Create
- Schedule: one-time
- Command: `pnpm db:seed`

### Step 11: Setup custom domain

1. Vercel dashboard → Project → Settings → Domains
2. Add `akarasa.id` → set as primary
3. Add `www.akarasa.id` → redirect to `akarasa.id`
4. Add `staging.akarasa.id` → assign to Preview branch
5. Setup DNS di domain registrar:
   - `@` A record → `76.76.21.21` (Vercel)
   - `www` CNAME → `cname.vercel-dns.com`
   - `staging` CNAME → `cname.vercel-dns.com`
   - `assets` CNAME → `<bucket>.r2.dev` (untuk R2)
6. Wait 5-30 menit untuk DNS propagate.

### Step 12: Verify production

Buka `https://akarasa.id`:
- ✅ Homepage load dengan styling akarasa
- ✅ Logo + tagline tampil
- ✅ Database connection OK (coba register user)
- ✅ PostHog capture event `page_view`
- ✅ Asset images load dari `assets.akarasa.id`

---

## 3. Continuous Deployment

Setelah initial deploy, setiap push ke `main` akan auto-deploy ke production. Push ke branch lain → auto-deploy preview di `staging.akarasa.id` atau `<branch>.akarasa.id`.

### Branch strategy
- `main` → production (`akarasa.id`)
- `staging` → staging (`staging.akarasa.id`)
- `feature/*` → preview deployment per-PR

### Database migration strategy
- Gunakan `prisma migrate dev` lokal untuk dev
- Commit migration files ke repo
- Vercel build otomatis run `prisma migrate deploy` (safe for prod)
- Untuk breaking changes, buat migration script terpisah

---

## 4. Monitoring & Logging

### Vercel Analytics
- Built-in Web Vitals tracking
- Enable di Project → Analytics

### PostHog
- Event tracking per tombol (10 wajib event: ClickCreate, ClickKatalog, ClickPackage{tier}, ClickConsult, ClickFloatingWA, ClickCheckout, ClickCustomDomain, ClickQR, ClickIslamTier, ClickPreview)
- Session replay untuk debugging UX
- Feature flags untuk gradual rollout

### Error tracking
- Vercel built-in error log
- Optional: Sentry integration (paid)

### Uptime monitoring
- https://uptimerobot.com (free 50 monitor)
- Monitor `https://akarasa.id` setiap 5 menit

---

## 5. Troubleshooting

### Build error: "Cannot find module @akarasa/db"

**Penyebab**: pnpm workspace tidak ter-resolve di Vercel.

**Solusi**: Pastikan `vercel.json` punya `"monorepoManager": "pnpm"` dan `apps/web/package.json` import pakai `workspace:*`.

### Prisma client not generated

**Solusi**: Tambah `postinstall` script di `packages/db/package.json`:
```json
"postinstall": "prisma generate"
```

### Midtrans webhook 401

**Penyebab**: Signature verification gagal.

**Solusi**: Pastikan `MIDTRANS_SERVER_KEY` benar, dan webhook endpoint menerima `X-Verify-Signature` header.

### Image dari R2 tidak load

**Penyebab**: R2 bucket belum public atau custom domain belum propagate.

**Solusi**: 
- R2 bucket → Settings → Public access → enable
- Atau: Settings → Custom Domains → add `assets.akarasa.id`

### Database connection limit

Neon free tier: 100 connection concurrent. Jika error "too many connections":

**Solusi**: Enable Prisma connection pooling:
```env
DATABASE_URL="postgresql://...?pgbouncer=true&connection_limit=5"
```

---

## 6. Cost Estimate (Production)

Asumsi 100 undangan/bulan, ~50 tamu per undangan:

| Service | Usage | Cost |
|---|---|---|
| Vercel | Pro plan | $20/bulan |
| Neon | 5GB database | $19/bulan (scale-up) |
| Cloudflare R2 | 50GB storage + bandwidth | ~$3/bulan |
| Midtrans | 100 transaksi | fee 2.9% per transaksi |
| Resend | 5000 email | $20/bulan |
| PostHog | 1M events | free |
| Domain akarasa.id | renewal | $15/tahun |
| **Total fixed** | | **~$65/bulan** |

Revenue: 100 × Rp 500.000 = Rp 50.000.000/bulan → margin sangat sehat.

---

_Deployment doc ini akan di-update kalau ada perubahan infrastruktur. Last update: 2026-12-06._
