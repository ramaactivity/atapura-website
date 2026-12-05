# Isian Google Business Profile Atapura (siap tempel)

Disiapkan 5 Des 2026 dari `src/data/bisnis.ts` supaya nama, alamat, dan nomor **identik** dengan situs (NAP sama = sinyal lokal kuat).
Dibuat dari akun Google bisnis **atapurakaryalestari@gmail.com** (pemilik Search Console & Bing), bukan akun pribadi.
Mulai di https://business.google.com/create

## Isian

| Kolom | Isi | Catatan |
|---|---|---|
| Nama usaha | `Atapura` | Jangan ditambah kata kunci ("Atapura Jasa Atap Bitumen Jabodetabek") — melanggar aturan Google, bisa ditangguhkan |
| Kategori utama | `Kontraktor atap` (Roofing contractor) | Satu kategori cukup. Jangan pilih kategori toko/perbaikan bocor (Atapura tidak membuka tambal bocor) |
| Lokasi yang bisa dikunjungi pelanggan? | **Tidak** (usaha area layanan) | Alamat tetap diisi untuk verifikasi tapi disembunyikan. Pilih "Ya" hanya bila Cisarua benar-benar kantor/gudang berpapan nama yang boleh didatangi |
| Alamat (untuk verifikasi) | `Jl. Raya Puncak Kp. Cibeureum RT 01 RW 01 No. 87, Cisarua, Kec. Cisarua, Kabupaten Bogor, Jawa Barat 16750` | Sama persis dengan footer situs |
| Area layanan | Jakarta Selatan, Jakarta Timur, Jakarta Barat, Jakarta Utara, Jakarta Pusat, Kota Bogor, Kabupaten Bogor, Depok, Kota Tangerang, Kabupaten Tangerang, Tangerang Selatan, Kota Bekasi, Kabupaten Bekasi | Ketik satu per satu, pilih dari saran Google. Maks 20 |
| Telepon | `0896-1138-4767` | Nomor resmi = nomor WA |
| Situs | `https://atapura.com` | |
| Jam buka | **menunggu Rama** | Isi jam WA benar-benar dibalas. `bisnis.jamKerja` di situs ikut diisi sama |
| Tanggal buka | November 2026 | Situs & usaha mulai beroperasi |
| Profil sosial | Instagram `https://www.instagram.com/atapura.id/`, TikTok `https://www.tiktok.com/@atapura.id` | Menu Edit profil → Profil sosial |
| Logo | `public/brand/avatar-profil-1080.png` (1080×1080) | Sama dengan foto profil IG |
| Sampul | `public/og/beranda.jpg` (1200×630) sementara | Ganti dengan foto proyek/tim asli begitu ada |

## Deskripsi (612/750 karakter, tanpa tautan — aturan Google)

> Mau ganti atap asbes atau genteng lama, atau pasang atap baru untuk rumah, villa, kafe, dan proyek di Jabodetabek? Atapura memasang atap bitumen (genteng aspal) Maxxi, CTI, Javabitumen, Tegola, dan Victory, lengkap dengan lapisan di bawahnya: alas multiplek, underlayer, nok, dan flashing. Kami juga memasang rangka atap baja ringan dan menjual materialnya terpisah. Survey di Jabodetabek gratis. Harga dihitung terbuka per meter persegi, dengan rincian apa yang sudah dan belum termasuk. Pemasangan bergaransi 5 tahun untuk kebocoran dan kesalahan pasang. Proyek di luar Jabodetabek bisa dibahas lewat WhatsApp.

Sumber klaim: garansi 5 tahun & cakupannya (`bisnis.garansi`), survey gratis Jabodetabek (`bisnis.survey`), merek (`bisnis.merek`),
lapis pemasangan (/cara-kerja). Tanpa janji kunjungan rutin/kontrak (memori "jangan over promise").

## Layanan (menu Edit layanan → tambah layanan khusus)

1. Pasang atap bitumen (genteng aspal)
2. Ganti atap asbes ke atap bitumen
3. Ganti genteng beton/keramik ke atap bitumen
4. Pasang rangka atap baja ringan
5. Jual material atap bitumen dan aksesoris
6. Survey dan hitung kebutuhan atap

Harga tidak dicantumkan di GBP (berubah mengikuti Ops); arahkan ke /hitung lewat tombol situs.

## Verifikasi (bagian paling sulit)

Usaha area layanan baru hampir selalu diminta **video verifikasi**: satu rekaman tanpa putus dari HP yang menunjukkan
1. lokasi (papan jalan/lingkungan sekitar alamat),
2. bukti usaha: papan nama/spanduk Atapura, stok material, alat kerja, mobil/seragam berlogo,
3. bukti mengelola: buka gudang/kantor dengan kunci, dokumen usaha, akses ke alat.
Tanpa satu pun tanda merek Atapura di lokasi, verifikasi sering ditolak. Siapkan minimal spanduk/papan kecil berlogo
(logo: `public/brand/atapura-logo.png`) sebelum merekam. PT masih dalam proses pendirian — itu tidak menghalangi GBP.

## Setelah terverifikasi (Claude)

- Tautan Maps masuk `bisnis.sosmed` (JSON-LD `sameAs`) + jam buka ke `bisnis.jamKerja`.
- Minta ulasan dari klien pertama lewat tautan "Minta ulasan" GBP (bukan ulasan dari tim/keluarga — melanggar aturan, bisa dihapus massal).
- Posting GBP mingguan dari artikel/reel yang sama.
