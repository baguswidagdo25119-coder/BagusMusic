# Blueprint BagusMusik

Referensi lengkap: `BAGUSMUSIK-BLUEPRINT-v3.md` di root repository.

Ringkasan:
- Aplikasi: Servis & Reparasi Alat Musik (BagusMusik)
- Tech Stack: Next.js 16, TypeScript, Tailwind CSS, PostgreSQL, Prisma ORM, PWA
- Arsitektur: Frontend → API → Backend → Database (satu aplikasi Next.js MVP)
- Autentikasi: JWT + Refresh Token, RBAC, password hashing (crypto bawaan Node)
- Modul MVP: Landing, Layanan, Booking, Customer, Work Order, Teknisi, Cek Status, Invoice, Dashboard, POS, Inventory, Laporan, Pengaturan
- Dokumen UML: `docs/uml/` (6 file Mermaid: use-case, class, activity, sequence, component, deployment)

Aturan pengembangan (OpenCode):
- Maksimal 100 file per folder (target 30). Kelompokkan per fitur di `src/features/`.
- Gabungkan komponen/tipe/fungsi kecil dalam satu file. Pecah hanya jika > 300 baris.
- Satu `route.ts` per resource API. Satu `schema.prisma` dan satu `seed.ts`.
- Dilarang file filler (contoh, placeholder, test kosong, README per folder).
- Jalankan `npm run check:files` setelah setiap fase.
