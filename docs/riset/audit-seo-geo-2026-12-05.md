# Audit SEO & GEO — 5 Desember 2026: kenapa belum ada pengunjung, peringkat, dan kutipan AI

Pertanyaan Rama: situs sudah rapi dan cepat, kenapa pengunjung masih sedikit, belum halaman pertama, jarang dikutip AI?

Sumber data (semua ditarik 5 Des 2026, tidak ada angka tebakan):
- Google Search Console API (properti `sc-domain:atapura.com`, 15 Nov–5 Des): tayang, klik, posisi per kueri/halaman/perangkat, status sitemap.
- Ops `seo_checks` putaran 30 Nov 06:00 WIB (SerpApi, google.co.id, lokasi Jakarta, **10 hasil teratas saja**): 27 kata kunci + sumber AI Overview.
- Ops `website_visits` & `website_events` 30 hari (beacon situs).
- Situs live: robots.txt, sitemap (81 URL), HTML beranda/artikel/area, JSON-LD.
- Wayback Machine (umur domain kita & pesaing), isi repo (`src/content/*`).

---

## 1. Kesimpulan singkat

Masalah utamanya **bukan teknis dan bukan desain**. Situs ini secara teknis sehat (terindeks 79/81, sitemap 0 error, Lighthouse 96–100,
schema lengkap). Yang kurang adalah hal-hal yang tidak bisa dibuat dengan kode:

1. **Domain baru berumur 12 hari** (live 23 Nov 2026, Wayback tidak punya arsip sebelum itu). Pesaing utama 1–8 tahun.
2. **Belum ada sinyal dari luar**: tidak ada Google Business Profile, ulasan, tautan dari situs lain, proyek asli, foto asli, video.
3. **AI dan Google mengutip saluran yang belum kita isi**: Instagram, YouTube, TikTok, Tokopedia/Shopee, dan Google Maps.
4. **Angka di dashboard Ops terlihat lebih baik/buruk dari aslinya** — sebagian besar "pengunjung" adalah tim sendiri dan bot.

Pola yang terlihat (long-tail mulai masuk 10 besar, kata kunci utama masih di posisi 56–86) adalah pola normal situs baru, bukan tanda situsnya rusak.

---

## 2. Apa yang sebenarnya terjadi (data)

### 2a. Search Console, 22 Nov–3 Des
- Total **324 tayang, 6 klik** (HP 185 tayang posisi rata-rata 12,8; laptop 138 tayang posisi 27,1). Tayang harian datar di 20–48.
- Sitemap: 80 URL dikirim, terakhir diunduh Google 3 Des, 0 error. Pengecekan URL di Ops: 79/81 sudah di indeks.
- **Long-tail sudah di 10 besar** (posisi rata-rata): warna atap minimalis 2,8 · /tentang 2,8 · apakah atap bitumen panas 3,3 ·
  biaya atap per ukuran 4,3 · ganti atap asbes 4,4 · bitumen vs uPVC/spandek 4,5 · tahan berapa lama 4,7 (2 klik) ·
  analisa harga satuan 5,8 · /produk/maxxi 6,9 · /area/kota-bogor 6,8 · perbandingan merek 7,3.
- **Kata kunci uang masih jauh**: atap bitumen 60 · harga atap bitumen 56 · harga atap bitumen per m2 61 · berapa harga atap bitumen
  per m2 81 · jasa pasang atap bitumen 75,5 · atap bitumen jakarta 57 · jual atap bitumen jakarta 100 · genteng tegola 83,8.
- Merek sendiri: kueri "atapura" posisi 8,5 (belum nomor 1 untuk namanya sendiri — wajar tanpa GBP dan tanpa sebutan di luar situs).
- Halaman dengan tayang terbanyak = `/en/guides/best-roof-tropical-climate` (71 dari 324 = 22%) untuk kueri bahasa Inggris global
  ("roofing companies near me", "gutters near me", "independent roofing contractors") — bukan pembeli Jabodetabek.

### 2b. Siapa yang menang (SerpApi 30 Nov, 27 kata kunci, 25 ber-AI Overview)
- Atapura **0/27 di 10 besar**, dikutip AI Overview 0/25.
- Paling sering di 10 besar: dokteratap.co.id 17 · **instagram.com 16** · tokopedia 10 · facebook 10 · id.onduline 9 · ataprumahkita 8 ·
  maxxiroof 8 · atapomah 7 · ctiindonesia 6 · shopee 6.
- Paling sering dikutip AI Overview: **instagram.com 18** · dokteratap 12 · **youtube 9** · atapomah 7 · **tokopedia 7** · onduline 7 ·
  **tiktok 4** · facebook 4. Hampir separuh kutipan AI berasal dari media sosial, video, dan marketplace.
- "atap bitumen", "harga atap bitumen per m2", "underlayer", "genteng aspal": 3 teratas = Shopee/Tokopedia (orang mau beli barang).
- "jasa renovasi atap bogor/depok/tangerang", "tukang atap bocor jakarta": instagram, atapin.id, tukangatap — hasil lokal; tanpa GBP kita tidak ikut paket peta.
- Umur domain pesaing (arsip pertama Wayback): atapomah 2018 · dokteratap 2020 (466 URL di sitemap) · ilhamplafon 2020 ·
  spesialisatapbitumen 2021 · ataprumahkita 2023 · atapin.id 2025. Atapura: 23 Nov 2026.

### 2c. Pengunjung asli (Ops, 30 hari: 206 buka halaman, 105 pengunjung harian)
- 132 dari 206 (64%) terjadi 23–25 Nov, hari situs dibuka dan dites. Pengunjung terberat semuanya "Langsung", laptop/HP di Bogor,
  Depok, Takokak, 6–14 halaman per orang per hari = pola tim mengecek situs sendiri.
- ±38 kunjungan dari kota pusat data (Council Bluffs, Boardman, Ashburn, Singapore, Shanghai, Burnaby, Centreville, London) = bot/pratinjau tautan.
- Dari Google: 16 kunjungan dalam 30 hari. Facebook 7, Instagram 1, AI 1.
- **8 klik WhatsApp semuanya 23–25 Nov** (hari uji). Sejak 26 Nov: 0 klik WA. Kemungkinan besar belum ada lead asli dari situs.
- Sejak 26 Nov lalu lintas asli ±2–13 kunjungan/hari.

### 2d. Yang dashboard tidak tangkap
- "Di 10 besar 0 dari 27" hanya melihat 10 hasil teratas, seminggu sekali, dari Jakarta. Posisi 11–100 tidak terlihat (GSC yang melihatnya).
- "Atapura dikutip AI 0" hanya mengukur AI Overview untuk 27 kueri Indonesia. GSC mencatat kueri lanjutan khas Google AI Mode
  ("ada gambar nya?", "foto donk", "di indonesia ada?", "rekomendasikan solusi atap yang mengurangi panas…") di posisi 3–7: halaman
  Inggris kita sudah muncul di percakapan AI Mode, walau kecil dan bukan pasar sasaran.

---

## 3. Penyebab, dilihat dari tiap sudut pandang

### Google (algoritma peringkat)
1. **Kepercayaan domain belum terbentuk.** Domain baru tanpa riwayat dan tanpa tautan masuk. Untuk kueri komersial bersaing
   (harga, jasa, jual), Google mengutamakan situs yang sudah lama dipercaya. Ini butuh waktu bulanan, tidak bisa dipercepat dengan menambah artikel.
2. **Tidak ada tautan dari situs lain** (backlink). Pesaing punya tautan dari marketplace, distributor, direktori, media sosial.
3. **Niat pencarian tidak cocok untuk sebagian kata kunci.** "atap bitumen" dan "harga per m2" didominasi marketplace karena orang
   mau membeli barang. Artikel sebagus apa pun sulit mengalahkan Tokopedia di kueri itu; jalurnya adalah punya listing di sana.
4. **Lonjakan konten di hari pertama.** 41 artikel tayang dalam dua borongan (18 bertanggal 3 Nov, 18 bertanggal 25 Nov), padahal domain baru
   dibuka 23 Nov. Dari kacamata Google, ±40 artikel muncul sekaligus di situs berumur nol hari, 48 dari 49 sampulnya gambar AI. Ini bukan
   penalti, tapi membuat Google berhati-hati sampai ada sinyal lain (kunjungan nyata, tautan, sebutan merek).
5. **Beberapa halaman harga bisa saling berebut.** harga-atap-bitumen-per-m2 (posisi 60), biaya-atap-rumah-per-ukuran (4,3),
   ukuran-harga-genteng-aspal-per-lembar (54,8), analisa-harga-satuan (5,8), /hitung (27,3). Perlu dipantau; belum terbukti kanibal.

### Google lokal (Maps / paket peta)
- **Belum ada Google Business Profile.** Untuk "jasa … bogor/jakarta/depok", Google menampilkan peta + 3 usaha sebelum hasil biasa.
  Tanpa GBP kita tidak bisa masuk sama sekali, dan Gemini/AI Overview juga membaca data GBP dan ulasannya.
- Alamat di situs = Cisarua (Kab. Bogor). Bila GBP dibuat sebagai usaha area layanan (alamat disembunyikan), wilayah layanan Jabodetabek tetap bisa dicantumkan.

### AI (ChatGPT, Gemini, Perplexity, AI Overview)
- AI mengutip yang **sudah sering disebut di banyak tempat**. Nama Atapura belum disebut di mana pun selain situsnya sendiri (IG dibuat 4 Des, postingan pertama 5 Des https://www.instagram.com/p/DgkO23flsBZ/,
  YouTube belum ada, marketplace belum tayang, ulasan belum ada).
- AI Overview Indonesia untuk topik atap mengutip Instagram 18× dari 25 kueri. Reel pendek berisi jawaban + angka adalah format yang paling sering dikutip.
- **Bing (sumber ChatGPT search & Copilot) hampir kosong** — tangkapan Bing Webmaster dari Rama 5 Des: hanya **1 URL terindeks** (beranda,
  ditemukan 25 Nov, dirayapi 26 Nov), 0 tayang, 0 klik, 0 kutipan AI (AI Performance), 0 backlink, dan **sitemap belum terdaftar**
  ("Known sitemaps –"; impor dari Search Console tidak membawa sitemap). IndexNow tercatat 1,4 ribu kiriman untuk situs 81 URL karena
  `npm run indexnow` dulu mengirim semua URL tiap dijalankan; Bing meminta hanya URL yang berubah. Skrip dibetulkan 5 Des (default: URL
  ber-lastmod ≤ 3 hari). Inspeksi `http://atapura.com` "redirect" itu normal (diarahkan ke https); yang perlu diinspeksi `https://atapura.com/`.
- llms.txt dan robots.txt sudah benar (semua bot AI boleh masuk). Itu syarat, bukan pendorong.

### Calon klien (E-E-A-T: pengalaman, keahlian, kepercayaan)
- Belum ada proyek selesai yang ditampilkan, belum ada foto asli, belum ada ulasan. Penulis artikel = organisasi "Atapura", bukan orang
  dengan pengalaman nyata. Untuk belanja jutaan rupiah, Google dan pembeli sama-sama mencari bukti "pernah mengerjakan".
- NIB/NPWP belum terisi (menunggu akta).

### Teknis (bukan penyebab)
- robots.txt membuka semua, sitemap 0 error, canonical benar, H1 beranda memuat kata kunci, JSON-LD lengkap (RoofingContractor, FAQPage,
  Article, BreadcrumbList, Service), Lighthouse HP 96–100, 0 tautan rusak (cek 25 Nov). Tidak ada yang perlu dikejar di sini.

### Sasaran pasar
- 22% tayang datang dari halaman Inggris untuk pencari luar negeri.
- 6 halaman area di luar Jabodetabek (Palembang, Batam, Bali, Balikpapan, Surabaya, Bandung) sementara judul, schema, dan merek
  memposisikan "spesialis Jabodetabek". Ini mengencerkan sinyal lokal. Tidak fatal, tapi jangan ditambah.

---

## 4. Yang perlu dilakukan, urut dampak

| # | Langkah | Kenapa | Siapa |
|---|---|---|---|
| 1 | **Google Business Profile** (usaha area layanan, kategori kontraktor atap, wilayah Jabodetabek, NAP sama persis dengan situs) | Satu-satunya jalan ke paket peta untuk "jasa … [kota]"; dibaca Gemini | Rama (verifikasi Google) |
| 2 | **Proyek pertama → foto asli + ulasan Google** | Bukti pengalaman; tanpa ini semua sinyal lain lemah | Rama/Yusuf |
| 3 | **Reel IG/TikTok + YouTube Shorts dari artikel** (jawaban singkat + angka bersumber, caption = jawaban) | Instagram = sumber AI Overview nomor 1 (18/25), YouTube 9, TikTok 4 | Claude naskah, Rama rekam |
| 4 | **Listing Tokopedia/Shopee tayang** (kit sudah siap di /internal/kit-marketplace) | Marketplace menguasai 3 besar "atap bitumen", "harga per m2", "underlayer"; juga sumber AI | Rama |
| 5 | **Tautan & sebutan dari luar**: direktori lokal dengan NAP identik, minta distributor/merek (Maxxi, CTI, Tegola) mencantumkan Atapura sebagai aplikator, profil di marketplace jasa (sejasa dll.) | Membangun kepercayaan domain dan sebutan merek untuk AI | Rama, Claude siapkan daftar & teks |
| 1b | **Daftarkan sitemap di Bing Webmaster** (`https://atapura.com/sitemap-index.xml`) + Request indexing halaman utama | Bing baru kenal 1 dari 81 halaman; ChatGPT search & Copilot membaca indeks Bing | ✅ Rama 5 Des (sitemap 81 URL Success + 81 URL dikirim) |
| 6 | **Bersihkan angka dashboard Ops**: buang kunjungan tim sendiri dan kota pusat data, catat klik WA uji terpisah | Supaya keputusan berdasarkan angka asli | Claude (kode Ops) |
| 7 | **Penulis bernama** di artikel (orang asli + pengalaman) dan halaman profilnya | Sinyal pengalaman/keahlian | Keputusan Rama (aturan: situs hanya menyebut nama Rama, tanpa nama Yusuf) |
| 8 | **Rem jumlah artikel baru, perdalam yang sudah di posisi 3–10** (tambah foto asli, data proyek begitu ada) | Long-tail sudah mendekat; volume baru tidak menambah kepercayaan | Claude |
| 9 | Pantau halaman harga yang berebut; satukan bila GSC menunjukkan URL bergantian untuk kueri sama | Fokus sinyal ke satu halaman | Claude |
| 10 | Halaman Inggris & area luar Jabodetabek: dipertahankan, tidak ditambah | Fokus pasar | Keputusan Rama |

### Ekspektasi waktu (pengalaman umum industri, bukan janji)
- Long-tail (pertanyaan spesifik): sudah mulai; lalu lintas berarti biasanya 2–4 bulan setelah domain hidup.
- Kata kunci uang ("jasa pasang atap bitumen jakarta", "harga atap bitumen"): umumnya 6–12 bulan melawan domain 3–8 tahun, lebih cepat bila GBP + ulasan + tautan berjalan.
- Kutipan AI mengikuti sebutan merek di luar situs; tanpa langkah 1–5 angkanya kemungkinan tetap 0.

### Cara cek ulang
- GSC: skrip pola `Ops src/lib/gsc.ts` (service account `GSC_SA_KEY`), endpoint `searchAnalytics/query` dimensi query/page/date.
- Peringkat & AI: tabel Ops `seo_checks` (putaran Senin 06:00 WIB).
- Pengunjung: tabel Ops `website_visits` / `website_events`; saring kota pusat data & pengunjung berat hari uji.
