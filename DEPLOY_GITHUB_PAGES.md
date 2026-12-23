# Hosting portofolio di GitHub Pages

Portofolio ini bisa diterbitkan langsung dari GitHub. Deployment memakai GitHub Actions, tanpa akun Vercel.

Akun tujuan: [bintangputradwi](https://github.com/bintangputradwi). Repo tujuan: `bintangputradwi.github.io`. Setelah deployment berhasil, alamat portofolionya menjadi `https://bintangputradwi.github.io/`.

## 1. Buat repository

1. Login ke [GitHub](https://github.com/).
2. Pilih **New repository**.
3. Beri nama repo **`bintangputradwi.github.io`** agar alamat website menjadi `https://bintangputradwi.github.io/`.
4. Pilih **Public** untuk memakai GitHub Pages dengan GitHub Free.
5. Biarkan pilihan penambahan README, `.gitignore`, dan lisensi kosong karena proyek sudah memiliki file sendiri.
6. Pilih **Create repository**.

Repo dengan nama biasa seperti `portfolio` juga didukung. Alamatnya menjadi `https://bintangputradwi.github.io/portfolio/`.

## 2. Upload proyek dari PowerShell

Pastikan [Git](https://git-scm.com/downloads) terpasang. Buka terminal PowerShell di folder proyek:

```powershell
Set-Location "C:\laragon\www\Portofolio Bintang"
git init -b main
git add .github src public index.html package.json package-lock.json vite.config.js eslint.config.js .gitignore README.md DEPLOY_GITHUB_PAGES.md
git status --short
git commit -m "Set up portfolio for GitHub Pages"
```

Daftar file di atas mencakup kode portofolio dan workflow deployment. `.env.local`, `node_modules`, `.vercel`, `.qa`, dan arsip proyek tidak perlu diunggah.

Hubungkan ke repo kosong yang baru dibuat:

```powershell
git remote add origin https://github.com/bintangputradwi/bintangputradwi.github.io.git
git push -u origin main
```

Jika memakai nama repo lain, gunakan URL repo tersebut. Selesaikan login GitHub jika Git memintanya. Jika Git meminta identitas penulis commit, isi nama dan email milikmu melalui `git config user.name` dan `git config user.email`, lalu ulangi commit.

Perintah `git init -b main` dan `git remote add origin` ditujukan untuk folder yang belum memiliki repo Git. Jika repo sudah ada, periksa `git remote -v` dan `git branch --show-current` terlebih dahulu. Workflow ini berjalan otomatis pada branch `main`.

## 3. Aktifkan Pages

1. Buka [repo portofolio](https://github.com/bintangputradwi/bintangputradwi.github.io) setelah dibuat dan diisi.
2. Pilih **Settings → Pages**.
3. Di **Build and deployment**, ubah **Source** menjadi **GitHub Actions**.
4. Buka tab **Actions**, pilih workflow **Deploy portfolio to GitHub Pages**, lalu **Run workflow → main → Run workflow**.
5. Tunggu sampai seluruh langkah berhasil. Jika workflow dari push pertama gagal sebelum Pages diaktifkan, jalankan ulang setelah langkah 3.
6. Buka alamat website yang ditampilkan di **Settings → Pages** atau hasil deployment workflow.

Workflow memakai Node.js 24, memasang dependency dari `package-lock.json`, menjalankan lint dan build, lalu mengunggah hanya folder `dist`. Path aset dan CV otomatis mengikuti alamat Pages, termasuk jika memakai subfolder repo atau domain kustom yang sudah dikonfigurasi di Pages.

## 4. Update portofolio

Setelah mengubah file, misalnya `src/data/portfolio.js`, jalankan:

```powershell
git add src
git commit -m "Update portfolio content"
git push
```

Jika mengubah file di luar `src`, tambahkan juga file tersebut dengan `git add`. Setiap push ke `main` memicu deployment baru.

## Cek lokal

Gunakan Node.js 22.12 atau lebih baru. Contoh untuk PowerShell:

```powershell
npm.cmd ci
npm.cmd run lint
npm.cmd run build
npm.cmd run preview
```

Untuk mencoba alamat dengan subfolder repo:

```powershell
npm.cmd run build -- --base /portfolio/
npm.cmd run preview -- --base /portfolio/
```

Buka `http://127.0.0.1:4173/portfolio/` lalu coba tombol **Download CV**.

## Jika deployment bermasalah

- **Workflow gagal saat Configure GitHub Pages:** pastikan Source di Settings → Pages sudah GitHub Actions.
- **Website 404:** periksa nama repo, URL dari Settings → Pages, dan status deployment di tab Actions.
- **Tidak ada deployment setelah push:** pastikan branch yang di-push adalah `main` dan file `.github/workflows/deploy-pages.yml` ikut terunggah.
- **Build gagal:** buka langkah yang merah di Actions. Jalankan `npm.cmd ci`, `npm.cmd run lint`, dan `npm.cmd run build` secara lokal untuk melihat detail kesalahan.

Referensi: [Vite: GitHub Pages](https://vite.dev/guide/static-deploy.html#github-pages), [GitHub: tentang Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages), dan [GitHub: workflow Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).
