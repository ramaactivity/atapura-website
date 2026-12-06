# Audit atapura.com dengan Fitts, Miller, Postel, dan Peak-End (6 Desember 2026)

Lanjutan audit Jakob (`audit-jakob-law-2026-12-06.md`) dan Hick (`audit-hick-law-2026-12-06.md`). Definisi dan batas tiap
hukum mengikuti PDF Rama "Enam Hukum Desain - Studio Konten" (6 Des 2026):
- **Fitts**: target yang besar dan dekat lebih cepat disentuh.
- **Miller**: ingatan kerja sekitar 4 kelompok, jadi info dipotong per kelompok dan angka ditulis berkelompok serta konsisten.
- **Postel**: longgar menerima masukan, ketat pada keluaran, dan tegas menolak fakta yang salah.
- **Peak-End**: pengalaman dinilai dari puncak dan akhirnya; puncak negatif paling diingat.

**Status 6 Des 2026:** nomor 1–10 dan Postel prioritas 3 (`?merek=` tanpa peduli huruf besar, `?luas=` berkoma) dikerjakan
(DECISIONS 126). Paragraf 80 kata dan remah kecil sengaja dibiarkan.

## Cara cek

Semua di situs live, di HP 390 px kecuali disebut lain.

Fitts:
- Ukuran tiap tautan, tombol, dan isian di 10 halaman.
- Tautan di dalam kalimat tidak dihitung (pengecualian WCAG 2.5.8).
- Jarak antartautan footer, plus kontrol kalkulator dan kotak harga halaman kota.

Miller:
- Semua nomor dan harga di 364 halaman hasil build.
- Kata per subjudul, paragraf terpanjang, dan daftar lebih dari 7 butir di 7 halaman.

Postel:
- 19 alamat yang wajar ditebak orang.
- Parameter `?luas=` dan `?merek=` di /hitung.
- Kode isian kalkulator.
- Teks diperbesar 150% di 5 halaman, dan /hitung tanpa JavaScript.

Peak-End:
- 81 halaman sitemap dibuka satu per satu: galat konsol, respons ≥ 400, gambar gagal, dan blok terakhir sebelum footer.
- Tautan internal di hasil build (282 alamat unik).
- Alur kalkulator sampai tombol WhatsApp.

## Ringkasan

Fondasi teknisnya bersih: 81 halaman tanpa galat, tanpa gambar gagal, tanpa tautan internal rusak, dan tata letak tahan teks
150%. Masalah utamanya:

1. **Kalkulator**, halaman terpenting, punya kontrol paling kecil: tombol −/+ 38 px dan kotak angka 33×24 px. Kotak itu
   juga diam-diam salah membaca luas di atas 999 m², dan membatasi ke 400 m² tanpa tanda.
2. **Footer** adalah akhir dari 72 halaman, tetapi tombol ajakannya hanya tautan setinggi 23 px.
3. **Belasan alamat yang wajar ditebak** berujung 404.
4. **Satuan harga dan nomor WA ditulis dalam beberapa bentuk**, kadang di halaman yang sama.

## Prioritas 1: wajib dibenahi

### 1. Fitts: kontrol kalkulator di bawah ukuran jempol
| Kontrol | Ukuran sekarang | Patokan |
|---|---|---|
| Tombol − / + luas | 38 × 38 px | 44 × 44 px |
| Kotak angka luas (ketuk untuk mengetik) | 33 × 24 px | sekitar 64 × 44 px |
| Jempol slider | 24 × 24 px tampak (lintasan 32 px) | area sentuh 44 px |

Ini kontrol yang paling sering disentuh di halaman yang paling penting untuk penjualan.
*Perbaikan*: tombol 44 px; seluruh kapsul angka bisa diketuk untuk mengetik; area sentuh jempol slider diperluas tanpa
mengubah tampilannya.

### 2. Postel: luas atap dibaca salah tanpa tanda
- Isian luas memotong ketikan jadi 3 digit: **1.200 m² terbaca 120 m²**.
- Angka di atas 400 diam-diam dibatasi jadi 400 m². Orang dengan atap 650 m² melihat estimasi untuk 400 m², tanpa
  peringatan.
- Ini puncak negatif: angka salah yang tampak meyakinkan.

*Perbaikan*:
- Terima sampai 4 digit.
- Bila lebih dari 400, tampilkan catatan "Atap di atas 400 m² dihitung bersama admin", dengan tombol WhatsApp dan tautan
  "Untuk perusahaan".
- Estimasi tetap dibatasi, tetapi batasnya terlihat. Keluaran ketat, masukan dimaafkan.

### 3. Postel: alamat yang wajar ditebak berujung 404
Berujung 404:
- /beranda (Rama sendiri sempat memakainya di Bing), /home
- /harga, /kalkulator
- /kontak-kami, /tentang-kami
- /produk/maxxiroof, /produk/promaxxi (nama seri), /Produk, /produk/Maxxi (huruf besar)
- /area/bogor, /area/tangerang, /area/bekasi, /area/jakarta-selatan

Yang sudah dialihkan: /blog, /artikel, /index.html, dan garis miring di akhir.

*Perbaikan*: pengalihan permanen di `vercel.json`:
- /beranda dan /home → /
- /harga dan /kalkulator → /hitung
- -kami → halamannya
- nama seri → halaman merek
- kota besar → halaman area yang ada (Bogor → Kota Bogor, Tangerang → Kota Tangerang, Bekasi → Kota Bekasi, wilayah
  Jakarta → Jakarta)
- huruf besar di /produk

### 4. Fitts + Peak-End: tombol footer terlalu kecil, padahal footer adalah akhir halaman
- 72 dari 81 halaman diakhiri daftar tautan lain ("Baca juga", "Area lain", "Merek lain") sebelum footer. Jadi footer
  adalah akhir yang sebenarnya.
- Ajakan footer "Hitung estimasi biaya" hanya tautan 153 × 23 px.
- Tautan footer lain setinggi 19 px dengan jarak 5 px, sehingga jarak antarpusatnya 24 px. Itu batas minimum WCAG dan
  rawan salah pencet.

*Perbaikan*:
- Ajakan footer jadi tombol pill 48 px (penutup yang sama di 81 halaman).
- Tautan footer di HP diberi tinggi baris minimal 44 px.

## Prioritas 2: sebaiknya dibenahi

### 5. Peak-End: artikel dan area diakhiri navigasi, bukan tindakan
Kotak "Hitung biaya untuk atap Anda" ada di artikel dan halaman area, tetapi letaknya di atas "Baca juga" / "Area lain".
*Perbaikan*: pindahkan kotak ajakan ke paling akhir, setelah daftar tautan, di kerangka `Artikel.astro` (sekali ubah, 61
halaman). Halaman merek cukup ditutup oleh tombol footer dari nomor 4.

### 6. Peak-End: setelah menekan "Kirim estimasi ke WhatsApp", situs diam
- Teks tombol berubah "Membuka WhatsApp…" selama 2,5 detik, lalu kembali.
- Orang yang kembali ke tab situs tidak melihat tanda apa pun.
- Padahal ini akhir dari perjalanan utama situs.

*Perbaikan*: catatan tetap di bawah tombol, misalnya "WhatsApp sudah terbuka berisi rincian estimasi. Tinggal tekan
Kirim di WhatsApp.", ditambah tautan ke "Setelah estimasi terkirim" (3 langkah yang sudah ada di halaman). Jangan menjanjikan
waktu balas, karena jam kerja belum ditetapkan.

### 7. Miller: nomor WA tampil dua bentuk
- "+62 896-1138-4767" di footer (79 halaman) dan /kontak.
- "0896-1138-4767" di 14 tempat lain dan di isian Google Business Profile.

Keduanya sudah berkelompok, tetapi bentuk yang berganti membuat orang ragu nomornya sama.
*Perbaikan*: halaman Indonesia memakai 0896-1138-4767 (kebiasaan orang Indonesia menyimpan nomor); halaman /en memakai
+62 896-1138-4767. Satu sumber di `bisnis.ts`.

### 8. Miller: satuan harga campur
| Bentuk | Jumlah di build |
|---|---|
| "… ribu" | 279 |
| "… rb" | 382 |
| "… juta" | 38 |
| "… jt" | 12 |

- Sering bercampur di halaman yang sama: Kota Bogor 9 "ribu" dan 7 "rb"; /hitung 2 "ribu" dan 10 "rb".
- Bentuk rentang juga berbeda: "Rp380–430 rb" dan "Rp380 rb – Rp430 rb".
- Membandingkan angka antarhalaman jadi lebih berat.

*Perbaikan*: satu aturan di formatter `harga.ts`:
- teks berjalan memakai "ribu/juta";
- "rb/jt" hanya di angka besar kalkulator, chip, dan tabel sempit;
- rentang selalu "Rp380–430 ribu".

### 9. Fitts: tautan merek di kotak harga halaman kota
Hanya teksnya yang bisa diketuk: tinggi 20 px di baris 49 px; "CTI" cuma 28 × 20 px.
*Perbaikan*: seluruh baris bisa diketuk, seperti tabel area di beranda yang barisnya sudah 334 × 72 px.

### 10. Miller: aksesoris 10 butir tanpa judul kelompok
/produk/aksesoris menampilkan Multiplek, GRC, Underlayer, Membrane torching, Flashing U, Flashing Z, Paku, Skrup, Aluminium
foil, dan Rangka baja ringan dalam satu daftar.
*Perbaikan*: kelompokkan mengikuti lapis pemasangan:
- **Alas**: multiplek, GRC.
- **Lapis kedap**: underlayer, membrane torching, aluminium foil.
- **Penutup tepi**: flashing U, flashing Z.
- **Pengikat**: paku, skrup.
- **Rangka**: baja ringan.

## Prioritas 3: boleh nanti

- **Postel**: `/hitung?merek=maxxi` (huruf kecil) dan `?luas=120,5` diabaikan diam-diam. Terima tanpa peduli huruf besar,
  dan koma dibulatkan.
- **Miller**: paragraf terpanjang sekitar 80 kata (artikel "Atap bitumen adalah" dan AHSP), kira-kira 12 baris di HP. Pecah
  saat artikelnya diperbarui.
- **Fitts**: remah setinggi 21 px di kiri atas (zona jempol tersulit). Biarkan: remah memang konvensi kecil, dan navigasi utama
  ada di tab bawah.

## Yang sudah sesuai (pertahankan)

Fitts:
- Hitung dan Chat ada di tab bawah HP, zona jempol.
- Tombol utama 48 px; tombol Menu 44 px efektif.
- Baris tabel area beranda bisa diketuk seluruhnya.
- Harga + tombol di bawah galeri merek (DECISIONS 124).

Miller:
- Artikel bersubjudul tiap sekitar 130–210 kata.
- "Sudah termasuk / Belum termasuk" dikelompokkan.
- Harga per kelas.
- Nomor selalu ditulis berkelompok.

Postel:
- Teks 150% tidak merusak 5 halaman yang diuji.
- Tanpa JavaScript, kalkulator tetap menampilkan angka.
- Nomor WA di isian menerima spasi, strip, maupun +62, dan dinormalkan di Ops.
- Animasi dikurangi bila pengguna meminta (prefers-reduced-motion).

Peak-End:
- Puncak yang jelas: kartu hasil kalkulator dengan angka besar dan rincian termasuk/belum termasuk.
- Tidak ada puncak negatif teknis di 81 halaman.
- Halaman 404 ramah, dengan 5 jalan keluar.
- Label "Ilustrasi, bukan proyek Atapura" mencegah puncak negatif soal kejujuran.
