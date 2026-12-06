// Kit listing marketplace (Ops DECISIONS 125 tahap C, website DECISIONS 058): judul, deskripsi, varian, atribut, berat &
// dimensi kirim, dan keyword per produk — semua DITURUNKAN dari produk.ts, aksesoris.ts, harga.ts (angka dari Atapura Ops),
// bisnis.ts. Jangan ketik spesifikasi di sini. Harga tayang tidak di sini: ada di Ops → Harga marketplace (satu sumber).
// Aturan isi: tanpa klaim tak bersumber, tanpa batas wilayah, tanpa nomor/link luar platform (dilarang di deskripsi
// marketplace; arahan ke laman resmi hanya lewat NOTE_LAMAN: cari nama, tanpa alamat/nomor). Angka yang belum pasti masuk `cek` (ditampilkan "Perlu dicek"), tidak ditebak.
import { aksesoris } from './aksesoris';
import { bisnis } from './bisnis';
import { harga, seriGenteng } from './harga';
import { asalMerek } from './mitra';
import { type Produk, produk, seriJual, warnaSeri } from './produk';

/**
 * Batas yang dipegang kit: judul ≤ 100 & deskripsi ≤ 3.000 karakter lolos di keempat marketplace.
 * Sumber (dicek 20 Nov 2026): Shopee mass upload resmi (judul 5–100, deskripsi 20–3.000); Tokopedia & TikTok Shop Seller
 * Center resmi (judul ≥ 25; batas atas belum terverifikasi); Lazada dokumen developer (judul ≤ 255, deskripsi ≤ 25.000);
 * Blibli panduan seller 2021 (deskripsi ≤ 4.000; batas judul belum terverifikasi).
 */
export const BATAS = { judulMin: 25, judulMaks: 100, deskripsiMaks: 3000 } as const;
export const MARKETPLACE_BATAS = [
  { nama: 'Shopee', judul: '5–100 karakter', deskripsi: '20–3.000 karakter', sumber: 'Template mass upload Shopee (resmi)' },
  { nama: 'Tokopedia & TikTok Shop', judul: 'minimal 25 karakter', deskripsi: 'belum terverifikasi', sumber: 'Seller Center (resmi, 27 Agu 2026)' },
  { nama: 'Lazada', judul: 'maksimal 255 karakter', deskripsi: 'maksimal 25.000 karakter', sumber: 'Dokumen API Lazada Open Platform' },
  { nama: 'Blibli', judul: 'belum terverifikasi', deskripsi: 'maksimal 4.000 karakter', sumber: 'Panduan Blibli Seller Center 2021' },
] as const;

export type Listing = {
  id: string;
  kelompok: 'genteng' | 'aksesoris' | 'jasa';
  nama: string;
  /** Satuan yang dijual di marketplace. */
  satuan: string;
  judul: string;
  /** Cadangan ≤ 70 karakter (judul lama Tokopedia / tampilan sempit). */
  judulPendek: string;
  deskripsi: string;
  varian: { judul: string; pilihan: string[] } | null;
  /** Aksesoris yang harganya beda per pilihan: pilihan → kode varian Ops (SKU & harga per pilihan di meja unggah Ops). */
  varianKode?: Record<string, string>;
  atribut: { label: string; nilai: string }[];
  kirim: { berat: string | null; dimensi: string | null };
  keyword: string[];
  /** Hal yang wajib dicek sebelum upload. */
  cek: string[];
  /** Asal data & gambar untuk aset infografis (/internal/aset-marketplace). */
  ref: { jenis: 'seri'; produk: string; seri: string | null } | { jenis: 'aksesoris'; slug: string } | { jenis: 'jasa' };
};

const angka = (n: number) => n.toLocaleString('id-ID', { maximumFractionDigits: 2 });
const nilai = (daftar: { label: string; nilai: string }[], ...label: string[]) => daftar.find((x) => label.includes(x.label))?.nilai;
const bersih = (t: string) => t.replace(/\s*Spesifikasi teknis menunggu dokumen resmi\.?/g, '').replace(/\s*Syarat garansi pabrik menunggu dokumen resmi\.?/g, '').trim();
const pasJudul = (...calon: string[]) => calon.find((c) => c.length <= BATAS.judulMaks) ?? calon[calon.length - 1].slice(0, BATAS.judulMaks);
const garansiPasang = bisnis.garansiPemasanganTahun;
/** Baris spek berisi harga situs ("Genteng saja ±Rp315 ribu") tidak boleh ikut deskripsi: harga marketplace diatur di Ops. */
const HARGA_SPEK = /Rp\s?\d/;
const susutPct = Math.round(harga.susut * 100);

const penutupPasang = () =>
  [
    'BUTUH PEMASANGAN?',
    `Atapura juga aplikator atap bitumen: survey dan ukur dulu, lalu penawaran tertulis.${garansiPasang ? ` Pemasangan oleh tim Atapura bergaransi tertulis ${garansiPasang} tahun.` : ''} Chat kami untuk jadwal survey.`,
  ].join('\n');

/**
 * Penutup tiap deskripsi (Rama 4 Des): mengenalkan laman resmi secara halus. Sengaja TANPA alamat situs, nomor, atau kata
 * "WA/WhatsApp" (yang itu disaring & dihukum marketplace); pembeli diminta mencari nama Atapura, nomor admin ada di situs.
 */
export const NOTE_LAMAN = [
  'KENAL ATAPURA LEBIH DEKAT',
  'Mau hitung perkiraan biaya atap, lihat warna tiap merek, atau baca panduan pasang dulu? Semuanya ada di laman resmi kami, cari saja "Atapura" di Google. Nomor admin untuk tanya survey juga ada di sana.',
].join('\n');

/** Note wajib di tiap deskripsi (Bang Yusuf 20 Nov): ditaruh di paragraf kedua supaya terlihat di pratinjau deskripsi. */
export const NOTE_CHAT = 'Chat admin dulu untuk ketersediaan stok dan pengiriman.';

/**
 * Pilihan variasi warna satu listing: "Nama (KODE)". Seri bermotif banyak (Tegola Eco Roof, Top Shingles) punya warna bernama
 * sama di motif berbeda, padahal marketplace menolak nama pilihan kembar → nama motif disisipkan ("Mixed Red Traditional (013)").
 * Dipakai teks varian listing DAN gambar variasi (aset.ts), supaya keduanya selalu cocok (Ops DECISIONS 279).
 */
export function pilihanWarna(p: Produk, namaSeri: string | null) {
  const grup = warnaSeri(p, namaSeri);
  const semua = grup.flatMap((g) => g.daftar.map((w) => ({ w, g })));
  const kembar = (nama: string) => semua.filter((x) => x.w.nama === nama).length > 1;
  return semua.map(({ w, g }) => {
    const motif = kembar(w.nama) ? g.judul.replace(namaSeri ?? '', '').trim() : '';
    const nama = motif ? `${w.nama} ${motif}` : w.nama;
    return { pilihan: w.kode ? `${nama} (${w.kode})` : nama, nama, w, tekstur: g.tekstur };
  });
}

const rapikan = (baris: (string | false | null | undefined)[]) =>
  baris
    .filter((x): x is string => typeof x === 'string')
    .filter((x, i, a) => !(x === '' && a[i - 1] === ''))
    .join('\n')
    .trim();

// ── Genteng: satu listing per seri, warna = varian ──────────────────────────────────────────────────────────────
function listingGenteng(p: Produk, s: Produk['seri'][number]): Listing {
  const nm = s.nama.toLowerCase().includes(p.nama.toLowerCase().slice(0, 4)) ? s.nama : `${p.nama} ${s.nama}`;
  const asal = asalMerek[p.nama];
  const cek: string[] = [];
  const isi = nilai(s.spek, 'Isi per bundel');
  const m2Spek = isi?.match(/([\d.,]+)\s*m²/);
  // Isi m² dari Ops: varian per seri bila ada (seriGenteng, mis. CT6 & Promaxxi 2,32 m²); merek tanpa peta seri = satu varian.
  const petaSeri = p.harga ? seriGenteng[p.harga] : undefined;
  const dariOps = p.harga ? (petaSeri ? petaSeri[s.nama]?.m2PerBundel : harga.merek[p.harga].m2PerBundel) : undefined;
  const m2 = m2Spek ? Number(m2Spek[1].replace(',', '.')) : dariOps ?? null;
  if (!m2) cek.push('Isi m² per bundel belum pasti untuk seri ini — minta brosur/isi pak ke vendor.');
  const beratSpek = nilai(s.spek, 'Berat');
  const kgBundel = beratSpek?.match(/\(([\d.,]+)\s*kg per bundel\)/);
  const kgM2 = beratSpek?.match(/±?([\d.,]+)\s*kg\/m²/);
  const berat = kgBundel ? `${kgBundel[1]} kg per bundel` : kgM2 && m2 ? `±${angka(Number(kgM2[1].replace(',', '.')) * m2)} kg per bundel (dihitung dari berat per m²)` : null;
  if (!berat) cek.push('Berat paket belum ada — timbang satu bundel.');
  const ukuran = nilai(s.spek, 'Ukuran per lembar');
  cek.push('Tinggi tumpukan bundel belum tercatat — ukur untuk kolom dimensi paket.');
  const garansi = p.terverifikasi ? nilai(s.spek, 'Garansi', 'Garansi pabrik') ?? nilai(p.fakta, 'Garansi produk') : undefined;
  const thGaransi = garansi?.match(/(\d+)\s*tahun/)?.[1];
  const kemiringan = nilai(p.fakta, 'Kemiringan');
  const warna = pilihanWarna(p, p.seri.length ? s.nama : null).map((w) => w.pilihan);
  const panjang = warna.filter((w) => w.length > 20);
  if (panjang.length) cek.push(`${panjang.length} nama pilihan warna lebih dari 20 karakter (nama motif disisipkan karena warna kembar antar motif). Bila marketplace menolak, singkat nama motifnya.`);
  const contohBundel = m2 ? Math.ceil((100 * (1 + harga.susut)) / m2) : null;

  // Dijual per m² di marketplace (Bang Yusuf 20 Nov); isi bundel ditulis supaya pembeli tahu kelipatan pesanannya.
  const judul = pasJudul(
    `Genteng Aspal Bitumen ${nm} per m²${m2 ? ` Isi ${angka(m2)} m²/Bundel` : ''}${thGaransi ? ` Garansi ${thGaransi} Tahun` : ''} Atap Shingle`,
    `Genteng Aspal Bitumen ${nm} per m²${m2 ? ` Isi ${angka(m2)} m²/Bundel` : ''}${thGaransi ? ` Garansi ${thGaransi} Tahun` : ''}`,
    `Genteng Aspal ${nm} per m²${m2 ? ` Isi ${angka(m2)} m²/Bundel` : ''}`,
  );
  const judulPendek = `Genteng Aspal ${nm} per m²`.slice(0, 70);

  const deskripsi = rapikan([
    `${nm}, genteng aspal (asphalt shingle)${asal ? ` buatan ${asal}` : ''}. ${bersih(s.ringkas)}`,
    '',
    NOTE_CHAT,
    '',
    'SPESIFIKASI',
    m2 ? `• Isi per bundel: ${angka(m2)} m²${isi && !m2Spek ? ` (${isi})` : ''}` : isi ? `• Isi per bundel: ${isi}` : null,
    ...s.spek.filter((k) => k.label !== 'Isi per bundel' && !HARGA_SPEK.test(k.nilai)).map((k) => `• ${k.label}: ${k.nilai}`),
    kemiringan ? `• Kemiringan atap: ${kemiringan}` : null,
    '',
    warna.length ? 'PILIHAN WARNA' : null,
    warna.length ? `${warna.join(', ')}. Pilih di varian. Warna di layar bisa sedikit berbeda dari aslinya.` : null,
    '',
    'CARA PASANG',
    'Genteng aspal dipaku di atas papan alas (multiplek atau GRC) yang sudah dilapisi underlayer. Papan alas, underlayer, paku bitumen, dan flashing tersedia terpisah di toko kami.',
    '',
    'HARGA & PEMESANAN',
    m2
      ? `Harga per m². Genteng dikirim per bundel isi ${angka(m2)} m², jadi jumlah pesanan dibulatkan ke kelipatan ${angka(m2)} m². Hitung kebutuhan: luas atap ditambah sekitar ${susutPct}% untuk potongan dan sambungan. Contoh: atap 100 m² → pesan ±${angka(contohBundel! * m2)} m² (${contohBundel} bundel).`
      : 'Harga per m². Genteng dikirim per bundel; chat kami untuk isi bundel dan jumlah pesanan.',
    '',
    garansi ? 'GARANSI' : null,
    garansi ? `Garansi pabrik ${garansi}, mengikuti syarat dokumen garansi pabrik.` : null,
    '',
    penutupPasang(),
    '',
    NOTE_LAMAN,
  ]);

  const merek = p.nama;
  return {
    id: p.seri.length ? `${p.slug}-${s.nama.toLowerCase().replace(/[^a-z0-9]+/g, '-')}` : p.slug,
    kelompok: 'genteng',
    nama: nm,
    satuan: 'm²',
    judul,
    judulPendek,
    deskripsi,
    varian: warna.length ? { judul: 'Warna', pilihan: warna } : null,
    atribut: [
      { label: 'Merek', nilai: merek },
      { label: 'Seri', nilai: s.nama },
      asal ? { label: 'Negara asal', nilai: asal } : null,
      { label: 'Jenis', nilai: 'Genteng aspal (asphalt shingle)' },
      ukuran ? { label: 'Ukuran per lembar', nilai: ukuran } : null,
      { label: 'Satuan jual', nilai: m2 ? `per m², dikirim per bundel isi ${angka(m2)} m²` : 'per m², dikirim per bundel' },
      m2 ? { label: 'Isi per kemasan', nilai: `${angka(m2)} m² per bundel` } : null,
      garansi ? { label: 'Garansi', nilai: `${garansi} (pabrik)` } : null,
      { label: 'Kondisi', nilai: 'Baru' },
    ].filter((x): x is { label: string; nilai: string } => x !== null),
    kirim: { berat, dimensi: ukuran ? `${ukuran.replace(/\s*mm$/, '')} mm (ukuran lembar) × tinggi bundel` : null },
    keyword: [`genteng aspal ${merek.toLowerCase()}`, `genteng bitumen ${merek.toLowerCase()}`, nm.toLowerCase(), 'genteng aspal', 'atap bitumen', 'asphalt shingle', 'atap shingle', 'genteng bitumen'],
    ref: { jenis: 'seri', produk: p.slug, seri: p.seri.length ? s.nama : null },
    cek: p.slug === 'javabitumen' ? ['Isi bundel bentrok: Ops 3,0 m² vs daftar pesaing 3,1 m² (21 lembar) — cocokkan ke vendor.', ...cek] : cek,
  };
}

// ── Aksesoris: judul disusun per barang (spesifikasi utama di depan) ───────────────────────────────────────────
const JUDUL_AKSESORIS: Record<string, (s: { label: string; nilai: string }[]) => string[]> = {
  multiplek: () => ['Multiplek 9 mm 12 mm 122 x 244 cm Papan Alas Atap Genteng Aspal Bitumen', 'Multiplek 9 mm 12 mm 122 x 244 cm Alas Atap Bitumen'],
  grc: () => ['GRC Board 9 mm 120 x 240 cm Papan Semen Alas Atap Genteng Aspal Bitumen', 'GRC Board 9 mm Alas Atap Bitumen'],
  underlayer: () => ['Underlayer Atap 1 x 10 m Self Adhesive dan Non Woven Lapisan Bawah Genteng Aspal Bitumen', 'Underlayer Self Adhesive dan Non Woven 1 x 10 m'],
  membrane: () => ['Membrane Torching Bitumen 1 x 10 m Waterproofing Dak Beton Atap Landai Talang', 'Membrane Torching Bitumen 1 x 10 m'],
  'flashing-u': () => ['Flashing U Zincalume 0,35 mm 120 cm Penutup Tepi Atap Genteng Aspal Bitumen', 'Flashing U Zincalume 120 cm Atap Bitumen'],
  'flashing-z': () => ['Flashing Z Zincalume 0,35 mm 120 cm Wall Flashing Atap ke Dinding Genteng Aspal', 'Flashing Z Zincalume 120 cm Wall Flashing'],
  paku: () => ['Paku Bitumen Kepala Lebar Roofing Nail untuk Genteng Aspal Shingle per pcs', 'Paku Bitumen Roofing Nail per pcs'],
  skrup: () => ['Skrup Multiplek GRC 1 Inci untuk Papan Alas Atap Genteng Aspal Bitumen per pcs', 'Skrup Papan Alas Atap Bitumen per pcs'],
  'aluminium-foil': () => ['Aluminium Foil 1 x 30 m Insulasi Peredam Panas Atap Single Double', 'Aluminium Foil 1 x 30 m Insulasi Panas Atap'],
};
const KEYWORD_AKSESORIS: Record<string, string[]> = {
  multiplek: ['multiplek 12 mm', 'multiplek 9 mm', 'triplek atap', 'alas genteng aspal', 'papan alas atap bitumen'],
  grc: ['grc board 9 mm', 'papan semen', 'alas atap bitumen', 'grc atap'],
  underlayer: ['underlayer atap', 'underlayer non woven', 'underlayment bitumen', 'lapisan bawah genteng aspal', 'waterproofing atap'],
  membrane: ['membrane torching', 'waterproofing dak', 'membran bakar', 'anti bocor dak beton'],
  'flashing-u': ['flashing u', 'list atap', 'penutup tepi atap', 'flashing genteng aspal'],
  'flashing-z': ['flashing z', 'wall flashing', 'talang dinding', 'flashing genteng aspal'],
  paku: ['paku bitumen', 'roofing nail', 'paku genteng aspal', 'paku shingle'],
  skrup: ['skrup multiplek', 'sekrup grc', 'skrup alas atap', 'skrup baja ringan'],
  'aluminium-foil': ['aluminium foil atap', 'peredam panas atap', 'insulasi atap', 'alumunium foil'],
};

/**
 * Aksesoris dengan pilihan yang harganya beda (Bang Gilang lewat Rama, 6 Des: "tiap model masalahnya beda harga"): tiap pilihan
 * membawa kode varian Ops sendiri → kit.json `varianKode` → SKU & harga per pilihan di meja unggah Ops. `spek`/`fungsi`/`nama`
 * menggantikan isi halaman aksesoris (yang hanya menyebut satu jenis) untuk listing & slide marketplace.
 */
export const VARIAN_AKSESORIS: Record<string, { judul: string; pilihan: [string, string][]; nama?: string; fungsi?: string; spek?: { label: string; nilai: string }[] }> = {
  multiplek: {
    judul: 'Tebal',
    pilihan: [['9 mm', 'AL-MULTIPLEK-9'], ['12 mm', 'AL-MULTIPLEK-12']],
    spek: [
      { label: 'Ukuran', nilai: '122 × 244 cm per lembar' },
      { label: 'Tebal', nilai: '9 mm atau 12 mm' },
      { label: 'Bahan', nilai: 'Kayu lapis meranti campur' },
    ],
  },
  underlayer: {
    judul: 'Jenis',
    pilihan: [['Self adhesive', 'LK-UNDERLAYER'], ['Non woven', 'LK-UNDERLAYER-NW']],
    nama: 'Underlayer',
    fungsi: 'Lapis kedap air di atas papan alas, di bawah genteng aspal, supaya air yang lolos dari sela genteng tidak sampai ke papan.',
    spek: [
      { label: 'Ukuran', nilai: '1 × 10 m per roll' },
      { label: 'Self adhesive', nilai: 'Fiberglass + bitumen, berperekat' },
      { label: 'Non woven', nilai: 'Permukaan kain non woven' },
    ],
  },
  membrane: { judul: 'Permukaan', pilihan: [['Polos', 'LK-MEMBRANE'], ['Berpasir (sanded)', 'LK-MEMBRANE-SANDED']] },
  'aluminium-foil': { judul: 'Jenis', pilihan: [['Single (satu sisi)', 'FOIL-SINGLE'], ['Double (dua sisi)', 'FOIL-DOUBLE']] },
};

function listingAksesoris(a: (typeof aksesoris)[number]): Listing {
  const va = VARIAN_AKSESORIS[a.slug];
  const spek = va?.spek ?? a.spek;
  const pilihan = va?.pilihan.map(([nama]) => nama) ?? [];
  // Paku & skrup dijual per pcs, bukan per pak (Bang Gilang & Bang Yusuf lewat Rama, 6 Des; Ops DECISIONS 286).
  const perPcs = a.slug === 'paku' || a.slug === 'skrup';
  const cek: string[] = [];
  if (perPcs) cek.push('Dijual per pcs: biaya per pesanan marketplace lebih besar dari harga satu pcs, jadi isi minimal pembelian di form marketplace supaya satu pesanan tidak rugi.');
  if (!a.harga && !va) cek.push('Harga belum ada di Atapura Ops — isi daftar harga dulu.');
  cek.push('Berat & dimensi paket belum tercatat — timbang dan ukur satu kemasan.');
  const [utama, cadangan] = JUDUL_AKSESORIS[a.slug](a.spek);
  const deskripsi = rapikan([
    `${va?.nama ?? a.nama}. ${va?.fungsi ?? a.fungsi}`,
    '',
    NOTE_CHAT,
    '',
    'SPESIFIKASI',
    ...spek.map((k) => `• ${k.label}: ${k.nilai}`),
    va ? `• Pilihan ${va.judul.toLowerCase()}: ${pilihan.join(', ')}. Pilih di varian, harga mengikuti pilihan.` : null,
    perPcs ? '• Dijual per pcs, bisa pesan sesuai jumlah yang dibutuhkan.' : null,
    '',
    'DIPAKAI UNTUK',
    'Bagian dari sistem atap genteng aspal (bitumen): papan alas, lapis kedap, paku, dan flashing yang dipasang bersama genteng. Genteng aspal dan aksesoris lain tersedia di toko kami.',
    '',
    penutupPasang(),
    '',
    NOTE_LAMAN,
  ]);
  return {
    id: `aksesoris-${a.slug}`,
    kelompok: 'aksesoris',
    nama: va?.nama ?? a.nama,
    satuan: a.harga?.satuan ?? spek.map((x) => x.nilai.match(/per (roll|batang|lembar|pak)\b/)?.[1]).find(Boolean) ?? 'pcs',
    judul: pasJudul(utama, cadangan),
    judulPendek: cadangan.slice(0, 70),
    deskripsi,
    varian: va ? { judul: va.judul, pilihan } : null,
    varianKode: va ? Object.fromEntries(va.pilihan) : undefined,
    atribut: [...spek.filter((k) => k.label !== 'Kebutuhan'), { label: 'Kondisi', nilai: 'Baru' }],
    kirim: { berat: null, dimensi: nilai(spek, 'Ukuran', 'Panjang') ?? null },
    keyword: KEYWORD_AKSESORIS[a.slug] ?? [],
    cek,
    ref: { jenis: 'aksesoris', slug: a.slug },
  };
}

// ── Jasa pasang (opsional): listing layanan per m² ───────────────────────────────────────────────────────────────
/** Alur jasa pasang: dipakai deskripsi listing DAN slide "Alur pemasangan" (aset marketplace). */
export const ALUR_JASA = [
  'Survey dan ukur atap di lokasi.',
  'Penawaran tertulis: pilihan merek genteng, papan alas, lapis kedap, dan biaya pasang.',
  'Pemasangan dan foto per tahap.',
  `Serah terima${garansiPasang ? ` dengan garansi pemasangan tertulis ${garansiPasang} tahun` : ''}.`,
];

function listingJasa(): Listing {
  const [a, b] = [harga.merek.Maxxi.terpasang[0], harga.merek.Tegola.terpasang[1]];
  return {
    id: 'jasa-pasang-atap-bitumen',
    kelompok: 'jasa',
    nama: 'Jasa pasang atap bitumen',
    satuan: 'm²',
    judul: 'Jasa Pasang Atap Genteng Aspal Bitumen per m² Survey Ukur dan Penawaran Tertulis',
    judulPendek: 'Jasa Pasang Atap Genteng Aspal Bitumen per m²',
    deskripsi: rapikan([
      'Jasa pemasangan atap genteng aspal (bitumen) oleh tim Atapura, untuk rumah baru maupun ganti atap lama.',
      '',
      NOTE_CHAT,
      '',
      'ALUR',
      ...ALUR_JASA.map((x, i) => `${i + 1}. ${x}`),
      '',
      'HARGA',
      `Harga di listing ini per m² jasa pasang. Biaya total tergantung luas, bentuk atap, dan merek yang dipilih; sebagai gambaran, atap terpasang lengkap mulai sekitar Rp${a / 1000} ribu sampai Rp${b / 1000} ribu per m².`,
      '',
      'Chat kami dulu sebelum checkout supaya jadwal survey bisa diatur.',
      '',
      NOTE_LAMAN,
    ]),
    varian: null,
    atribut: [{ label: 'Jenis layanan', nilai: 'Pemasangan atap genteng aspal' }, garansiPasang ? { label: 'Garansi pemasangan', nilai: `${garansiPasang} tahun, tertulis` } : null].filter((x): x is { label: string; nilai: string } => x !== null),
    kirim: { berat: null, dimensi: null },
    keyword: ['jasa pasang atap bitumen', 'jasa pasang genteng aspal', 'tukang atap bitumen', 'ganti atap'],
    ref: { jenis: 'jasa' },
    cek: ['Cek kebijakan kategori jasa di tiap marketplace sebelum upload; sebagian marketplace membatasi listing jasa pasang.'],
  };
}

export const listing: Listing[] = [
  // Merek tanpa seri (Javabitumen: spesifikasi menunggu dokumen) = satu listing atas nama mereknya.
  ...produk.filter((p) => p.lini === 'atap').flatMap((p) => (p.seri.length ? seriJual(p) : [{ nama: p.nama, ringkas: p.ringkas, spek: [] }]).map((s) => listingGenteng(p, s))),
  ...aksesoris.filter((a) => JUDUL_AKSESORIS[a.slug]).map(listingAksesoris),
  listingJasa(),
];
