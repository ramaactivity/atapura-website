# Artikel andalan pesaing di halaman 1 — riset 17 Desember 2026

Permintaan Rama (17 Des): "riset artikel yang ada di kompetitor dan muncul di halaman pertama. kita bikin artikel yang serupa
tapi lebih baik, kita saingi artikel andalan mereka."

## Cara
1. **Daftar artikel pesaing dari sitemap** (curl, 17 Des): Dokter Atap 36, Atap Omah 178, Maxxiroof 39, CTI Indonesia 26,
   Tegola Indonesia 17, Roofing Indonesia 15, Indobitumen 92, Ilham Plafon 40, gnetindonesia 652 (umum), amanahkonstruksi 774
   (banyak halaman kota "harga/jasa pasang atap bitumen {kota}"), depobitumen 7.
2. **Dicocokkan dengan 57 artikel kita** → topik pesaing yang belum kita punya halamannya.
3. **Halaman 1 google.co.id** dibaca lewat Chrome Rama (`hl=id&gl=id&pws=0`), **19 kata kunci**, tanpa captcha.
   SerpApi tidak dipakai (jatah habis sampai 22 Des). GSC 17 Nov–15 Des hanya 116 pasangan kueri–halaman (terlalu tipis).
4. Artikel pesaing yang menang dibaca isinya (jumlah kata, subjudul, tabel).

atapura.com tidak masuk 9 besar di satu pun dari 19 kata kunci.

## Halaman 1 per kata kunci
| Kata kunci | Pemenang (urut) | Artikel kita | Bacaan |
|---|---|---|---|
| genteng aspal 3 tab vs architectural | **dokteratap #1**, sisanya situs AS diterjemahkan Google | — | **Celah. Dikerjakan 17 Des** |
| cara membedakan atap bitumen asli dan palsu | tegolaindonesia, **dokteratap ×2** (sertifikat, baik-buruk), alderon, reel IG | cara-memilih-atap-bitumen (sebagian) | Celah sedang: perkuat artikel memilih |
| perbedaan atap bitumen murah dan mahal | **dokteratap #1** dan #3, tegola, onduline, brighton | cara-memilih-atap-bitumen (sebagian) | idem (satu klaster dengan baris di atas) |
| komposisi atap bitumen | **dokteratap #1**, maxxiroof, onduline, atapomah | atap-bitumen-adalah (sekilas) | Celah: bagian "bahan & komposisi" |
| pasir genteng aspal rontok | FB grup, TikTok ×2, YouTube, dokteratap, FB | perawatan (sekilas) | Lemah; klaim "rontok normal" kini bersumber IIBEC *Interface* 2004 (lihat target 5) |
| bocor bukan dari atap | **dokteratap #1**, atapomah #2, hissan, IG | atap-bocor-penyebab (sebagian) | Celah sedang: bagian/artikel "rembes bukan dari atap" |
| faktor umur atap bitumen | **dokteratap #1**, ataprumahkita, atapomah, situs AS | atap-bitumen-tahan-berapa-lama | Ada; cek ulang posisi setelah DECISIONS 146 |
| kelebihan dan kekurangan atap bitumen | **dokteratap #1**, detik, gnet, gramedia, YouTube, dekoruma | ada (2 tabel, 5 sumber) | Kalah otoritas, bukan isi |
| harga jasa pasang atap bitumen | ilhamplafon, **dokteratap**, atapomah, scribd | ongkos-jasa-pasang | Kalah otoritas |
| kemiringan atap bitumen | **dokteratap #1**, archify, maxxiroof, atapomah, onduline | kemiringan-atap-bitumen-minimal | Kalah otoritas |
| cara memilih atap bitumen | maxxiroof, **dokteratap**, sika, atapomah | cara-memilih-atap-bitumen | Kalah otoritas |
| atap bitumen terbaik | cariproperti, maxxiroof, onduline, tokopedia, dokteratap | perbandingan-merek | Kalah otoritas |
| jenis atap bitumen | gnet, gramedia, brighton, pgnlng, indobitumen, maxxiroof | atap-bitumen-genteng-aspal-sirap-shingle | Kalah otoritas |
| syarat pemasangan atap bitumen | maxxiroof, atapomah, PDF SNI onduline, scribd | cara-pasang / lima-lapis | Kalah otoritas |
| atap bitumen vs spandek | juraganmaterial, depobitumen, IG, pikiran-rakyat, onduline, atapomah | atap-bitumen-vs-upvc-spandek | Kalah otoritas |
| underlayer atap bitumen | tokopedia, shopee, ct-i.co.kr, dokteratap (produk), atapomah | underlayer-atap-bitumen | Kalah otoritas |
| paku atap bitumen | marketplace ×4, dokteratap (produk) | — | Niat beli barang; bukan target artikel |
| ventilasi atap bitumen | roof-online, IG, TikTok, dokteratap (aksesoris), onduline | — | Lemah; turbin ventilator, bukan bitumen. Nanti |
| atap bitumen kubah masjid | mustakagroup, IG ×3, FB, kontraktor kubah | — | Bukan layanan Atapura (kubah) → lewati |

## Pola
- **Dokter Atap** memegang #1 di 7 dari 19 kata kunci dengan artikel lama (±2020) sepanjang **±580–810 kata (yang diukur), tanpa tabel,
  tanpa sumber**, sering berisi contoh Amerika. Kekuatannya umur domain dan tautan masuk, bukan isi.
- Di kata kunci yang sudah kita punya artikelnya, isi kita lebih lengkap tetapi belum masuk 10 besar → penahannya sinyal
  luar (Bing: 0 tautan masuk, belum ada Google Business Profile), sama dengan kesimpulan DECISIONS 135. Menambah kata tidak
  menolong; yang menolong: tautan masuk, GBP, ulasan, video pendek.
- Jadi "menyaingi andalan mereka" paling cepat di topik yang **belum kita punya halamannya** dan halaman 1-nya diisi artikel tipis.

## Target (urut)
1. ✅ **3-tab vs laminated (architectural)** — `/panduan/genteng-aspal-3-tab-vs-laminated`, tayang 17 Des (DECISIONS 147).
   Pembeda: tabel data pabrik Maxxiroof vs Promaxxi, selisih harga per merek dari Ops (Maxxi Rp0, Tegola +Rp84,5 rb,
   Victory +Rp100 rb per m²), contoh atap 100 m², berat & rangka, kemiringan Tegola Master 19°, diagram potongan.
2. ✅ **Membedakan atap bitumen bagus vs jelek / murah vs mahal / asli vs palsu** — `cara-memilih-atap-bitumen` diperkuat
   17 Des (DECISIONS 148): judul/jawaban/FAQ memuat frasa klaster, tabel label bundel vs data pabrik, jalur garansi resmi,
   cek sertifikat ke penerbit, cek fisik saat barang datang (ARMA). Nomor batch tidak ditulis (tanpa sumber pabrik).
3. ✅ **Komposisi/bahan atap bitumen** — bagian baru "Komposisi bahan atap bitumen" di `atap-bitumen-adalah`, 17 Des
   (DECISIONS 149): diagram potongan, tabel lapisan-bahan-fungsi, SBS vs oksidasi, tabel bahan per merek.
4. ✅ **Bocor bukan dari atap** — artikel baru `/panduan/bocor-bukan-dari-atap`, 17 Des (DECISIONS 150): tabel "kapan air
   muncul", AC (LG Indonesia), uji meteran (EPA), 4 jenis lembap (pemerintah Inggris), embun (ARMA), gambar potongan rumah.
5. ✅ **Pasir genteng aspal rontok** — artikel baru `/panduan/pasir-genteng-aspal-rontok`, 17 Des (DECISIONS 151). Sumber primer ketemu 17 Des: IIBEC *Interface* Sept 2004 (Corbin), "Some granule loss can be
   expected… This is normal… unless… granule voids or missing areas or the loss continues significantly after the first year"
   (detail di product-knowledge klaim 8). Siap ditulis.
   Yang sudah bersumber: ARMA FAQ "excessive loss of the protective mineral granules" = tanda atap perlu diganti; menggosok
   dan semprotan bertekanan tinggi melepas butiran.

Ulang cek halaman 1 untuk kata kunci baris 1 sekitar 31 Des (dua minggu setelah tayang), ≤ 30 pencarian per sesi.
