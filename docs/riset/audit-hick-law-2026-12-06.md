# Audit atapura.com dengan Hick's Law (6 Desember 2026)

**Hick's Law**: waktu orang mengambil keputusan naik seiring jumlah pilihan yang setara di depannya. Ada tiga hal yang
memperberat: pilihan yang tidak bisa dibedakan, dua pilihan yang ternyata menuju tempat yang sama, dan urutan yang tidak
bisa ditebak. Ada juga tiga hal yang meringankan: satu pilihan utama yang jelas, pilihan bawaan yang sudah terpilih, dan
pengelompokan (5 merek dibaca sebagai 4 kelas harga).

Cara cek: situs live setelah DECISIONS 124, 11 halaman (beranda, /produk, /produk/maxxi, /hitung, /panduan, 1 artikel,
/area, /area/kota-bogor, /kontak, /garansi, /perusahaan), di HP 390 px dan laptop 1230 px. Yang dihitung lewat Chrome
headless:
- semua tautan & tombol di `main`, beserta tujuannya;
- jumlah pilihan di layar pertama;
- jumlah tombol utama (pill) per halaman;
- aksi per bagian di beranda, kalkulator, dan halaman merek;
- isi menu HP dan footer.

**Status 6 Des 2026:** nomor 1–5 dikerjakan (DECISIONS 125). Urutan area memakai JaBoDeTaBek dengan kawasan di akhir (lihat alasannya di DECISIONS).

## Ringkasan

Fondasinya sudah benar: seluruh situs bermuara ke **dua aksi saja**, Hitung biaya dan WhatsApp. Ini contoh terbaik
Hick's Law di situs ini, jadi jangan ditambah aksi ketiga.
- Layar pertama beranda di HP berisi **1 tombol**.
- Kalkulator hanya minta **2 isian** dan merek sudah terpilih.
- Harga dikelompokkan jadi **4 kelas**, bukan 5 merek lepas.

Yang memperlambat keputusan:
- Pilihan kembar: dua tautan dengan nama berbeda ke tujuan yang sama, di menu HP dan footer.
- 5 chip merek di kalkulator tanpa petunjuk bedanya.
- Urutan daftar area yang tidak bisa ditebak.
- Halaman Panduan yang langsung menyajikan 44 artikel tanpa titik mulai.

## Angka per halaman

| Halaman | Pilihan di layar pertama (HP / laptop) | Total aksi di isi halaman | Tombol utama |
|---|---|---|---|
| Beranda | 1 / 6 (Hitung + 5 logo merek) | 42 / 59 sepanjang ±10 layar | Hitung, Minta penawaran, Chat WA |
| /hitung | 11 / 6 | 25 | Kirim estimasi ke WA |
| /produk/maxxi | 4 / 9 | 24 / 27 | Hitung dengan Maxxi, Tanya WA |
| /produk | 9 / 9 | 28 | Tanya lewat WA |
| /panduan | 12 / 13 | 53 | – |
| Artikel | 3 / 3 | 50 / 60 | Hitung biaya (AKAL), Tanya WA |
| /area | 3 / 7 | 20 | Hitung estimasi biaya |
| /kontak | 3 / 7 | 9 | Chat WA |
| /garansi, /perusahaan | 1 / 1 | 3–5 | 1 tombol |

## Prioritas 1: wajib dibenahi

### 1. Menu HP: 14 pilihan, 2 di antaranya kembar
Lembar menu berisi 11 tautan, 2 tombol, dan "Tutup". Pilihan yang kembar:
- "Hitung biaya" (daftar) dan "Hitung estimasi biaya" (tombol) sama-sama ke /hitung.
- "Pilih merek" (/#merek) bersaing dengan "Produk & layanan", yang sudah memuat semua merek.

*Perbaikan*: hapus "Hitung biaya" dari daftar (tombol hijau tetap) dan hapus "Pilih merek". Daftar jadi 9 tautan + 2 tombol.
Tujuannya tetap lengkap, pilihannya berkurang 2.

### 2. Kalkulator: 5 merek setara tanpa petunjuk
Isian merek berupa 5 chip polos (Javabitumen, Maxxi, CTI, Victory, Tegola). Pengunjung awam belum kenal merek, jadi
mencoba satu per satu. Kelas harganya baru terlihat jauh di bawah, di tabel "Harga terpasang per m²".
- *Perbaikan*: tulis kelas harga kecil di bawah nama tiap chip (Ekonomis, Ekonomis, Menengah, Atas, Premium).
- Datanya sudah ada di tabel halaman yang sama, dan urutannya sudah termurah ke termahal.
- Pilihan bawaan CTI (menengah) dipertahankan.

## Prioritas 2: sebaiknya dibenahi

### 3. Footer: 30 tautan, 5 di antaranya kembar
- /hitung dua kali: "Hitung estimasi biaya" dan "Hitung biaya".
- /perusahaan dua kali: "Proyek perusahaan" dan "Untuk perusahaan".
- "Pasang atap baru" dan "Ganti atap lama" sama-sama ke /#layanan. Dua pilihan yang tampak berbeda berujung di tempat yang
  sama, padahal kartu layanan menautkan keduanya ke panduan masing-masing.
- WhatsApp & email muncul dua kali: baris teks dan baris ikon.

*Perbaikan*: buang duplikat. Tautan layanan di footer memakai tujuan yang sama dengan kartu layanan (`layanan` di
`src/data/produk.ts`, satu sumber).

### 4. Urutan area tidak bisa ditebak
Urutannya sekarang: Jakarta, Kota Bogor, Rancamaya, Kabupaten Bogor, Sentul, Kota Tangerang, Kabupaten Tangerang,
Tangerang Selatan, Depok, Kota Bekasi, Kabupaten Bekasi. Rancamaya & Sentul (kawasan di Bogor) disejajarkan dengan kota.
Orang mencari kotanya sendiri; pencarian cepat hanya bila urutannya bisa ditebak.

*Perbaikan*: di /area dan beranda, kelompokkan per kota besar:
- Jakarta
- Bogor (Kota, Kabupaten, Sentul, Rancamaya)
- Depok
- Tangerang (Kota, Kabupaten, Selatan)
- Bekasi (Kota, Kabupaten)

Bogor tetap tampil kedua, jadi penekanan Bogor (DECISIONS 101, 122) tidak hilang.

### 5. Panduan: 44 artikel tanpa titik mulai
Pengelompokan per kategori sudah membantu, tapi pembaca baru langsung disodori 8 kategori dan 44 judul. Dua kategori
terlalu kecil: Proyek (1 artikel) dan Usaha (2).

*Perbaikan*:
- Gabung keduanya jadi "Proyek & usaha", sehingga chip jadi 7.
- Tambah baris "Mulai dari sini" berisi 3 artikel yang paling banyak dicari, menurut data Search Console. Daftar 3 artikel
  itu diperbarui manual.

## Tidak perlu diubah

- Beranda di laptop: 5 logo merek di bawah hero ikut terhitung pilihan, tapi tombol Hitung jelas paling menonjol.
- /produk/maxxi: 12 contoh warna adalah informasi, bukan keputusan yang harus diambil di situs.
- /kontak di laptop: 7 pilihan, tetapi "Chat WhatsApp" satu-satunya tombol utama; email, peta, dan media sosial tampil
  sebagai tautan sekunder.

## Yang sudah sesuai Hick's Law (pertahankan)

- Dua aksi untuk seluruh situs: Hitung biaya dan WhatsApp. Tab bawah HP menaruh keduanya di jangkauan jempol.
- Layar pertama beranda HP berisi satu tombol, "Hitung estimasi biaya".
- Kalkulator: 2 isian (luas, merek), merek sudah terpilih, nama & nomor ditandai opsional, satu tombol hasil.
- Bagian "Merek & harga" beranda menyajikan 4 kelas (Ekonomis–Premium), bukan 5 merek lepas.
- Area di beranda: 6 daerah + "Lihat 5 daerah lainnya" (sisanya dibuka bila perlu).
- Halaman merek: satu tombol utama (Hitung) dan satu sekunder (WA), hierarkinya jelas.
- /garansi dan /perusahaan: satu tombol per halaman.
