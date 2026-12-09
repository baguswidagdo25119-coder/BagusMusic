# BagusMusik

Aplikasi web jasa servis & reparasi alat musik (MVP).

## Tech Stack
- Next.js 16 (App Router), TypeScript, Tailwind CSS
- PostgreSQL + Prisma ORM
- PWA (manifest, service worker)
- JWT + Refresh Token, RBAC, password hashing (Node crypto)

## Fitur MVP
- Landing page & katalog layanan
- Booking servis (form bertahap, mobile-first)
- Cek status servis (nomor booking)
- Admin dashboard, booking, work order, pelanggan, stok, POS, laporan, pengaturan
- Auth & RBAC (Customer, Kasir, Teknisi, Admin, Owner)

## Mulai Cepat
```bash
npm install
cp .env.example .env
# isi DATABASE_URL dan JWT_SECRET di .env
npx prisma migrate dev --name init
npx prisma db seed
npm run dev
```

Buka http://localhost:3000

## Akun Seed
- owner@bagusmusik.id / owner123
- admin@bagusmusik.id / admin123
- teknisi@bagusmusik.id / teknisi123
- kasir@bagusmusik.id / kasir123

## Pengecekan File
```bash
npm run check:files
```

## Push ke GitHub
```bash
git init
git add .
git commit -m "init: BagusMusik MVP"
git remote add origin <URL_REPOSITORI>
git branch -M main
git push -u origin main
```

Catatan: repositori disarankan **private** karena berisi data kontak bisnis (seed).
