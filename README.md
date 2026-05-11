# Portfolio Fatimah Zahro

Portfolio statis yang bisa langsung dipakai untuk GitHub Pages.

## Cara Mengedit

1. Buka `index.html`.
2. Ganti nama, deskripsi, email, GitHub, LinkedIn, skill, dan daftar proyek.
3. Ganti gambar di folder `assets` jika sudah punya visual proyek sendiri.

## Cara Upload ke GitHub

1. Buat repository baru di GitHub, misalnya `portfolio`.
2. Jalankan perintah ini dari folder proyek:

```bash
git init
git add .
git commit -m "Add personal portfolio"
git branch -M main
git remote add origin https://github.com/username/portfolio.git
git push -u origin main
```

3. Di GitHub, buka **Settings > Pages**.
4. Pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/root`, lalu klik **Save**.

Ganti `username` dengan username GitHub kamu.
