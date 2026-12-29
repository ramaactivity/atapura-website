# Handover

- **29 Des 2026 — 10 artikel baru terjadwal 1 Jan–9 Feb 2027 (DECISIONS 158)**: ganti-atap-sebelum-lebaran-2027 (1 Jan),
  bocor-pertemuan-atap-dan-dinding (5 Jan), plafon-bekas-bocor (15), jamur-di-plafon (19), plafon-kamar-mandi (22),
  renovasi-atap-rumah-subsidi (26), cti-ct3-ct5-ct6 (29), ukuran-talang-air-atap (2 Feb), peredam-panas-atap (5 Feb),
  model-atap-rumah-minimalis (9 Feb). Terbit otomatis lewat terbit-terjadwal.yml. Riset: `docs/riset/keyword-borongan-2026-12-29.md`.
  ⏳ Tautan masuk dari artikel lama hanya setelah tujuannya tayang: ≥1 Jan Lebaran dari ganti-atap-rumah-izin-lama-tanpa-pindah;
  ≥5 Jan pertemuan dinding dari nok-flashing-talang & atap-bocor-penyebab; ≥15/19 Jan plafon bekas bocor & jamur dari
  bocor-bukan-dari-atap; ≥22 Jan kamar mandi dari harga-plafon & plafon-pvc-vs-gypsum; ≥26 Jan subsidi dari biaya-atap-rumah-per-ukuran;
  ≥29 Jan CTI dari perbandingan-merek & /produk/cti; ≥2 Feb talang dari nok-flashing-talang; ≥5 Feb peredam dari
  apakah-atap-bitumen-panas; ≥9 Feb model atap dari cara-menghitung-luas-atap.
  ⏳ Setelah 8 Feb: cek hasil sidang isbat, sesuaikan tanggal Ramadan/Lebaran di artikel Lebaran bila berbeda.

- **29 Des 2026 — cek indeks + artikel gabungan diperbaiki (DECISIONS 157)**: Google 93/96 diindeks; belum: artikel jenis atap bitumen
  (keluar indeks setelah digabung, kini difokuskan lagi), `cara-menghitung-luas-atap` (baru tayang), `cara-pasang-atap-bitumen` (laporan
  "belum", tapi tayang 8–24/hari di posisi ±5, biarkan). Bing 31/96 (naik dari 18 pada 21 Des), 0 tautan masuk.
  ✅ Live (42c9d9f). ✅ Request indexing lewat Chrome profil Atapura: artikel jenis & luas atap (jangan diulang). ✅ Bing API: 64 URL
  (7 terkait perubahan + 57 belum dirayapi), IndexNow 7 URL. Status lengkap Bing 29 Des: 37/96 pernah dirayapi, 59 belum, semuanya
  sudah dikirim. Sisa jatah Bing: 36 hari itu, 236 bulan itu.
  ⏳ Cek indeks artikel jenis ±5 Jan & ±12 Jan.

- **22 Des 2026 — tebal rangka di 2 artikel ditulis sebagai paket yang dipasang (DECISIONS 156)**. ⏳ Foto emboss batang dari Bang Yusuf
  menentukan artikel rangka & apakah AZ70 Hi-Steel/K-Steel perlu dibahas (PUPR menyarankan AS100).

- **22 Des 2026 — plafon PVC tampil lagi + riset artikel (DECISIONS 155)**: `/produk/shunda`, `/produk/javafon`, pilihan Plafon di
  /hitung, kartu "Pasang plafon" di beranda & /produk. Harga barang-saja plafon tidak tampil (Ops masih draf). Riset kata kunci di
  `docs/riset/keyword-plafon-rangka-renovasi-2026-12-22.md`. Artikel terjadwal: `harga-plafon-pvc-per-m2` (25 Des),
  `plafon-pvc-vs-gypsum` (8 Jan), `biaya-renovasi-atap-dan-plafon` (12 Jan). ⏳ Tautan masuk dari artikel lama hanya boleh setelah
  tujuannya tayang (cek.mjs): ≥25 Des tautkan harga-plafon dari bocor-bukan-dari-atap, ganti-atap-tanpa-bongkar-plafon,
  biaya-ganti-atap-rumah-baja-ringan (baris "plafon" di tabel belum termasuk); ≥8 Jan tautkan vs-gypsum dari harga-plafon;
  ≥12 Jan tautkan renovasi dari harga-plafon dan ganti-atap-rumah-izin-lama-tanpa-pindah. ❌ Artikel rangka ditahan: tunggu
  foto emboss/label batang Taso, Hi-Steel, K-Steel dari Bang Yusuf (cek lapis AS100 vs AZ70). Klaim kinerja plafon (tahan air,
  anti rayap, api) TIDAK ada di situs resmi Shunda/Javafon (dicek 22 Des) — jangan tulis sebagai klaim pabrik.

- **22 Des 2026 — cek halaman belum diindeks (DECISIONS 154)**: 90/93 diindeks. Artikel angin (terbit hari ini) sudah diindeks tapi
  yatim → 4 tautan masuk; artikel plafon ditolak indeks → 2 tautan masuk. ✅ Rama request indexing plafon (22 Des). ⏳ ±5 Jan cek ulang plafon; masih ditolak = gabung ke
  ganti-atap-rumah-izin-lama-tanpa-pindah.

- **22 Des 2026 — pilar atap-bitumen-adalah digabung ke artikel jenis (DECISIONS 153)**: Google menolak pilar (rangkuman, kembar dengan
  artikel jenis yang sudah berperingkat). Isi disatukan di `/panduan/atap-bitumen-genteng-aspal-sirap-shingle`, alamat lama 301 ke sana,
  semua tautan internal dipindah. ✅ Rama sudah Request indexing alamat baru (22 Des). Alamat baru
  sudah diindeks (versi lama, crawl 19 Des); tunggu Google membaca versi gabungan. Jangan request alamat lama lagi.

- **22 Des 2026 — perkuat 4 kata kunci dekat halaman 1 (DECISIONS 152)**: tahan berapa lama, kemiringan (+Tegola), harga per m²
  (halaman produk kini menaut), pilar atap-bitumen-adalah (ditolak indeks) ditaut dari tanya jawab beranda. Live; IndexNow &
  Bing terkirim 10 URL. ⏳ Rama: Request indexing di Search Console untuk 4 artikel itu. Pantau posisinya di Ops SEO & GEO
  (kolom "Hal." diperbarui harian dari Search Console).

- **14 Des 2026 — hero foto sinematik di semua halaman dalam (DECISIONS 136)**: komponen `HeroFoto.astro` + `<Header gelap />`
  di /cara-kerja /garansi /tentang /kontak /perusahaan /produk /panduan /en/guides /area. 2 foto baru Magnific (tentang, produk).
  Foto produk diulang (rangka rapi). Kredit Magnific sisa ±2.189 s.d. reset 19 Des.
- **14 Des 2026 — /area lebih visual (DECISIONS 134)**: hero foto sinematik Magnific (+ sampul baru Kab. Bekasi; 270 kredit, sisa ±2.729 s.d. reset 19 Des),
  kartu daerah berfoto + label Hujan/Angin/Panas/Aturan berikon, Header prop `gelap`. Sampul Kota Bekasi & Palembang diganti (kembar), Kab. Bekasi foto baru.

- **atapura.com LIVE 23 Nov 2026**: dibeli Rama di Hostinger (hPanel, nameserver bawaan dns-parking.com). DNS: A `@`
  216.198.79.1 (TTL 3600), CNAME `www` → atapura.com (ikut ke IP Vercel; Vercel verified). Sertifikat HTTPS diterbitkan manual
  via API `POST /v8/certs` (autoRenew). `https://atapura.com` 200, `www` 308 → apex. Dibuka untuk Google 23 Nov (DECISIONS 070,
  `bisnis.konsep = false`). Search Console aktif 23 Nov: properti Domain
  `atapura.com` (owner: atapurakaryalestari@gmail.com, profil "Yusuf Nasution"; status indeks harian di Ops SEO & GEO, Ops DECISIONS 162–163), verifikasi TXT `google-site-verification=BEPJ…` di Hostinger — JANGAN dihapus.
  Sitemap `https://atapura.com/sitemap-index.xml` dikirim (status awal "Couldn't fetch"/Last read kosong = belum dicoba Google;
  cek ulang 24–25 Nov, situs sudah dites 200 dengan UA Googlebot).

- **Audit menyeluruh 23 Nov 2026** → `docs/riset/audit-website-2026-11-23.md` (SEO/GEO, customer, owner, desain,
  tipografi, developer, HP vs desktop). P0: ~~atapura.com belum terdaftar~~ (live 23 Nov), ~~situs noindex~~ (070),
  ~~FAQ beranda bertentangan~~ (diperbaiki 23 Nov, angka dari data), intro 3,3 dtk (belum). Rama mengerjakan "satu per satu".
  ✅ Tahap 1: **kalkulator pindah ke `/hitung`** (DECISIONS 071) + kartu hitung cepat di beranda (`HitungCepat.tsx`), semua
  tautan `/#hitung` diganti. Kalkulator HP diringkas (masukan Rama: "desktop dipaksakan"). ✅ Tahap 2 (DECISIONS 072): beranda
  jadi landing page 11 bagian (HP 14,8 layar), halaman baru `/cara-kerja` & `/garansi`, AKAL desktop jadi kisi kartu.
  ✅ Bumper dihapus (073). ✅ Tautan antar-artikel (074): "Baca juga" relevan + "Halaman terkait" otomatis + aturan cek.mjs.
  ✅ /tentang /kontak /perusahaan (075). ✅ Skala teks bertoken `--fs-13…18`, lantai 13 px (076); DESIGN.md tipografi diperbarui.
  ✅ Artikel November lolos cek.mjs (077), 30/30. ✅ SEO teknis (078): schema usaha & produk, judul, alt warna, lastmod,
  hreflang dihapus, garis miring. ✅ Bing Webmaster: diimpor Rama dari Search Console 23 Nov (akun atapurakaryalestari).
  ✅ Klik WhatsApp tercatat (079): `data-wa` → /api/kunjungan → Ops `website_events`, tampil di Ops Lainnya → Pengunjung.
  ✅ 15 temuan audit kode selesai (079–084): klik WA, kotak "Layanan di {kota}" + CTA /area, tanggal harga & lama pasang di
  merek, label Ilustrasi sampul, /panduan per kategori, 404 berkerangka, catatan warna brosur CTI, Langsung ke isi, tablet bento.
  ✅ Hero beranda dirombak (085, masukan Rama + referensi-2): judul "Atap bitumen, harga masuk akal.", satu ajakan, Beranda
  di menu, deret logo merek satu warna + baris angka, skala judul dari referensi. ✅ 086: Layanan naik ke bagian ke-3
  (kartu berfoto), urutan bagian diatur ulang. ✅ 088: AKAL = 4 kartu nilai (8/10 Rama). ✅ 089: lima lapis keluar dari beranda (tetap di /cara-kerja). ✅ 090: Cara kerja 4
  langkah, Merek & harga, Area, Tanya jawab, Penutup dirapikan; beranda −29% (laptop) / −31% (HP). ✅ 091: tipografi isi ala Notion (spasi huruf 0, baris 1,55, label bagian kapital) + tanya jawab bervisual (tabel harga, batang termin, kartu garansi, sudut kemiringan, angka lama kerja); ✅ 092: satu huruf **Inter** (logo ikut dibangun ulang) + skala tipografi Notion (judul 600, isi 16/1,5) di seluruh situs; Ops dikabari untuk menyamakan logo & huruf halaman klien/PDF. ✅ 093: janji foto progres/foto tiap lapis/Rapor Proyek disembunyikan lewat saklar `TAMPIL_FOTO_PROGRES` (nyalakan lagi bila sudah dijalankan & ada di Ops). ✅ 094: bilah atas menempel (kaca 56 px), takik AKAL sejajar, judul 600 / judul kartu 500. ✅ 095: ajakan penutup baru, tabel "Catatan atap tiap daerah" (field `sorot`/`sorotJenis` di koleksi area), klaim 3 langkah. ✅ 096: jarak antarbagian ±90 px (beranda laptop 8.218 px). ✅ 097: Lighthouse HP live beranda 96–99/100/100/100, halaman lain 98–100 semua kategori. ✅ 098: tanggal harga tidak tampil di halaman publik (kecuali sumber artikel); "13 kota" → "seluruh Jabodetabek" di semua halaman. ✅ 099: gambar pratinjau tautan baru (`tools/og/beranda.html` → `public/og/beranda.jpg`), meta description beranda sesuai hero. Cek 25 Nov 02:15: 0 tautan internal rusak, 0 JSON-LD rusak di 199 halaman. ⏳ Berikutnya (butuh Rama): ulasan asli setelah proyek pertama (celah terbesar beranda); beranda laptop 8.218 px vs target ±7.000.
  ⏳ Sisa audit di luar kode: Google Business Profile, direktori, ulasan,
  proyek pertama + Rapor asli. Isi NIB/NPWP di bisnis.ts
  begitu akta PT terbit, lalu nyalakan `TAMPIL_LEGALITAS = true` (disembunyikan 5 Des, Rama: "belum ready"; DECISIONS 121). ✅ Cek 25 Nov: 41/41 artikel lolos cek.mjs (temuan lama
  TKDN/tabel/jawaban sudah beres). ✅ Audit tautan internal artikel (permintaan Rama 23 Nov): tiap artikel tayang punya ≥3 tautan
  keluar; 5 artikel yang cuma punya 1 tautan masuk (AHSP, ruko-kafe-kos, rumah tidak panas, sekolah-masjid-gereja, asbes) kini 2.
  Artikel Desember yang belum tayang (0 tautan masuk) ditautkan begitu tayang.

- **Lead otomatis ke Ops** (22 Nov 2026, DECISIONS 068 / Ops 150): kalkulator publik punya isian Nama & No. WA opsional → `api/kirim-lead.mjs` (Vercel Function) → Ops `/api/lead`. Env `LEAD_SECRET` di Vercel proyek `atapura`.
- **Harga = dari Atapura Ops** (20 Nov 2026, website DECISIONS 055 / Ops 123): `src/data/ops.json` ditarik otomatis tiap jam oleh `sinkron-ops.yml`; ubah harga di Ops, bukan di `harga.ts`. `npm run tarik-ops` untuk tarik manual.

## Terbaru (17 Desember 2026) — saingi artikel andalan pesaing (DECISIONS 147)
- Riset: `docs/riset/serp-artikel-andalan-pesaing-2026-12-17.md` (sitemap 11 pesaing, 19 SERP via Chrome, tanpa captcha).
  Dokter Atap #1 di 7/19 kata kunci dengan artikel tipis (±600–800 kata, tanpa tabel); atapura.com belum masuk 9 besar.
- ✅ Artikel baru `/panduan/genteng-aspal-3-tab-vs-laminated` (tayang 17 Des, 3 tautan masuk, sampul & diagram tanpa Magnific). Live dicek 17 Des (200, sitemap, llms.txt); IndexNow 200 + Bing API 4 URL terkirim.
- ✅ `/panduan/cara-memilih-atap-bitumen` diperkuat 17 Des (DECISIONS 148): judul baru "cara membedakan yang bagus, murah,
  dan asli", bagian asli vs palsu (label bundel vs data pabrik, garansi jalur resmi, sertifikat dicek ke penerbit) dan cek
  fisik saat genteng datang (ARMA). 3 tautan masuk baru. Live dicek 17 Des (deploy 41477c2); IndexNow 200 + Bing 4 URL.
- ✅ Bagian "Komposisi bahan atap bitumen" di `/panduan/atap-bitumen-adalah` (17 Des, DECISIONS 149): diagram potongan
  `komposisi-genteng-aspal{,-hp}.jpg`, tabel lapisan & bahan per merek, SBS vs oksidasi; judul jadi "pengertian, bahan, …". Live dicek 17 Des (824dbed); IndexNow 200 + Bing 2 URL.
- ✅ Artikel baru `/panduan/bocor-bukan-dari-atap` (17 Des, DECISIONS 150): diagnosis dari kapan air muncul; AC, pipa,
  rembes dinding, embun; gambar potongan rumah tanpa kredit. 3 tautan masuk. Live dicek 17 Des (77ccee4); IndexNow 200 + Bing 4 URL.
- ✅ Sumber primer "pasir genteng aspal rontok" ketemu (17 Des): IIBEC *Interface* Sept 2004 (Corbin) — butiran ekstra
  genteng baru lepas saat kirim/pasang/hujan pertama itu wajar; waspada kalau ada bagian botak atau masih banyak lepas
  setelah tahun pertama. Dicatat di product-knowledge klaim 8 + riset SERP target 5.
- ✅ Artikel baru `/panduan/pasir-genteng-aspal-rontok` (17 Des, DECISIONS 151): tabel kapan wajar/kapan diperiksa,
  botak vs belang (gambar 3 panel dari tekstur butiran), yang mempercepat rontok, anjuran untuk pemasang. 3 tautan masuk.
  Semua 5 target riset SERP 17 Des selesai. Live dicek 17 Des (c148af1); IndexNow 200 + Bing 4 URL.
- ❓ Untuk Rama: CTI menulis garansinya tidak menanggung kesalahan pemasangan di luar CTI atau pemasangan oleh perorangan. Belum masuk konten; perlu
  dipastikan posisi Atapura sebagai pemasang CTI sebelum ditulis di mana pun.
- ✅ Rama sudah request indexing (17 Des) untuk 3-tab-vs-laminated, cara-memilih-atap-bitumen, dan atap-bitumen-adalah. ✅ Rama request indexing `/panduan/bocor-bukan-dari-atap` (17 Des). ⏳ Rama: request indexing `/panduan/pasir-genteng-aspal-rontok`. Cek ulang SERP "genteng aspal 3 tab vs architectural" ±31 Des.
- Catatan: kredit Magnific tinggal 4 (17 Des), bukan ±1.900 seperti catatan 14 Des; terisi ulang 19 Des.

## Terbaru (14 Desember 2026 malam) — kata kunci minim pesaing (DECISIONS 135)
- Riset: `docs/riset/serp-keyword-mudah-2026-12-14.md` (38 SERP google.co.id via Chrome, 1.093 frasa autocomplete, Trends, GSC).
- ✅ Judul/deskripsi 5 halaman merek atap memuat "Harga atap bitumen {merek} per m²" + "genteng aspal" + harga terpasang Ops.
- ✅ Artikel ukuran: subjudul/FAQ "1 dus (bundel) isi berapa" dan "ketebalan genteng aspal".
- ✅ Artikel baru `/panduan/ganti-atap-tanpa-bongkar-plafon` (tayang 14 Des, 3 tautan masuk).
- ✅ Sampul sendiri dari Magnific (`artikel-ganti-tanpa-bongkar-3x2.jpg`, v2; 270 kredit, sisa ±1.919).
- ✅ Warna genteng aspal (DECISIONS 137): `/panduan/warna-atap-bitumen-rumah-minimalis` (URL tetap) kini dibuka katalog
  91 warna dari 5 merek per keluarga warna (`KatalogWarna.astro`, `alat: 'katalog-warna'`), judul baru mengincar frasa itu.
- ✅ Artikel baru `/panduan/atap-rumah-tidak-berisik-saat-hujan` (15 Des, DECISIONS 138): urutan jenis atap dari uji hujan
  terbuka (Austria 2025: genteng beton 30,9 vs aluminium 44,1 dB(A) di atap yang sama; BRE; Brasil; Unram). Sampul memakai
  `hujan-biru-3x2.jpg` (belum dipakai artikel lain; juga di area Balikpapan). 3 tautan masuk.
- Catatan alat: `node tools/artikel/cek.mjs` TANPA nama file tidak memeriksa apa pun (keluar 0). Selalu beri path artikelnya.
- ✅ Artikel baru `/panduan/atap-bitumen-kanopi-carport` (15 Des, DECISIONS 139): tabel beda tinggi per panjang kanopi (10°/15°),
  rangka & papan alas, pertemuan dinding, biaya per komponen (`hitungEstimasi`, harga 6 Des): teras 1,5×4 Rp3,5–3,9 jt, carport
  3×5 Rp7,05–7,95 jt, 6×5 Rp13,4–15,15 jt, belum rangka (+Rp195–230 rb/m²). Sampul `penerapan-javabitumen-rumah-3x2.jpg`
  (rumah genteng aspal + carport logam landai; juga dipakai halaman produk Javabitumen). 3 tautan masuk.
  PERTANYAAN untuk Rama/Yusuf (sama dengan gazebo, DECISIONS 114): ada biaya minimum/mobilisasi untuk pekerjaan kecil? Belum ada di Ops.
- ✅ Bagian "Bisakah atap bitumen untuk atap datar atau dak beton?" di `/panduan/kemiringan-atap-bitumen-minimal` (15 Des,
  DECISIONS 140): tabel 3 produk bitumen, fakta CTI BaseMaster, tiga jalan (membran dak = TIDAK dikerjakan Atapura; atap miring
  di atas dak; atap landai 10° CTI). Judul artikel sengaja tidak diubah.
- ✅ File CAD `public/unduh/detail/detail-atap-bitumen-atapura.dxf` (15 Des, DECISIONS 141): potongan tepi bawah, potongan nok
  30°, tampak atas nok; 1:1 mm, 10 layer, teks untuk cetak 1:5. Dibuat ulang dengan
  `uv run -q --with ezdxf python -I tools/detail/buat-dxf.py` (ubah angka di skrip, jangan edit DXF). Ditautkan dari
  `/panduan/detail-atap-bitumen` (bagian "Unduh file CAD", FAQ DWG, judul baru). Salinan di ~/Downloads. Belum diuji di
  AutoCAD asli (tidak ada di Mac ini) — ezdxf audit 0 galat, dirender ulang & dicek visual.
- ✅ DWG (15 Des, DECISIONS 142): dibuat dengan CADCraft CLI v0.21.0 (`cadcraft-cli convert <dxf> <dwg>`, identik dengan DXF
  menurut CADCraft), tayang di `/unduh/detail/detail-atap-bitumen-atapura.dwg` atas keputusan Rama walau belum diuji AutoCAD asli.
  Ubah angka → jalankan ulang skrip DXF, lalu konversi ulang DWG-nya. Ada laporan gagal buka → cabut tautan DWG, sisakan DXF.
- ✅ Cek SEO/GEO 16 Des: Google 85/88 terindeks (belum: cara-pasang-atap-bitumen "crawled not indexed" sejak 14 Des,
  ganti-atap-tanpa-bongkar-plafon & genteng-aspal-atap-limas-joglo baru dirayapi 15 Des); GSC 2–15 Des 459 tayang / 11 klik,
  posisi 20,2 → 13,0. Bing dirayapi 12/88 (indeks 8, tayangan mulai 11 Des, tautan masuk 0). Sitemap dikirim ulang ke Google
  (204) & Bing (SubmitFeed), 76 URL ke Bing SubmitUrlBatch. llms.txt kini memuat /produk/aksesoris. Teknis 88/88 bersih;
  19 judul 66–77 karakter (terpotong di Google, belum diubah). Request indexing manual butuh login akun atapurakaryalestari
  di Chrome (Chrome sedang login akun pribadi Rama). ✅ Rama request indexing cara-pasang-atap-bitumen, ganti-atap-tanpa-bongkar-plafon, genteng-aspal-atap-limas-joglo 16 Des;
  cek ulang ±23 Des, kalau masih "crawled not indexed" → perkuat isi/tautan masuk, jangan request ulang.
- ✅ 16 Des (DECISIONS 146): kotak jawaban /panduan/atap-bitumen-tahan-berapa-lama dibuka dengan angka umur (garansi 25–30 th);
  frasa itu 0 tayangan di GSC sebulan terakhir. Live + IndexNow + Bing API. Rama perlu request indexing di GSC. Sumber kalimat
  "asosiasi inspektur rumah AS 20/30 tahun" belum tercantum (situsnya 403 dari sini) → cek dari browser.
- ⏳ Berikutnya: cek ulang SERP kelompok A ±28 Des (≤30 pencarian, tanpa fetch()).
- ✅ Bing API 15 Des 09.48: 17 artikel yang berubah sejak 14 Des terkirim (SubmitUrlBatch, jatah 100/hari). Pengingat 07.07
  tidak jalan (Mac tidur). Artikel `multiplek-vs-grc-alas-atap` terbit 18 Des: IndexNow otomatis lewat workflow terbit-terjadwal; Bing API opsional manual.
- ✅ FAQ "Bolehkah genteng aspal dicat ulang…" (perawatan) dan "Genteng aspal pakai lem apa?" + subjudul lem (terangkat angin,
  terbit 22 Des) — 15 Des, DECISIONS 143. Peta keyword DECISIONS 135 kini habis; sisanya tercatat di dokumen riset.
- ✅ Bagian "Harga flashing dan nok genteng aspal" + 2 FAQ di `/panduan/nok-flashing-talang-atap-bitumen` (15 Des, DECISIONS 144):
  angka dari daftar harga Ops 6 Des (flashing U Rp40 rb/1,2 m; nok 0,37 m² genteng per meter puncak). Perbarui saat harga Ops berubah.
- ✅ Artikel `/panduan/genteng-aspal-atap-limas-joglo` (15 Des, DECISIONS 145; Rama: rangka kayu lama boleh). Saat
  `cara-menghitung-luas-atap` tayang 29 Des: ✅ tautan balik ditambahkan 29 Des.
- ⏳ Cek ulang SERP kelompok A ±28 Des (≤30 pencarian per sesi supaya tidak kena captcha; jangan pakai fetch() di latar).

## Terbaru (14 Desember 2026) — audit SEO & GEO (DECISIONS 132, Ops 300)
- `docs/riset/audit-seo-geo-2026-12-14.md`: 480 tayang / 9 klik Google (29 Nov–12 Des, naik 3×), 82/83 terindeks Google,
  teknis 83/83 bersih, bot AI boleh masuk. Celah: **Bing hanya 5/83 halaman** (sumber ChatGPT Search & Copilot), merek
  "atapura" kalah dengan lagu Spotify (tanpa GBP), /panduan/cara-pasang-atap-bitumen "di-crawl tidak diindeks".
- ✅ Artikel terjadwal kini otomatis dikabari ke IndexNow setelah tayang (job `kabari` di terbit-terjadwal.yml).
- ✅ Ops `pantau-seo.mjs` mengukur halaman di Bing (commit Ops 10393f5). ✅ Aktif di hermes 14 Des
  (izin Rama): kedua file disalin ke `~/atapura-seo` (md5 cocok dengan Ops 10393f5), `BING_WEBMASTER_KEY` ditambah ke
  `.env.local` (chmod 600); cadangan lama berakhiran `.bak-20261214`. Baris Bing pertama muncul di Ops saat cron Senin
  21 Des 06.00.
- ⏳ SerpApi tinggal 3/250 bulan ini → peringkat mingguan dilewati sampai jatah terisi ulang.
- ✅ Facebook "Atapura Karya Lestari" resmi (Rama 14 Des) → sameAs, footer, /kontak, llms.txt (DECISIONS 133).
- ✅ 14 Des: "multiplek 9 mm" dibersihkan dari 7 artikel; 3 deskripsi > 160 karakter dipendekkan (DECISIONS 133).
- ✅ 14 Des 14.34: sitemap dikirim ulang ke Google (API, 204) & Bing (SubmitFeed); 12 URL berubah ke IndexNow + Bing SubmitUrlBatch.
- ✅ Toko Tokopedia "Atapura Atap Bitumen" (tokopedia.com/inaviro, dari Rama 14 Des) → footer, /kontak, sameAs, llms.txt.
- ⏳ Shopee: slot `bisnis.sosial` shopee masih null — isi begitu toko punya listing (Ops belum mencentang satu pun tayang di Shopee).
  TikTok Shop menempel di akun TikTok @atapura.id yang sudah tertaut.
- ✅ 14 Des: peringkat Google menyusul otomatis saat jatah SerpApi terisi ulang (22 Des) — cron hermes `10 6 * * *`
  `pantau-seo.mjs --susulan` (Ops DECISIONS 301; md5 cocok, uji: dilewati karena jatah 2). Halaman Ops menyebut alasan bila dilewati.
- Percepatan SEO/GEO 14 Des: GSC tayangan datar ±30–45/hari; Bing GetLinkCounts = **0 tautan masuk** → penahan utama = sinyal
  luar, bukan isi. Rama izinkan daftar direktori (Indotrading, Indonetwork, Bing Places, Foursquare, lainnya):
  ❌ Indotrading wajib NIB + NPWP perusahaan + KTP PIC → tunda sampai NIB/NPWP terbit.
  ❌ Indonetwork: tahap 1–2 terisi (nama Atapura, deskripsi = isian GBP, alamat, titik Cibeureum, WA, logo), tapi tahap 3 wajib
  scan KTP + salah satu SIUP/SPPKP/NIB → tunda sampai NIB terbit (KTP = keputusan Rama).
  ⏳ Bing Places: listing "Atapura" dibuat 14 Des (akun Google bisnis atapurakaryalestari@gmail.com, kategori Roofing,
  alamat Jl. Raya Puncak Kp. Cibeureum … 16750, +62 896-1138-4767, https://atapura.com, bizid 9e302995-152b-4aa0-ba91-6ec90fef813a).
  Satu-satunya verifikasi = PIN lewat pos ke alamat itu (5–6 hari kerja) → Rama masukkan PIN di bing.com/forbusiness.
  Setelah terverifikasi: tambah email, foto/logo (~/Downloads/atapura-logo-1080.png). Jam kerja jangan diisi selama
  bisnis.jamKerja masih null.
  ❌ Foursquare: web hanya bisa login; akun baru wajib dibuat di aplikasi Swarm (HP) dan login pakai kode → perlu Rama.
  ⏳ GBP (docs/gbp-isian.md) butuh video verifikasi dari Rama.
  ✅ Brownbook (brownbook.net/business/56452962): Roofing Contractors, NAP sama, FB/IG/TikTok, akun dibuat & diklaim Rama.
  ❌ Hotfrog ID: tertahan pemeriksaan anti-bot (ALTCHA) → dilewati.
  ⏳ Cybo: terkirim 14 Des (akun Google bisnis; Roofing contractor; NAP sama + WA; deskripsi = isian GBP; FB/IG/TikTok;
  jam tidak dicantumkan) → review Cybo beberapa hari. Nomor 0896-1138-4767 juga dipakai "Partner Organizer" (Jl. Kartini
  Cisarua) = bisnis Rama sendiri → tetap pakai nomor ini di semua direktori. Nomor cadangan Rama +62 851-7788-2403 (belum dipakai).
  ⏳ Infobel (paket Basic gratis, akun atapurakaryalestari@gmail.com): terkirim sebagai usaha perorangan (PT masih proses
  pendirian → tidak klaim nama PT), kategori Covering (Roofing), FB. Email dikonfirmasi Rama 14 Des → tunggu diproses Infobel.
  ❌ IndonesiaYP: berbayar (mulai 28 USD).
  ✅ 14 Des sore: 83 URL sitemap dikirim ke Bing SubmitUrlBatch (HTTP 200; Bing baru indeks 5). GSC: 81 terindeks / 15 tidak
  (8 kanonis alternatif, 3 redirect, 1 noindex, /api/kunjungan 4xx = wajar); cara-pasang-atap-bitumen → Request indexing
  (crawl terakhir 6 Des); atap-bocor-24-jam-pertama ternyata sudah terindeks (laporan telat).
- ✅ Lisensi Xcode disetujui Rama 14 Des (git bawaan jalan lagi). Catatan: Astro butuh Node ≥ 22.23 → pakai `~/.local/bin/node`
  (v26), bukan /usr/local/bin/node (v22.12).

## Terbaru (10 Desember 2026) — panel chat WhatsApp (DECISIONS 131) + laporan website
- Tombol Chat WhatsApp (menu atas) & tab Chat (HP) membuka panel topik (`ChatWa.astro`); pesan membawa halaman asal.
  Ops menampilkan klik WA sejak awal/hari ini + "panel dibuka → lanjut ke WA" (Ops DECISIONS 299). Pantau ±2 minggu:
  kalau persentase lanjut rendah, pertimbangkan tombol umum kembali langsung ke WA.
- Laporan update website 10 Des (Claude Docs, privat Rama): https://claude.ai/artifact/RRz4EHPwqdFxz48YmTbGmX. Angka:
  81/82 halaman di Google, 453 tayang & 10 klik Google (22 Nov–7 Des), 0 lead asli; 7 lead "website" di Ops = data contoh.

## Terbaru (6 Desember 2026) — /produk dibuka dengan Layanan (DECISIONS 123)
- Rama minta layanan paling atas & lebih menarik. /produk kini: Layanan (kartu berfoto, komponen `LayananFoto.astro` yang sama dengan
  beranda) → Atap bitumen → Rangka → Aksesoris. `IkonLayanan.astro` dihapus. Beranda tampil identik.
- `docs/riset/audit-jakob-law-2026-12-06.md`: audit Jakob's Law. Prioritas 1 = satu halaman banyak nama (Artikel/Panduan, tab Merek→/produk,
  Bayar & garansi, Area survey) + harga/tombol di HP di bawah lipatan (Maxxi y=829, Kota Bogor y=906). ✅ Dikerjakan 6 Des (DECISIONS 124);
  sisa: kotak cari artikel saat ±80 artikel.
- `docs/riset/audit-hick-law-2026-12-06.md`: audit Hick's Law. Prioritas 1 = menu HP 14 pilihan (2 kembar) + 5 chip merek kalkulator
  tanpa kelas harga; prioritas 2 = footer kembar, urutan area, Panduan tanpa titik mulai. ✅ Dikerjakan 6 Des (DECISIONS 125);
  "Mulai dari sini" di /panduan diganti manual (`MULAI`) bila data GSC berubah.
- `docs/riset/audit-fitts-miller-postel-peakend-2026-12-06.md` (dasar: PDF Rama "Enam Hukum Desain"): prioritas 1 = kontrol kalkulator
  < 44 px, luas >999/>400 m² dibaca salah diam-diam, alamat tebakan 404 (/beranda, /harga, /area/bogor…), tombol footer 23 px.
  Prioritas 2 = penutup artikel, tanda setelah kirim WA, format nomor & satuan harga, baris merek halaman kota, kelompok
  aksesoris. ✅ Dikerjakan 6 Des (DECISIONS 126). Huruf besar (/Produk) ditangani skrip di 404.astro, bukan vercel.json.
  Aturan satuan: `kisaranRupiah(r, d, true)` = "ribu/juta" untuk kalimat & pesan WA; tanpa `true` hanya untuk tabel/angka besar.
- /internal/pricelist punya tombol Unduh PDF + Cetak versi terbaru (DECISIONS 127). Setelah harga berubah: `npm run pricelist`,
  lalu commit `public/unduh/pricelist-atapura.pdf`.

## Terbaru (5 Desember 2026) — audit SEO & GEO
- `docs/riset/audit-seo-geo-2026-12-05.md`: GSC 324 tayang / 6 klik (22 Nov–3 Des), long-tail sudah posisi 3–7, kata kunci uang 56–86;
  0/27 di 10 besar, sumber AI = Instagram/YouTube/TikTok/marketplace; 64% kunjungan 30 hari = tim sendiri (23–25 Nov) + ±38 bot,
  8 klik WA semua hari uji. Penyebab: domain 12 hari, tanpa GBP/ulasan/tautan/proyek asli; teknis sehat. Urutan langkah di bagian 4.
- Bing 5 Des (tangkapan Rama): hanya 1 URL terindeks, sitemap belum terdaftar di Bing, 0 kutipan AI. ✅ Rama 5 Des: sitemap-index + sitemap-0 (81 URL, Success) terdaftar di Bing dan 81 URL dikirim lewat
  Submit URLs/Request indexing. ⏳ Cek Site Explorer Bing ±12 Des: Indexed harus naik dari 1.
  ✅ 5 Des: 81 URL dikirim lewat API Bing (`npm run bing`, kunci `BING_WEBMASTER_KEY` di .env.local; `-- --cek` = laporan status saja;
  jatah ±100/hari). Saat itu Bing baru merayapi beranda (26 Nov). Pakai `npm run bing -- /panduan/<slug>` tiap artikel baru tayang.
  `scripts/indexnow.mjs` kini hanya mengirim URL berubah (lastmod ≤ 3 hari, atau URL sebagai argumen; `--semua` untuk seluruh situs).

## Terbaru (25 November 2026) — kejar Dokter Atap di Bogor (DECISIONS 101)
- Riset SERP "atap bitumen bogor": `docs/riset/serp-atap-bitumen-bogor-2026-11-25.md`. Dokter Atap = pesaing utama (Bang Yusuf
  dulu hanya sales di sana, bukan pemilik). Atapura belum masuk 8 besar (domain dibuka 23 Nov).
- ✅ Halaman Kota Bogor ("Pasang atap bitumen Bogor…") + Kabupaten Bogor (Puncak/Cibinong), harga di jawaban singkat.
- ✅ Artikel `/panduan/atap-villa-puncak-bogor` tayang 25 Nov. ✅ Daftar isi samping desktop di semua artikel/area.
- ✅ `/area/sentul` ("Pasang atap bitumen Sentul Bogor", aturan estate Sentul City) + sampul sinematik desktop di artikel/area + kartu "Area lain" berfoto + telepon resmi (DECISIONS 103).
- ✅ `/area/rancamaya` (Ciawi, Tajur, Cicurug; Cicurug dilayani seperti Bogor, juga di Ops `wilayah.ts`) (DECISIONS 104).
- ✅ Riset pesaing 28 kata kunci + 4 artikel dimajukan + `/panduan/berat-atap-bitumen-per-m2` + `/panduan/atap-bitumen-gelombang-vs-genteng-aspal` (DECISIONS 105; tiap artikel diulas 7 sudut pandang). + `/panduan/atap-bitumen-berisik-saat-hujan` + `/panduan/atap-bitumen-vs-genteng-keramik-tanah-liat`. + `/panduan/cara-pasang-atap-bitumen` (dasar naskah video) + `/panduan/atap-bitumen-bocor` (artikel bocor lama diselaraskan: Atapura tidak membuka tambal bocor) + `/panduan/perawatan-atap-bitumen` (gambar di isi) + alat interaktif Diagnosa bocor (DECISIONS 106). Alat kecil lain ditunda (Rama: fokus keyword & isi). + `/panduan/ukuran-harga-genteng-aspal-per-lembar`. + `/panduan/analisa-harga-satuan-atap-bitumen` (AHSP PUPR SE 182/2025 tidak cocok untuk shingle). ⏳ Keputusan Rama/Yusuf: faktor underlayer Ops 1,1 vs sambungan 100–150 mm (DECISIONS 106). Antrean tandingan riset 25 Nov selesai; video YouTube + reel menyusul setelah akun sosmed (Rama 25 Nov: "nanti kita bikin juga video youtube dan reels").
- ✅ `/hitung` diarahkan ke "kalkulator atap bitumen" + bagian "Cara menghitung kebutuhan atap bitumen" (tabel 100 m² dari angka Ops) (DECISIONS 109).
- ✅ `/panduan/jenis-atap-rumah-paling-awet` (umur tiap bahan dari tabel pihak ketiga, jujur genteng aspal di bawah tanah liat/beton) (DECISIONS 110).
- ✅ Beranda berjudul "Jasa Pasang Atap Bitumen Jabodetabek…" + `/panduan/detail-atap-bitumen` dengan gambar potongan SVG sendiri di `public/unduh/detail/` (DECISIONS 111).
- ✅ `/panduan/atap-gazebo` (biaya dihitung per komponen untuk atap kecil) (DECISIONS 114). ⏳ Tanya Yusuf: biaya minimum/mobilisasi pekerjaan kecil?
- ✅ Artikel sirap/shingle diperluas jadi "Jenis atap bitumen" + gambar katalog 6 potongan dari foto brosur (DECISIONS 115).
- ✅ Riset 10 kata kunci teratas (`docs/riset/keyword-top-2026-11-25.md`) + artikel induk `/panduan/atap-bitumen-adalah` (DECISIONS 116). Search Console SUDAH aktif sejak 23 Nov (lihat atas); data impresi & status indeks bisa ditarik lewat service account `GSC_SA_KEY` di Ops `.env.local` (pola `Ops src/lib/gsc.ts`). Cek 25 Nov malam: 14 tayang s.d. 23 Nov; beranda, /hitung, harga per m², ganti asbes, Kota Bogor, detail, gazebo terindeks; artikel induk & perbandingan merek belum dikenal; cara pasang "di-crawl, belum diindeks".
- ✅ 26 Nov: celah kata kunci komersial (`docs/riset/keyword-komersial-2026-11-26.md`) → `/panduan/jasa-ganti-atap-rumah` +
  `/panduan/cara-memilih-kontraktor-atap-bitumen` (gantikan topik checklist penawaran Feb 2027), judul /produk "Jual atap bitumen…",
  /produk/rangka-baja-ringan "Jasa pasang rangka…", FAQ borongan & urutan pemasangan, "lima merek" dibersihkan (DECISIONS 117).
  ⏳ Tautkan `biaya-ganti-atap-rumah-baja-ringan` dari jasa-ganti-atap begitu tayang 15 Des. ✅ Urutan lapis diseragamkan,
  IndexNow dikirim. ⏳ Rama: Minta pengindeksan GSC untuk 2 artikel baru (kuota 26 Nov habis). ⏳ Tanya Rama: garansi rangka baja ringan yang kami pasang? perancah disewa siapa?
  bongkar asbes kami kerjakan sendiri?
- ✅ 26 Nov (lanjutan): 3 artikel terjadwal 1/4/8 Des (ganti genteng beton, 12 kesalahan pemasangan, cara memilih atap bitumen),
  2 topik kalender dibuang, berat Eco Roof dibetulkan 9,4 kg/m² (DECISIONS 118). ✅ 5 Des: tautan masuk genteng beton (1 Des) & 12 kesalahan (4 Des) masing-masing 2 dari artikel live (DECISIONS 122). ⏳ cara-memilih-atap-bitumen setelah tayang 8 Des.
- ✅ Instagram **@atapura.id** dibuat Rama 4 Des 2026 (akun Bisnis; @atapura sudah dipakai orang): ikon footer + JSON-LD `sameAs` di `bisnis.ts`. Postingan pertama 5 Des 2026: https://www.instagram.com/p/DgkO23flsBZ/. Threads & TikTok juga @atapura.id; ketiganya di footer, kartu "Media sosial" /kontak, dan llms.txt. Foto profil = `public/brand/avatar-profil-1080.png`. YouTube belum.
- ⏳ RENCANA (akun sudah ada): reel pendek dari tiap artikel — reel Instagram = sumber kutipan AI Overview nomor 1 (29× dari 28 kata kunci, riset 25 Nov). Naskah: angka bersumber, teks di layar, caption = jawaban singkat; rekaman proyek asli. Artikel dulu (Rama 25 Nov).
- ✅ 5 Des: beranda menyebut "Bogor" di judul, deskripsi, dan label H1 (DECISIONS 122); menu aktif = pill, foto paralaks tanpa celah (121). ⏳ Pantau GSC "atap bitumen bogor": beranda vs /area/kota-bogor.
- ⏳ Butuh Rama: Google Business Profile — isian siap tempel + syarat video verifikasi di `docs/gbp-isian.md` (5 Des); Rama perlu putuskan jam buka & alamat tampil/sembunyi. Ulasan menyusul.
- ⏳ Berikutnya: koleksi `/proyek` (studi kasus dari Rapor Ops) begitu ada proyek pertama di Bogor; etalase marketplace
  berlokasi Bogor; direktori lokal dengan NAP identik.

## Terbaru (25 November 2026) — sinkron harga dari Ops dijaga (DECISIONS 100)
- Sinkron gagal 24–25 Nov (pricelist Ops teracak Data contoh, dibetulkan di Ops 233/235/236); sekarang berhasil lagi, ops.json
  JABODETABEK-20261120 berlaku 20 Nov. Workflow melapor hasilnya ke Ops (merah di Hari ini bila gagal); kalkulator membaca
  faktor alas/lapis/starter/tambahan hari dari Ops; tes kalkulator tidak lagi memakai rupiah tetap.

## Mesin artikel SEO/GEO + backoffice di Ops (22 November 2026, DECISIONS 065; Ops 137)
- Keputusan Rama: borongan bulanan (±8 artikel/sesi), tayang otomatis Selasa & Jumat, bisa ditahan dari Ops; peringkat
  kompetitor lewat Serper.dev gratis; situs dibuka untuk Google begitu domain aktif. Fokus pembaca: Indonesia, khususnya Jabodetabek.
- ✅ Tahap 1 riset & kalender: `docs/riset/kalender-konten-2026-12.md` (temuan, strategi lokal, standar tiap artikel, daftar
  pantau GEO) + `data/kalender-artikel.csv` (31 topik berskor, 15 lokal; 9 bertanggal Desember = borongan 1). Autocomplete:
  `node tools/riset/autocomplete.mjs "<seed>" … > data/riset/autocomplete-YYYY-MM.csv`.
- ✅ Fondasi terjadwal: artikel ber-`terbit` setelah hari ini (WIB) dibuang di loader (`src/content.config.ts`) → tidak ada di
  halaman/daftar/sitemap/llms.txt; `.github/workflows/terbit-terjadwal.yml` deploy tiap 00:05 WIB bila ada artikel terbit hari itu.
- ✅ **Borongan 1 selesai** (DECISIONS 066): 9 artikel Desember terjadwal, sampul unik (Magnific 455 kredit), semua lolos
  `tools/artikel/cek.mjs`, tabel muat di HP 390 px, artikel harga lama disegarkan (Victory & Tegola). ✅ Promaxxi kini varian Ops
  sendiri `GT-MAXXI-PROMAXXI` 2,32 m² (Ops DECISIONS 140, harga sementara = Maxxi; tanya Bang Yusuf) → kalkulator internal pilih
  Maxxiroof/Promaxxi, kit & gambar marketplace ikut (gambar dibuat ulang; slide warna kini menyebut motif). Belum: (2) UnderMaster: brosur 16/32 kg & ">20°",
  lembar spek 18/36 kg, halaman web 8,91 m²/rol & 15–90° — situs memakai brosur. (3) Pratinjau artikel terjadwal untuk Rama
  belum ada (rencana: tahap 2 Ops).
- ✅ **Tahap 2 selesai** (DECISIONS 067, Ops 145): Ops → Lainnya → **Artikel website** (kalender, hitungan, tab per keadaan,
  Tahan/Lanjutkan khusus pemilik, tercatat di riwayat). Website kirim/tarik lewat `npm run artikel-ops` (otomatis di sinkron &
  sebelum terbit). Saat ini 59 artikel di Ops: 24 tayang, 9 terjadwal, 26 rencana.
- ✅ **Tahap 4 terpasang** (Ops DECISIONS 146): Ops → Marketing → **SEO & GEO** + workflow Ops `pantau-seo.yml` (Senin 06:00 WIB).
  Cek teknis sudah jalan (domain ✗, boleh diindeks ✗ mode konsep, sitemap 52 URL ✓, llms.txt ✓, PageSpeed 429 tanpa kunci).
  ✅ Kunci SerpApi (Free 250/bulan) dari `.env.local` website → secret Ops `SERPAPI_KEY` + `.env.local` Ops. Putaran 22 Nov:
  27 kata kunci, 25 ber-AI Overview, Atapura 0 (situs dikunci). Pesaing teratas: dokteratap.co.id (12 kata kunci, dikutip AI 3×),
  tokopedia (10), atapomah (7), id.onduline (6), maxxiroof (5). Perbaikan: hasil Google berupa pengalihan `/goto?url=` dibuka
  lewat `displayed_link`. SerpApi menyimpan cache 1 jam (gratis, tapi token susulan AI Overview kedaluwarsa) → jangan jalankan
  ulang dalam 1 jam bila butuh sumber AI lengkap.
  Opsional PSI_KEY (Google Cloud API key PageSpeed, tanpa billing) supaya kecepatan terukur.
- ✅ **Pengunjung website** (DECISIONS 069, Ops 157): beacon tanpa cookie di `Base.astro` → `api/kunjungan.mjs` → Ops
  `website_visits`. Ops → Marketing → Pengunjung website (7/30/90 hari, halaman, asal, perangkat, kota) + kolom "Dibaca 30 hari"
  di Artikel website. Diuji di produksi: browser asli tercatat, Googlebot & kiriman tanpa Origin tidak. 3 baris pertama
  (22 Nov) = kunjungan uji Claude (beranda ×2, artikel panas ×1).
- ✅ PageSpeed: `PSI_KEY` (project Google Cloud "Atapura", dibatasi ke PageSpeed Insights API) di `.env.local` website & Ops +
  secret Ops. Skor HP beranda 22 Nov: 98, LCP 2,1 dtk, CLS 0, TBT 0. Cek teknis tanpa jatah SerpApi:
  `node --experimental-strip-types scripts/pantau-seo.mjs --teknis-saja` (repo Ops).
- Menu Ops sudah dikelompokkan ulang sesi Ops (DECISIONS 147): Artikel website & SEO & GEO di grup Marketing.
- ⏳ Berikutnya: (a) ~~borongan 1~~ — tulis 9 artikel Desember sesuai standar di dokumen kalender; (b) ~~tahap 2~~; (c) tahap 4 SEO & GEO (Rama daftar
  Serper.dev, kunci ke `.env.local` Ops); (d) tahap 5 Search Console setelah domain aktif & `bisnis.konsep = false`.

## Cek kesehatan (22 November 2026, sore)
- ~~atapura.com BELUM terdaftar~~ (selesai 23 Nov, lihat atas): RDAP Verisign 404 (google.com 200 sebagai pembanding), tidak ada NS/A. Padahal canonical,
  sitemap, llms.txt, JSON-LD, pricelist PDF, dan PDF product knowledge semua menulis atapura.com. Tanyakan Rama: sudah bayar di
  registrar mana? Kalau belum, beli; kalau domain lain, ganti `site` di astro.config + `situs` di pricelist.astro +
  product-knowledge.astro. Situs tetap jalan di atapura.vercel.app.
- Sapu luberan 53 halaman publik (HP 390 + laptop 1230): 0 elemen keluar layar, 0 error JS (cek dibuktikan bisa gagal).
- Sinkron Ops jalan (tiap ±6 jam, jadwal GitHub sering molor dari "tiap jam"). Varian Ops per seri (GT-CTI-CT6, Tegola, Victory 2T)
  kini ikut ops.json untuk kalkulator internal per seri (DECISIONS 064): `/internal/kalkulator` punya pilihan Seri (CTI,
  Tegola, Victory) sehingga bundel CT6/Mosaik/Gothik benar. Tegola Master menunggu harga final di Ops.

## Terbaru (22 November 2026) — brosur resmi CTI, Tegola, Victory (DECISIONS 063)
- Data dikoreksi dari brosur: CT6 17 lembar = 2,32 m²; Tegola Premium Mosaik = segi enam, seri baru Premium Gothik, isi per bundel per seri, warna Tegola lengkap berkode (13 kelompok); aksesori CTI UnderMaster/BaseMaster/GuardMaster.
- Contoh warna CTI, Tegola, Victory = ubin foto dari brosur (dideteksi otomatis, diperbesar 2× + dipertajam), ubin di halaman merek diperbesar. Alat pewarna ulang (untuk merek tanpa brosur, mis. Javabitumen): `tools/warna/warnai.py`. Brosur asli di ~/Downloads (BROSUR CTI.pdf, Brosur tegola.pdf, Brosur Tamko & Victory.pdf).
- Ops sudah membuat varian GT-CTI-CT6; warna Ops perlu ditarik ulang dari produk.ts (sudah dikabari ke sesi Ops).
- Belum: harga Tegola per seri (brosur tanpa harga), garansi Victory per seri (lencana 25/20 tahun di brosur tidak jelas milik seri mana).

## Terbaru (20 November 2026)
- **Gambar marketplace pakai sistem slide baru** (DECISIONS 062, disetujui Rama di kanvas Claude Design): bingkai Pinus +
  kartu beratap + "Chat admin sebelum checkout" di tiap slide; urutan cover → deskripsi & spesifikasi → (warna) → penerapan →
  (hitung kebutuhan) → syarat & ketentuan. `npm run aset-marketplace` membuat ulang semua gambar. Belum: aturan ongkir & retur
  (tidak dicetak), foto cover rakitan merek selain CT3 (pakai tekstur seri), garis ukur per foto aksesoris, foto penerapan
  CT5/CT6/Tegola Master/Mosaik/Traditional (slide penerapan dilewati).
- **Product knowledge** `/internal/product-knowledge` (DECISIONS 054): cheatsheet sales + teks siap salin; PDF `npm run cheatsheet`
  → `public/unduh/product-knowledge-atapura.pdf` (buat ulang saat data berubah, sama seperti pricelist).
- Logo mitra transparan & tajam di `/branding` (unduh per logo + ZIP); `src/data/mitra.ts` = sumber logo & negara asal merek.
- **Pricelist v4** (DECISIONS 053) meniru referensi Rama, 26 halaman, `npm run pricelist`: halaman mitra (hal. 2), motif & warna per seri
  dengan foto di tiap halaman. Logo resmi belum ada untuk Javabitumen, Victory, K-Steel, Alphaproof, Bitumax (minta ke pemasok).
  Cek paginasi: `pw/hal.cjs` (scratchpad sesi) mencetak LUBER/SISA per halaman warna.
- Harga sheet Vendor masuk (Victory 200/220 rb, multiplek 12 mm 179 rb, flashing U 40 rb). Legend 270 rb belum di situs.
- **atapura.com** ditempel ke Vercel + jadi `site` default. **Rama beli domain 21 Nov** → isi DNS di registrar:
  A `@` 216.198.79.1, CNAME `www` cname.vercel-dns.com; lalu cek `https://atapura.com` 200.

## Sebelumnya (19 November 2026)
- **Pricelist PDF** (DECISIONS 051): template `src/pages/internal/pricelist.astro`, cetak `npm run pricelist` → `docs/pricelist/pricelist-atapura.pdf` (tidak di-commit). Cara revisi: `docs/pricelist/README.md`.
- **Plafon disembunyikan** lewat `TAMPIL_PLAFON` (bisnis.ts), Tegola Eco Roof & Top Shingles masuk (harga SEMENTARA), pricelist 16 halaman dengan halaman motif & warna per merek. DECISIONS 052.
- Halaman **/produk/aksesoris** + kelompok Aksesoris di /produk, menu atas "Panduan" → **"Artikel"** (`/artikel`, `/blog` dialihkan ke `/panduan`). DECISIONS 050.
- 6 gambar aksesoris sudah dibuat lewat MCP Magnific (log di `docs/magnific-log.md`). **Menunggu Bang Yusuf**: GRC 9 mm atau 12 mm, harga aluminium foil & ukuran lain.

## Status (2 November 2026, sesi 1)

Milestone 1 (bahan/atapura/04-ROADMAP.md):
- ✅ Kerangka Astro 7 + Tailwind v4 + Preact island + font self-hosted (Plus Jakarta Sans)
- ✅ `src/data/bisnis.ts` + `src/data/harga.ts` (harga = CONTOH, `contoh: true`) + self-check `src/data/harga.test.ts`
- ✅ Layout, header, footer, tombol WA melayang (HP), JSON-LD RoofingContractor (service-area, tanpa rating) + FAQPage
- ✅ Beranda v1: hero tekstur genteng + slip Hitung AKAL (berfungsi, pesan WA tersusun), "atap bocor" + diagram 5 lapis interaktif, tabel 3 merek + "kapan kami menyarankan pilihan lain", AKAL, area 13 kota, Rapor Proyek (kosong jujur), FAQ, penutup
- ✅ robots.txt (wildcard allow), llms.txt (dari data, tanpa angka harga contoh), sitemap
- ✅ `data/keyword-validasi.csv` — 50 keyword untuk dicek volumenya
- ✅ Deploy: akun Vercel khusus Atapura (deploy.md), secret `VERCEL_TOKEN` terpasang, workflow Actions → Vercel.
- ✅ DESIGN.md + `.impeccable/design.json` (documenter, mode gabung). Font: Uncut Sans tipis + miring (DECISIONS 011). WA sementara terpasang (012).
- ✅ Logo final Λtapura (DECISIONS 018) di `public/brand/` + terpasang di header, footer, favicon, JSON-LD. Halaman **/branding** = panduan brand & design system (unduh logo/ZIP, warna, huruf, komponen, foto, templat sosmed, penerapan, tulisan) — patokan konten sosmed. Ubah logo lewat `tools/logo/build.py`, lalu buat ulang ZIP (lihat `public/brand/README.md`). `vercel.json` cleanUrls aktif (halaman baru tanpa .html).

Review desain: Impeccable finish reviewer 2 putaran (fix → fix). Semua 8 temuan material + 2 regresi sudah diperbaiki; putaran ketiga (verdict) belum dijalankan. Detektor Impeccable: 0 temuan (terbukti bisa menangkap slop di fixture).

## Prioritas berikutnya (POV calon customer + riset a2, 2 Nov 2026)
Sumber: docs/riset/kompetitor-website-2026-11-02.md, docs/riset/audit-seo-geo-2026-11-02.md. Quick wins audit di kode SUDAH dikerjakan (commit c1bce77).
Bisa dibangun tanpa data baru:
1. Bagian "Pilih warna" (swatch dari foto sampel asli — tekstur Magnific hanya ilustrasi, wajib label "cek sampel fisik saat survey").
2. Tabel termin bayar + "Cara klaim garansi" (isi persentase DP/termin menunggu Rama).
3. ~~"Cek Atap Gratis"~~ dibatalkan Rama 4 Nov 2026: perawatan lewat laporan WhatsApp, tim hanya datang bila ada kebocoran/kerusakan (DECISIONS 035).
4. Halaman /harga-atap-bitumen, /atap-bitumen, /tentang (hanya Ramadan Saputra yang disebut — DECISIONS 027), /cara-kerja, /garansi (multi-halaman = SEO).
Butuh data/aksi Rama: harga resmi, garansi (tahun), termin DP, foto proyek asli + ulasan Google, brosur/TDS (pusat unduhan), spesifikasi teknis per merek (kemiringan min., berat, angin), domain sendiri, Google Business Profile, Search Console, telepon resmi, logo (a2).

## Revisi Bang Yusuf (DECISIONS 024) — ✅ terpasang 2 Nov 2026
Kalkulator: spek pendukung + harga terpasang/m² (qty material hanya di `/internal/kalkulator`, DECISIONS 026); cara bayar material lunas sebelum kirim + jasa 40/30/30; luar Jabodetabek dilayani (survey berbayar). Menunggu jawaban Bang Yusuf: flashing 0,4 m/m², harga GRC & Javabitumen, Flashing Z, biaya survey luar kota, boleh-tidaknya klaim pengalaman Papua dst. tampil publik.

## Konten SEO/GEO (DECISIONS 029, 031) — ✅ live 3 Nov 2026
- 13 artikel /panduan; semua klaim teknis bersumber (docs/riset/product-knowledge-atap-bitumen.md). Klaim baru wajib dicek ke dokumen itu atau sumber primer dulu.
- 11 halaman /area (Jakarta, Kota/Kab Bogor, Kota/Kab Tangerang, Tangsel, Bandung, Bali, Batam, Palembang, Balikpapan) dari data BPS/BMKG (docs/riset/data-lokal-area.md).
- 15 halaman /area live (termasuk Depok, Kota/Kab Bekasi, Surabaya). Belum: curah hujan lokal Depok & Kab Bekasi (portal Open Data Jabar sedang mati 3 Nov — coba lagi); nama kecamatan (cocokkan ke Kemendagri dulu); spesifikasi Javabitumen (situs resmi suspended — minta datasheet ke distributor).
- 21 artikel /panduan (8 per persona, DECISIONS 033) + 3 artikel Inggris /en/guides. Jurnal di docs/riset/jurnal-atap.md; klaim hukum PBG dari PP 16/2021.
- Belum: angka dB hujan untuk genteng aspal; nilai TKDN produk.
- Efek SEO baru terasa setelah `bisnis.konsep = false` (sekarang robots Disallow + noindex) dan Search Console terpasang.

## Tampilan HP seperti aplikasi native (DECISIONS 032) — 3 Nov 2026
✅ Skala ukuran HP (token --hp-*), ✅ bilah tab bawah + bilah atas kaca buram, ✅ kartu geser layanan & AKAL, daftar panduan ringkas.
✅ Hero HP ringkas (label, judul, satu tombol, bukti), ✅ 7 tahap Cara kerja kartu bertumpuk, ✅ fakta 2×2 menghitung naik, ✅ kalimat menebal ikut gulir, ✅ tombol panah dalam bulatan, ✅ warna kartu geser, ✅ tiap bagian kartu membulat di latar #dde2dc.
⏳ Berikutnya bila diminta: daftar area jadi geser, testimoni setelah ada ulasan asli.

## Variasi dari situs acuan (DECISIONS 034) — 3 Nov 2026
✅ Bento bukti desktop, ✅ garis denah (Merek, Rapor), ✅ kartu contoh Hitung AKAL di hero desktop, ✅ wordmark raksasa footer, ✅ komponen logo klien (tersembunyi sampai `src/data/klien.ts` diisi), ✅ fix celah foto hero HP.
⏳ Kandidat berikutnya dari daftar 17 (bila diminta): foto "untuk siapa" yang melebar saat disentuh, kartu proses dengan mini-UI, kuis 1 klik masalah atap, swatch warna berkode + foto tekstur (butuh foto & kode katalog), cerita proyek editorial "Proyek Vol.1", testimoni video, unduhan lembar spesifikasi/RKS — yang butuh data asli menunggu proyek pertama.

## Produk & layanan (DECISIONS 036–041) — ✅ live 4 Nov 2026
- 5 merek: Maxxi, CTI, Javabitumen, Tegola, Victory. `/produk` + `/produk/[slug]` dari `src/data/produk.ts`; harga hanya dari `harga.ts` (Tegola "tanya admin" — tunggu harga Bang Yusuf; Victory sudah ada, DECISIONS 043).
- Seri tampil sebagai foto close-up (`assets/gambar/seri/`), contoh warna = foto seri diwarnai ulang (`assets/gambar/warna/`, skrip di DECISIONS 042), penerapan semua beratap rectangular/3-tab.
- Warna hanya dari daftar resmi (riset `docs/riset/produk-per-merek.md`); warna yang hanya ada di katalog pihak ketiga ditahan.
- Ilustrasi penerapan via Magnific MCP (`.mcp.json`, login OAuth Rama). Aturan kredit DECISIONS 039, log `docs/magnific-log.md`. Generate hanya setelah "ok" Rama.
- Belum: dokumen resmi Javabitumen (spek) & Victory (pabrikan, ukuran, garansi), harga Tegola, konfirmasi stok warna tambahan CTI.

## Lini plafon & rangka, katalog ala toko online, tipografi hibrida (DECISIONS 044–046) — ✅ live 18 Nov 2026
- Rangka baja ringan per merek (Taso Rp230 rb, Hi-Steel Rp200 rb, K-Steel Rp195 rb per m² terpasang; jasa saja Rp55 rb) — `/produk/rangka-baja-ringan`, kalkulator internal pilih merek, publik "Rp195–230 rb".
- Plafon PVC Shunda (Rp300–370 rb/m²) & Javafon (= "Java Plafon", Rp200–260 rb/m²) — `/produk/shunda`, `/produk/javafon`; motif = nama + kode resmi (dilipat), garansi pasang 1 th; garansi material "sesuai ketentuan pabrik" (angka 10 th dicabut sementara, DECISIONS 047). Kalkulator punya langkah Atap/Plafon; `/?merek=X#hitung` memilih merek.
- `produk.ts`: `lini` (atap/plafon/rangka), `LINI`, `atribut`, helper `sampulProduk`/`rentangProduk`/`namaLengkap`/`fotoWarna`. Komponen `KartuProduk` (katalog berfoto) & `LayananFoto` (kartu layanan berfoto, beranda + /produk; `IkonLayanan` dihapus DECISIONS 123). Riset: `docs/riset/plafon-merek-kompetitor.md`, `rangka-baja-ringan.md`, `ux-ecommerce-katalog.md` (saran 2, 4, 6, 11, 12 belum dikerjakan: galeri di hero merek, tab bar HP sadar halaman, swatch mini di kartu, swatch bisa diketuk, tabel spek seragam).
- Font: Public Sans (judul & teks besar) + Inter (teks kecil), sama di semua perangkat. SF Pro dilarang lisensi. Daftar teks besar non-judul di `global.css` (`--font-merek`).
- Magnific: saldo ±1.141 kredit (paket Plus) — hemat; log di `docs/magnific-log.md`.
- **Atapura Ops perlu menyalin**: rangka per merek (ganti 220 rb di resep), lini Plafon (Shunda/Javafon, harga terpasang, termasuk/tidak termasuk, garansi 10 th/1 th), `pekerjaan` lead tambah plafon. Prompt pembuka untuk sesi Ops ada di laporan 18 Nov.
- Nilai SEMENTARA hasil riset (DECISIONS 047, dikoreksi Bang Yusuf Kamis 19 Nov): harga Tegola (genteng ±420 rb, terpasang 700–750 rb, masuk kalkulator), harga plafon barang saja, m²/hari plafon & rangka, survey gratis plafon & rangka, garansi rangka (pasang 5 th, Taso 10 th tahan karat). Daftar pertanyaan Kamis ada di DECISIONS 047.

## Status konsep
Situs masih KONSEP untuk partner (DECISIONS 017): `bisnis.konsep = true` → noindex + robots Disallow. Ubah ke false setelah angka termin/garansi/harga final. Penyebutan rekening dihapus dari seluruh situs (permintaan Rama 4 Nov 2026); nomor rekening jangan pernah ditulis di situs/repo, cukup di penawaran/invoice lewat WA.

## Menunggu dari Rama
WhatsApp bisnis, harga resmi per merek, durasi garansi pemasangan, logo, foto proyek/Magnific, brosur Javabitumen, status agen resmi, NIB/NPWP setelah PT terbit.

## Berikutnya (urutan wajib — DECISIONS 014)
0. **Foto Magnific LENGKAP (2 Nov):** 4 foto Magnific (08-ASET-MAGNIFIC.md no. 1 hero rumah golden hour, 4 hujan di atap, 5 tukang memasang, 6 villa/kafe) di `assets/gambar/magnific/`, . Situs patokan sudah dipilih: sunrun, otovo, enphase — pola di docs/desain/patokan-situs.md. Butuh juga dari Rama: nama, foto asli, satu paragraf & email untuk "pesan pendiri".
   Status foto (sesi a2): ✅ hero-hp, tekstur-{charcoal,coklat,abu,merah,hijau}, rumah-{cluster,villa,kafe,ruko} (atap abu, mendung — untuk visualizer warna). ✅ hujan-desktop (16:9), hujan-hp (4:5), tukang-4x5 (tangan & wajah dicek wajar), segmen-villa-3x2, segmen-kafe-3x2 (golden hour); hujan-biru-3x2 = alternatif biru dingin. ✅ hero-desktop 2688×1504 (upscale Magnific 2x). ✅ tukang-1x1 & segmen-{villa,kafe}-4x5 = potongan dari 4x5/3x2 (hemat kredit). Prompt final ada di percakapan sesi a2 (tanpa hex, tanpa kata "Indonesian" — memicu ornamen Bali). Disimpan JPG q92 (PNG asli 10 MB/biji di ~/Downloads/board-creations (1)).
   Lalu buat MOCKUP satu halaman (artifact/HTML statis, desktop + HP) untuk disetujui. Jangan rombak kode beranda sebelum mockup disetujui.
1. Rama cek https://atapura.vercel.app di HP.
2. Verdict pass reviewer + documenter → DESIGN.md + `.impeccable/design.json`.
3. Milestone 2 (mesin konten): content collections, template produk/proyek/area/artikel.
4. Uji lapisan desktop di Safari & Firefox (efek scroll butuh dukungan animation-timeline; tanpa itu efeknya otomatis tidak muncul).
5. Rapikan skala tipografi: 21 catatan advisory detektor (ukuran huruf di luar skala DESIGN.md) → satukan jadi token ukuran.
6. Polesan: skill better-ui/better-typography/web-typography di slip & tabel; uji di iPhone Rama.

## Catatan teknis
- Screenshot uji: skrip Playwright di scratchpad sesi; executable Chromium `~/Library/Caches/ms-playwright/chromium-1243/...` (versi Playwright global butuh 1246 yang belum terunduh).
- `.vercelignore` wajib pola berawalan `/` — `data/` tanpa `/` ikut membuang `src/data`.
