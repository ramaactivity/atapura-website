# Audit atapura.com dengan Jakob's Law (6 Desember 2026)

**Jakob's Law**: orang menghabiskan sebagian besar waktunya di situs dan aplikasi *lain*, jadi mereka berharap situs kita
bekerja seperti yang sudah mereka kenal. Pembanding pengunjung Atapura: Tokopedia/Shopee (halaman produk, harga, tombol),
Gojek/Grab (bilah tab bawah), WhatsApp (tombol chat hijau), situs kontraktor/toko bangunan lokal (menu Tentang & Kontak),
dan hasil Google lokal (harga + kontak langsung terlihat).

Cara cek: situs live, 9 halaman (beranda, /produk, /produk/maxxi, /hitung, /panduan, 1 artikel, /area/kota-bogor, /kontak,
/cara-kerja), lebar HP 390 px dan laptop 1230 px, Chrome headless + probe DOM (posisi elemen dalam px, label menu, tautan,
remah, kontrol form), plus uji klik menu HP, halaman 404, dan footer. Tangkapan layar di scratchpad sesi (tidak di-commit).

**Status 6 Des 2026:** prioritas 1–3 dikerjakan (DECISIONS 124), kecuali kotak cari artikel (nomor 7).

## Ringkasan

Situs sudah patuh pada hampir semua konvensi besar. Pelanggaran terbesar: **satu halaman dipanggil dengan nama berbeda di
tiga navigasi**. Orang mengenali tujuan dari kata, jadi nama yang berganti-ganti terasa seperti halaman berbeda. Kedua:
**di HP, harga dan tombol di halaman merek & kota baru muncul setelah digulir**. Di marketplace, harga ada tepat di bawah foto.

## Prioritas 1: wajib dibenahi

### 1. Satu halaman, banyak nama

| Tujuan | Menu laptop | Menu HP (lembar) | Tab bawah HP | Judul / remah / footer |
|---|---|---|---|---|
| /panduan | Artikel | Artikel | – | **Panduan** |
| /produk | Produk & layanan | Produk & layanan | **Merek** | Produk & layanan |
| /garansi | Garansi | **Bayar & garansi** | Garansi | footer: **Biaya & garansi** |
| /area | – | **Area survey** | – | **Area layanan** |

Tab "Merek" makin meleset sejak hari ini: /produk sekarang dibuka dengan Layanan (DECISIONS 123), jadi orang yang mengetuk
"Merek" justru melihat jasa dulu.

*Perbaikan*: satu nama per tujuan, di semua tempat (`src/components/Header.astro` baris 33–52 + label tab, footer):
- /panduan → **Panduan** (URL, H1, remah, footer, dan SEO sudah memakai kata ini).
- /produk → tab bawah **Produk** (versi pendek "Produk & layanan").
- /garansi → **Garansi** di menu HP; judul kolom footer boleh tetap "Biaya & garansi" karena isinya memang termin + garansi.
- /area → **Area layanan** di menu HP.

### 2. HP: harga & tombol di bawah lipatan

- /produk/maxxi: harga "Rp380–430 ribu per m²" pertama kali muncul di y = 829 px. Layar 844 px dikurangi tab bawah
  (mulai 795 px), jadi harga **tidak terlihat** tanpa digulir. Di atasnya: remah, judul, foto besar, paragraf, tabel spek.
- /area/kota-bogor: harga pertama di y = 906 px; layar pertama habis untuk judul, penulis, tanggal, dan foto hujan.
  Pengunjung kota datang dari Google dengan kueri "harga" dan "bogor"; hasil lokal di Google menampilkan harga dan
  kontak langsung.

*Perbaikan*: di HP, satu baris harga + tombol "Hitung biaya dengan Maxxi" tepat di bawah judul/foto halaman merek (seperti
blok harga Tokopedia). Halaman kota: ringkasan harga per m² + tombol hitung sebelum foto, atau foto dipendekkan.

## Prioritas 2: sebaiknya dibenahi

### 3. Remah tidak berakhir di halaman ini
- Kota Bogor tampil "Beranda / Area layanan / **Jabodetabek**". Bagian terakhir itu label wilayah, bukan halaman yang sedang
  dibuka. Konvensinya bagian terakhir = halaman ini → "Beranda / Area layanan / Kota Bogor".
- Artikel tampil "Beranda / Panduan / **Teknis**", padahal data terstruktur (JSON-LD) diakhiri judul artikel. Samakan:
  bila "Teknis" dipertahankan, jadikan tautan ke kategori itu di /panduan.

### 4. Tidak ada "Tentang" dan "Kontak" di menu atas
Orang yang mengecek "ini perusahaan beneran?" biasanya mencari di menu atas situs kontraktor. Di Atapura keduanya hanya ada
di footer (laptop dan HP). Kontak memang terwakili tombol WhatsApp, tapi "Tentang" tidak.
*Perbaikan*: tambah "Tentang" di menu HP dan laptop. Di laptop, "Beranda" bisa dilepas supaya menu tidak bertambah
panjang, karena logo sudah membawa ke beranda (kebiasaan umum).

## Prioritas 3: boleh nanti

5. **Tombol "Chat WhatsApp" di laptop** berwarna gelap tanpa logo WA. Orang Indonesia mengenali tombol WA dari logonya.
   Tab bawah HP sudah memakai logo. Tambahkan ikon WA kecil di tombol laptop, warna tetap ikut merek.
6. **"Hitung AKAL" vs "Hitung biaya"**: menu memakai "Hitung biaya", tapi halaman kota dan beberapa artikel memakai
   "Buka Hitung AKAL". Nama merek boleh ada, tapi kata umum yang dikenal duluan: "Hitung biaya (AKAL)".
7. **Belum ada kotak cari artikel** (44 artikel, 8 chip kategori). Masih wajar. Tambahkan saat artikel lewat ±80, karena
   pembaca blog terbiasa mencari.

## Yang sudah sesuai kebiasaan (pertahankan)

- Logo di kiri atas, membawa ke beranda. Header menempel saat digulir, halaman aktif ditandai.
- HP: tombol "Menu" (ikon + kata) di kanan atas. Lembar menu dari bawah, tertutup bila mengetuk di luar.
- Bilah tab bawah dengan tombol WA bulat di tengah. Polanya sudah dihafal pengguna Gojek, Shopee, dan Tokopedia.
- Halaman merek di laptop meniru tata letak marketplace:
  - kiri: galeri foto dengan thumbnail;
  - kanan: kotak harga, tombol utama, tombol WA, dan centang garansi & survey.
- Kalkulator memakai tombol −/+ dan chip merek seperti keranjang marketplace. Tanpa kontrol bawaan browser.
- Remah di semua halaman selain beranda, lengkap dengan data terstruktur.
- Footer lengkap: layanan, panduan, area, WhatsApp, email, alamat, nomor telepon, dan Tentang.
- Halaman 404 ramah, dengan 5 jalan keluar (beranda, hitung, produk, panduan, area).
- Tautan di isi artikel bergaris bawah.
- Harga ditulis "Rp380–430 ribu per m²", format yang biasa di marketplace bahan bangunan.
