# Portofolio Bintang Putra Dwi Pamungkas

Website: [bintangputradwi.github.io](https://bintangputradwi.github.io/).

Portofolio menggunakan React, Vite, dan Tailwind CSS. Konten tersimpan di proyek, tanpa backend atau database.

## Menjalankan secara lokal

Gunakan Node.js 22.12 atau lebih baru.

```sh
npm ci
npm run dev
```

Di PowerShell, gunakan `npm.cmd` jika `npm.ps1` diblokir.

## Mengubah konten

- `src/data/portfolio.js`: profil, pengalaman, kemampuan, pendidikan, dan proyek.
- `src/App.jsx`: susunan halaman dan komponen.
- `src/index.css`: warna, tipografi, dan tata letak.
- `public/documents/bintang-putra-cv.pdf`: CV yang diunduh pengunjung.

## Memeriksa hasil

```sh
npm run lint
npm run build
npm run preview
```

Hasil build berada di `dist/` dan tidak perlu diunggah ke Git.

## Publikasi ke GitHub Pages

Push perubahan ke branch `main` di repository `bintangputradwi/bintangputradwi.github.io`. Workflow `.github/workflows/deploy-pages.yml` menjalankan lint, build, dan deployment otomatis.

Pada **Settings → Pages**, Source harus **GitHub Actions**. Status deployment dapat dilihat di tab **Actions**.

```sh
git add src public index.html
git commit -m "Update portfolio"
git push
```

Tambahkan file lain ke staging jika ikut diubah. Dependency dan file environment lokal dikecualikan melalui `.gitignore`.
