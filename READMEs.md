# Rune Sealer — The Forest Trial

Puzzle deduksi kombinasi rune dengan petunjuk angka **G** (green/exact) dan **Y** (gold/misplaced), terinspirasi dari mekanisme permainan tebak-segel klasik. Seluruh ilustrasi rune dan latar hutan adalah aset SVG original yang disertakan di folder `assets/`.

## Fitur
- Mode 3 Rune (Novice) dan 5 Rune (Master).
- 6 simbol rune dengan warna dan bentuk yang berbeda.
- Petunjuk numerik G dan Y pada setiap tebakan.
- Maksimal 10 percobaan.
- Riwayat tebakan, nomor percobaan, dan jumlah kesempatan tersisa.
- Layout responsif untuk desktop dan ponsel.
- Tidak membutuhkan framework, database, atau dependency eksternal.

## Menjalankan
Buka `index.html` di browser. Untuk menguji secara lokal, bisa juga menggunakan Live Server.

## Deploy ke GitHub Pages
1. Upload seluruh isi folder ini ke repository GitHub.
2. Buka **Settings → Pages**.
3. Pilih **Deploy from a branch**, branch `main`, folder `/ (root)`.
4. Klik **Save** dan tunggu URL Pages aktif.

## Struktur
- `index.html` — game, UI, dan logika puzzle.
- `assets/forest-shrine.svg` — ilustrasi latar hutan dan kuil.
- `assets/runes.svg` — sprite sheet enam simbol rune.
