# Audit SEO & GEO atapura.com — 14 Desember 2026

Pemicu: Rama minta cek seperti audit Tetra 14 Des (Tetra: GSC API langsung, crawl semua URL sitemap, Bing API, akses bot AI,
lalu cron SEO dibuat bertindak sendiri — Tetra Ops DR-106). Data di bawah ditarik langsung dari API, bukan tangkapan layar.

## 1. Angka Google (Search Console API, properti sc-domain:atapura.com)

| 14 hari | Klik | Tayangan | CTR | Posisi rata-rata |
|---|---|---|---|---|
| 15–28 Nov | 4 | 151 | 2,6% | 16,3 |
| **29 Nov–12 Des** | **9** | **480** | 1,9% | 16,1 |

- Tayangan naik 3,2×, klik 2,3×. 59% tayangan dari HP (posisi HP 13,0 vs desktop 20,4).
- Klik datang dari beranda (5), /area/kabupaten-bogor (2, posisi 3,1), /area/palembang (1), /panduan/atap-bitumen-tahan-berapa-lama (1).
- Artikel sudah di posisi 4–6 tapi belum diklik: analisa-harga-satuan (24 tayang, posisi 5,4), apakah-atap-bitumen-panas (19, 4,1),
  tahan-berapa-lama (29, 4,2; 1 klik). Sampel masih kecil (< 30 tayang per halaman) — belum layak ganti judul berdasarkan ini.
- Tayangan terbesar = /en/guides/best-roof-tropical-climate (115, posisi 12) dan /panduan/atap-bitumen-genteng-aspal-sirap-shingle (61, 15,2).
- Kata kunci uang masih jauh: "jasa pasang atap bitumen" 63,7 · "harga atap bitumen" 56 · "genteng aspal" 75,5 · "harga genteng aspal per m2" 63.
  Sama dengan audit 5 Des: penyebabnya otoritas domain (umur 3 minggu, tanpa Google Business Profile, ulasan, tautan dari situs lain), bukan teknis.
- Pencarian merek "atapura": posisi rata-rata 6,8. SERP google.co.id (SerpApi, 14 Des): #1 lagu Spotify "Atapura" (Yma Sumac),
  #2 atapura.com/tentang, #4 Instagram, #7 halaman Facebook "Atapura Karya Lestari", #8 /kontak. Beranda tidak muncul, tidak ada kotak
  peta/bisnis lokal, panel pengetahuan = "Atapura" bukan bisnis kita. → Google Business Profile adalah pengungkit nomor satu untuk merek.

## 2. Indeks

- Google: **82 dari 83** halaman terindeks (cek harian Ops, 14 Des). Sitemap dibaca Google 13 Des, 0 galat.
  Satu-satunya yang belum: /panduan/cara-pasang-atap-bitumen — "Di-crawl, saat ini tidak diindeks" sejak 6 Des, padahal punya 13 tautan masuk.
- **Bing: hanya 5 dari 83 halaman** (GetCrawlStats 13 Des; naik dari 1 pada 10 Des). 81 URL sudah dikirim 5 Des. Klik Bing 0, tayangan 5
  dalam 19 hari. Indeks Bing dipakai ChatGPT Search dan Copilot → **celah GEO terbesar**. Bing lambat untuk domain baru tanpa tautan masuk;
  mengirim ulang URL yang sama tidak mempercepat (malah bisa diabaikan).
- Sebelum 14 Des tidak ada pengiriman otomatis ke Bing/IndexNow sama sekali; artikel terjadwal tayang tanpa dikabari.

## 3. Teknis (crawl 83 URL sitemap)

- ✅ 83/83 status 200, canonical benar, tepat satu H1, tanpa noindex, deskripsi ada, tanpa judul kembar.
- ✅ JSON-LD: RoofingContractor, Service, FAQPage, BreadcrumbList, Article, ItemList.
- ✅ Bot AI boleh masuk: GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, PerplexityBot, Google-Extended, bingbot, Googlebot (200, ±0,1 dtk).
  robots.txt `Allow: /`; llms.txt memuat 45 tautan panduan. PageSpeed HP 100, LCP 1,7 dtk.
- ✅ Perbaikan yang dikerjakan Tetra 14 Des sudah ada di Atapura: akhiran "| Atapura" dibuang bila judul > 65 karakter (Base.astro),
  halaman area/produk sudah bertaut ke artikel ("Halaman terkait", DECISIONS 074).
- Kecil: 40 judul 61–70 karakter (Google memotong di ±600 px; sebagian besar masih aman), 3 deskripsi > 160 karakter (/garansi, /produk/tegola,
  /produk/victory). Tidak diubah: efeknya kecil dan judul artikel sudah lolos aturan cek.mjs.
- sameAs JSON-LD hanya Instagram, Threads, TikTok. Halaman Facebook "Atapura Karya Lestari" muncul di halaman 1 Google tapi tidak tercatat
  di repo mana pun → tanya Rama apakah resmi sebelum ditambahkan.

## 4. Pemantauan otomatis

- Ops sudah punya cron di VPS hermes: cek indeks Google tiap hari 06.30 WIB (jalan normal), pantau SEO Senin 06.00 WIB.
- Peringkat mingguan **tidak jalan 14 Des**: jatah SerpApi tinggal 3/250 bulan ini (dulu cron Actions + hermes jalan dobel sampai 6 Des,
  Ops DECISIONS 288, ditambah riset SERP sesi artikel). Baru jalan lagi setelah jatah terisi ulang.
- Dikerjakan 14 Des:
  - Website `terbit-terjadwal.yml`: artikel yang tayang hari itu + /panduan otomatis dikirim ke IndexNow setelah deploy (DECISIONS 132).
  - Ops `pantau-seo.mjs`: baris baru "Halaman di Bing (ChatGPT & Copilot)", hijau bila ≥ 80% sitemap (Ops DECISIONS 300).
    Perlu disalin ke hermes + kunci Bing ditambahkan di `~/atapura-seo/.env.local` (ditahan pengaman otomatis, butuh izin Rama).

## 5. Urutan langkah berikutnya

1. Rama: **Google Business Profile** (isian siap di `docs/gbp-isian.md`) — merek, kotak peta, dan sinyal entitas untuk Google & AI.
2. Rama: konfirmasi halaman Facebook "Atapura Karya Lestari" resmi → masuk sameAs + footer.
3. Tautan dari situs lain (direktori, marketplace yang menautkan ke atapura.com) — ini yang membuat Bing & kata kunci uang bergerak.
4. Cek ulang ±28 Des: jumlah halaman di Bing, status /panduan/cara-pasang-atap-bitumen, CTR artikel posisi 4–6 setelah tayangan > 50.

## 6. Tindak lanjut 14 Des siang (DECISIONS 133)

- ✅ Pantau Bing aktif di hermes (skrip + kunci disalin, md5 cocok). Baris pertama Senin 21 Des.
- ✅ Facebook resmi → sameAs/footer/kontak/llms.txt. ✅ 3 deskripsi dipendekkan. ✅ "multiplek 9 mm" dibersihkan dari 7 artikel
  (termasuk /panduan/cara-pasang-atap-bitumen yang belum terindeks; tanggal diperbarui → 14 Des).
- ✅ Sitemap dikirim ulang ke Google & Bing; 12 URL berubah ke IndexNow + Bing.
- Sengaja tidak diubah: /en/guides & /kontak (halaman daftar/kontak, sudah terindeks), 40 judul 61–70 karakter.
- ✅ Toko Tokopedia (tokopedia.com/inaviro) tertaut. ⏳ Shopee (belum ada listing); Google Business Profile; tautan dari situs lain.
