# Rune Sealer — The Forest Archives

Visit : https://ricoardi.github.io/rune-sealer/

Game puzzle deduksi rune bernuansa dongeng hutan. Pemain harus menemukan urutan rune rahasia berdasarkan petunjuk angka **G** (warna dan posisi tepat) dan **Y** (warna benar, posisi salah).

## Fitur
- Mode **3 Rune · Novice** dan **5 Rune · Master**.
- Enam rune unsur dengan simbol, warna, dan ornamen unik.
- Maksimal 10 percobaan untuk membuka segel.
- Riwayat percobaan bernomor urut dari **01 di paling atas** hingga percobaan terbaru di bagian bawah.
- Panel permainan dan catatan dibuat dengan pembagian lebar **50:50** pada desktop.
- Jumlah kemungkinan kombinasi ditampilkan sesuai mode: **120** untuk 3 slot dan **720** untuk 5 slot. Setiap rune hanya boleh digunakan satu kali dalam satu kombinasi; urutan rune diperhitungkan.
- Tombol **STORY** membuka legenda Rimba Arunika dalam popup bergaya buku tua dengan animasi membuka halaman.
- Ikon rune pada koleksi, slot, dan riwayat memakai sprite SVG yang sama; ikon riwayat diperbesar agar mudah dikenali.
- Animasi kupu-kupu cahaya, kura-kura berjalan, dan partikel magis tampil langsung di dalam card permainan, ditambah kunang-kunang di panel catatan dan suasana hutan.
- Responsif untuk desktop dan ponsel.
- Tidak membutuhkan framework, database, atau dependency eksternal.

## Menjalankan
Buka `index.html` di browser. Bisa juga menggunakan ekstensi Live Server.

## Deploy ke GitHub Pages
1. Upload seluruh isi folder ini ke repository GitHub.
2. Buka **Settings → Pages**.
3. Pilih **Deploy from a branch**, branch `main`, folder `/ (root)`.
4. Klik **Save** dan tunggu URL Pages aktif.

## Struktur
- `index.html` — game, UI, animasi, cerita, dan logika puzzle.
- `assets/forest-shrine.svg` — ilustrasi latar hutan dan kuil.
- `assets/runes.svg` — sprite sheet enam rune berornamen.
- `assets/forest-fauna.svg` — ilustrasi rusa, kura-kura, dan cahaya hutan.


Aturan kombinasi: setiap rune hanya boleh digunakan satu kali dalam satu tebakan maupun segel rahasia.
