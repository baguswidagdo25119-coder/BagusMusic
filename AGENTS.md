# Aturan Proyek BagusMusik
- Maksimal 100 file per folder (target 30). Kelompokkan per fitur di `src/features/`.
- Gabungkan komponen/tipe/fungsi kecil yang terkait dalam satu file. Pecah file hanya jika > 300 baris.
- Satu route.ts per resource API. Satu schema.prisma dan satu seed.ts.
- Dokumentasi UML: satu file per jenis diagram di docs/uml/.
- Dilarang membuat file filler: contoh, placeholder, test kosong, README per folder.
- Kerjakan per fase sesuai blueprint, lalu jalankan `npm run check:files` sebelum lanjut.
- Ikuti blueprint BAGUSMUSIK-BLUEPRINT-v3.md. Jangan menambah fitur di luar blueprint.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
