<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

# Persona 5 UI Style Direction
- Gunakan estetika terinspirasi menu Persona 5: kontras tinggi (hitam pekat, merah tegas, putih), aksen sudut miring (skew/polygon clip-path), dan blok aksen tajam.
- Hindari kartu abu-abu standar dengan rounded besar yang generik.
- Gunakan animasi/transisi yang gesit dan tegas (snappy), bukan fade lambat.
- Pertahankan keterbacaan teks yang jelas di desktop dan mobile (jangan sampai teks miring terlalu ekstrem sehingga sulit dibaca).
<!-- END:nextjs-agent-rules -->
# Project Rules
- Gunakan data hanya dari `@portfolio-data.md`. Jangan mengarang proyek atau pengalaman fiktif.
- Gunakan Next.js App Router, TypeScript, Tailwind CSS, dan Lucide Icons.
- Pisahkan setiap bagian halaman ke dalam komponen modular di `src/components/`.
- Pastikan tampilan responsif di mobile dan desktop.

# Global Persona 5 UI Direction (Berlaku untuk Seluruh Halaman)
- Palet utama: latar gelap pekat (#09090b / #111111), blok merah menyala (#dc2626 / #e11d48), dan blok putih tajam (#ffffff) dengan teks kontras tinggi.
- Gunakan potongan sudut miring (skew / polygon clip-path), aksen border tajam, nomor urut bergaya menu, serta pola dot/halftone atau aksen grafis tegas di seluruh bagian (Navbar, Hero, Projects, Experience, Skills, Footer).
- Hindari desain kartu abu-abu membulat standar atau layout seragam yang membosankan.
- Gunakan transisi yang gesit dan tegas (snappy, sekitar 150ms–220ms) saat hover atau pindah fokus.
- Jaga agar teks tetap mudah dibaca dan tidak terpotong di layar mobile maupun desktop.
