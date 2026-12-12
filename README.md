# Portofolio Luthfi Nurfaqih

Website statis dengan Next.js, TypeScript, dan Tailwind CSS.
Alamat publik: https://luthfifaqih.github.io/portfolio/

## Menjalankan

```bash
npm install
npm run dev     # http://localhost:3000/portfolio
npm run lint
npm run build   # hasil di folder out/
```

## Mengubah isi

- Teks, proyek, pengalaman, dan keahlian: `data/profile.ts`
- CV: ganti `public/CV.pdf`
- Screenshot proyek: simpan di `public/`, lalu isi `image` pada proyek terkait di `data/profile.ts`

## Rilis

Push ke `main` menjalankan `.github/workflows/deploy.yml`.
Sumber GitHub Pages harus "GitHub Actions" (Settings > Pages).
