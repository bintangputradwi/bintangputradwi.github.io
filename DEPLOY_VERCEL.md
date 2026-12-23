# Hosting portofolio di Vercel

Folder yang dihosting adalah `Portofolio Bintang`. Vercel akan membangun website React dan menerbitkan hasilnya. Deskripsi empat proyek dan CV ikut tampil; aplikasi Laravel yang dideskripsikan tidak dijalankan oleh portofolio ini.

## 1. Masuk ke akun Vercel

Buat akun atau masuk di [Vercel](https://vercel.com/signup). Untuk cara melalui terminal ini, tidak perlu mengunggah proyek ke GitHub terlebih dahulu.

Buka terminal PowerShell di VS Code, lalu jalankan:

```powershell
cd "C:\laragon\www\Portofolio Bintang"
npx.cmd vercel@latest login
```

Jika `npx` meminta izin mengunduh Vercel CLI, jawab `y`. Ikuti instruksi login yang muncul di terminal dan browser sampai berhasil. Perintah memakai `.cmd` agar tidak terhalang kebijakan eksekusi skrip PowerShell. Lihat [dokumentasi login Vercel CLI](https://vercel.com/docs/cli/login).

## 2. Terbitkan website

Dari folder yang sama, jalankan:

```powershell
npm.cmd run lint
npm.cmd run build
npx.cmd vercel@latest --prod
```

Untuk proyek baru, gunakan pilihan berikut jika ditanyakan. Teks pertanyaan bisa sedikit berbeda antar versi CLI.

| Pertanyaan | Pilihan |
| --- | --- |
| Set up and deploy? | `Y` |
| Which scope? | Akun atau workspace Vercel milik Anda |
| Link to existing project? | `N` untuk membuat proyek baru; `Y` bila portofolio ini sudah pernah dibuat di Vercel |
| Name? / Project name? | `bintang-putra-dwi-pamungkas` (huruf kecil, tanpa spasi) |
| In which directory is your code located? | `./` |
| Modify build settings? | `N`, konfigurasi sudah tersedia |

Nama proyek Vercel maksimal 100 karakter, memakai huruf kecil, angka, titik, garis bawah, atau tanda hubung, dan tidak boleh memuat `---`. Jika muncul error nama proyek setelah memasukkan `Bintang Putra Dwi Pamungkas`, jalankan kembali `npx.cmd vercel@latest --prod`, lalu isi kolom **Name** dengan `bintang-putra-dwi-pamungkas`. Untuk **Code directory** gunakan `./` dan **Customize settings** pilih `no`.

Jika error nama masih berulang, tentukan nama langsung melalui proses linking. Scope di bawah mengikuti akun yang tampil pada log deployment pemilik:

```powershell
npx.cmd vercel@latest link --yes --project bintang-putra-dwi-pamungkas --scope bintangputra363-1484
```

Perintah tersebut menghubungkan folder ke proyek dengan nama yang ditentukan, atau membuatnya jika belum ada. Setelah muncul pesan **Linked to**, jalankan:

```powershell
npx.cmd vercel@latest --prod --scope bintangputra363-1484
```

Pilihan `--project` menetapkan nama secara eksplisit dan `--yes` menggunakan pengaturan default tanpa meminta nama lagi. Jika linking gagal, periksa pesan error terlebih dahulu sebelum menjalankan deploy. Lihat [dokumentasi vercel link](https://vercel.com/docs/cli/link).

`vercel.json` sudah menentukan pengaturan berikut:

| Pengaturan | Nilai |
| --- | --- |
| Framework | Vite |
| Build command | `npm run build` |
| Output directory | `dist` |
| Environment variables | Tidak diperlukan |

Tunggu proses build dan deploy selesai. `--prod` menerbitkan hasil ke domain Production proyek. Folder `.vercel/` yang dibuat CLI menyimpan hubungan folder lokal dengan proyek Vercel. Lihat [dokumentasi deployment CLI](https://vercel.com/docs/cli/deploy) dan [Vite di Vercel](https://vercel.com/docs/frameworks/frontend/vite).

## 3. Bagikan tautan publik

Buka proyek di dashboard Vercel, lalu lihat **Settings → Domains**. Salin domain yang terhubung ke **Production**, biasanya berakhiran `.vercel.app`. Gunakan domain yang benar-benar diberikan Vercel; nama yang diminta dapat menghasilkan alamat berbeda jika sudah terpakai.

Buka alamat tersebut di tab incognito atau perangkat lain. Pastikan halaman, tombol detail proyek, LinkedIn, dan unduhan CV bisa dibuka. Setelah itu bagikan alamat tersebut ke orang lain. Website tetap tersedia saat laptop Anda mati.

Jika pengunjung diminta login Vercel, pastikan tautan yang dibagikan adalah domain Production, bukan tautan dashboard atau URL deployment sementara. Periksa **Settings → Deployment Protection** bila perlu: **Standard Protection** membiarkan domain Production terbuka untuk publik sambil melindungi URL preview/deployment. Jangan menerapkan perlindungan ke domain Production jika portofolio ingin bisa dilihat semua orang. Lihat [pengaturan Deployment Protection](https://vercel.com/docs/deployment-protection).

## 4. Menerbitkan perubahan berikutnya

Setelah mengedit portofolio, jalankan dari folder yang sama:

```powershell
npm.cmd run lint
npm.cmd run build
npx.cmd vercel@latest --prod
```

Jika build gagal, perbaiki pesan error yang muncul sebelum deploy. Setelah deployment berhasil, domain Production yang sama akan menampilkan versi terbaru.

## Alternatif melalui GitHub

Unggah isi folder proyek sebagai repository GitHub dengan `package.json` dan `vercel.json` di root repository. `.gitignore` sudah mengecualikan `node_modules`, `dist`, `.qa`, dan `.vercel`. Di Vercel pilih **Add New → Project**, impor repository tersebut, gunakan preset **Vite**, lalu deploy. Push berikutnya ke branch Production yang terhubung akan memicu deployment baru. Langkah impor tersedia di [panduan Vercel](https://vercel.com/docs/getting-started-with-vercel).

Konfigurasi deployment sudah disiapkan di repository ini. Website belum diterbitkan ke akun Vercel dari sesi pengembangan ini.
