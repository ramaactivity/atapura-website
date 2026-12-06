// Aset gambar marketplace per listing (Ops DECISIONS 125 tahap D, website DECISIONS 059 + 062): daftar slide 1:1 (1080 × 1080).
// Sistem slide 062 (acuan Dr.Shield/Dr.Sonne/guenteng, disetujui Rama 20 Nov): bingkai Pinus + kartu putih beratap, pesan
// "Chat admin sebelum checkout" di setiap slide. Urutan minimal: cover → deskripsi & spesifikasi → penerapan → syarat &
// ketentuan; tambahan bila ada datanya: etalase warna (genteng) dan hitung kebutuhan (genteng per m²). Maks 9 gambar.
// Infografis disusun dari data (angka & teks pasti benar), bukan digenerate AI. Ekspor: `npm run aset-marketplace`.
import { aksesoris } from './aksesoris';
import { type Listing, listing, pilihanWarna } from './listing';
import { fotoWarna, produk, warnaSeri } from './produk';

export type Slide = {
  no: number;
  kunci: 'cover' | 'spek' | 'warna' | 'penerapan' | 'hitung' | 'syarat' | 'alur';
  nama: string;
  /** Slide warna: indeks halaman di `halamanWarna(l)`. */
  bagian?: number;
};

/** Batas gambar per listing di marketplace (Shopee/Tokopedia/TikTok Shop: 9). */
const MAKS_SLIDE = 9;

/** Foto cover rakitan per listing (latar putih, sudah dipotong ke produk): assets/gambar/produk/cover-<id>-potong.jpg. */
const fotoCover = import.meta.glob<{ default: ImageMetadata }>('../../assets/gambar/produk/cover-*-potong.jpg', { eager: true });
export const coverListing = (l: Listing) => fotoCover[`../../assets/gambar/produk/cover-${l.id}-potong.jpg`]?.default;

/**
 * Foto penerapan per listing (indeks ke `produk.penerapan`). Data penerapan per MEREK, sedangkan listing per SERI: foto hanya
 * dipasang bila potongan & seri di fotonya sama (keterangan foto). Listing tanpa entri = tanpa slide penerapan (belum ada foto
 * yang cocok, mis. CT5/CT6, Tegola Master/Mosaik/Traditional) supaya pembeli tidak melihat potongan seri lain.
 */
const PENERAPAN: Record<string, number[]> = {
  'cti-ct3': [0, 1],
  'maxxi-maxxiroof': [0],
  'maxxi-promaxxi': [1],
  javabitumen: [0],
  'tegola-premium-rectangular': [0, 1],
  // Kedua ilustrasi Tegola berpotongan persegi → hanya listing motif Rectangular (Ops DECISIONS 288).
  'tegola-eco-roof-rectangular': [0, 1],
  'tegola-top-shingles-rectangular': [0, 1],
  'victory-standar': [0],
  'victory-two-tone': [1],
};
export const penerapanListing = (l: Listing) => {
  const p = produkListing(l);
  return p ? (PENERAPAN[l.id] ?? []).map((i) => p.penerapan[i]).filter(Boolean) : [];
};

export const produkListing = (l: Listing) => (l.ref.jenis === 'seri' ? produk.find((x) => x.slug === (l.ref as { produk: string }).produk) : undefined);
export const aksesorisListing = (l: Listing) => (l.ref.jenis === 'aksesoris' ? aksesoris.find((x) => x.slug === (l.ref as { slug: string }).slug) : undefined);

export type HalamanWarna = {
  /** "6 warna solid" / "12 pilihan warna". */
  judul: string;
  /** Penanda halaman bila satu kelompok dipecah, mis. "1/2". */
  halaman: string | null;
  kolom: number;
  /** 2 baris (6 ubin) atau 3 baris (9 ubin, bila gambar listing hampir penuh). */
  baris: number;
  daftar: { nama: string; kode?: string; hex?: string; foto?: ImageMetadata }[];
};

/**
 * Halaman etalase warna: per kelompok warna seri, maks 6 ubin (grid 3 × 2) per gambar supaya contoh warna besar
 * (memori Rama: motif & warna wajib besar). Bila total gambar listing jadi > 9, dipadatkan ke 9 ubin (grid 3 × 3).
 */
export function halamanWarna(l: Listing, sisaSlot = MAKS_SLIDE): HalamanWarna[] {
  const p = produkListing(l);
  if (!p || l.ref.jenis !== 'seri') return [];
  // Judul kelompok di produk.ts beragam ("CT3 · warna solid", "Seri gradasi", "Maxxiroof") → label pendek seragam.
  // Satu seri bisa punya beberapa motif (Tegola Eco Roof: Hexagonal, Traditional, Rectangular) → sebut motifnya supaya tiga
  // slide tidak berjudul sama "4 pilihan warna".
  const kelompok = warnaSeri(p, l.ref.seri);
  const seri = l.ref.seri ?? '';
  // Sisa nama yang pendek ("J", "Coppo") adalah nama seri resmi → tulis utuh ("Master J"); yang panjang = nama motif.
  const motif = (judul: string) => {
    if (kelompok.length < 2 || judul === seri) return '';
    const sisa = judul.replace(seri, '').trim();
    return sisa.length >= 6 ? sisa : judul;
  };
  const grup = kelompok.map((g) => ({
    label: /gradasi/i.test(g.judul) ? 'warna gradasi' : /solid/i.test(g.judul) ? 'warna solid' : motif(g.judul) ? `warna ${motif(g.judul)}` : 'pilihan warna',
    daftar: g.daftar.map((w) => ({ ...w, foto: fotoWarna(g.tekstur, w.nama) })),
  }));
  const pecah = (per: number) =>
    grup.flatMap((g) => {
      const n = Math.ceil(g.daftar.length / per);
      return Array.from({ length: n }, (_, i) => ({
        judul: `${g.daftar.length} ${g.label}`,
        halaman: n > 1 ? `${i + 1}/${n}` : null,
        kolom: 3,
        baris: per === 6 ? 2 : 3,
        daftar: g.daftar.slice(i * per, (i + 1) * per),
      }));
    });
  const enam = pecah(6);
  return enam.length <= sisaSlot ? enam : pecah(9);
}

export function slideListing(l: Listing): Slide[] {
  // Jasa pasang (Bang Gilang 6 Des: listing jasa belum punya gambar): cover foto tukang, alur pemasangan, syarat.
  if (l.ref.jenis === 'jasa')
    return [
      { kunci: 'cover', nama: 'cover', no: 1 },
      { kunci: 'alur', nama: 'alur-pemasangan', no: 2 },
      { kunci: 'syarat', nama: 'syarat-ketentuan', no: 3 },
    ];
  const a = aksesorisListing(l);
  const genteng = l.ref.jenis === 'seri';
  const adaPenerapan = genteng ? penerapanListing(l).length > 0 : Boolean(a?.foto);
  const adaHitung = genteng && l.atribut.some((x) => x.label === 'Isi per kemasan');
  const tetap = 3 + (adaPenerapan ? 1 : 0) + (adaHitung ? 1 : 0); // cover + spek + syarat (+ penerapan, hitung)
  const warna = halamanWarna(l, MAKS_SLIDE - tetap);

  const urut: Omit<Slide, 'no'>[] = [
    { kunci: 'cover', nama: 'cover' },
    { kunci: 'spek', nama: 'deskripsi-spesifikasi' },
    ...warna.map((_, i) => ({ kunci: 'warna' as const, nama: i === 0 ? 'pilihan-warna' : `pilihan-warna-${i + 1}`, bagian: i })),
    ...(adaPenerapan ? [{ kunci: 'penerapan' as const, nama: 'penerapan' }] : []),
    ...(adaHitung ? [{ kunci: 'hitung' as const, nama: 'hitung-kebutuhan' }] : []),
    { kunci: 'syarat', nama: 'syarat-ketentuan' },
  ];
  return urut.slice(0, MAKS_SLIDE).map((s, i) => ({ ...s, no: i + 1 }));
}

export const semuaSlide = listing.flatMap((l) => slideListing(l).map((s) => ({ l, s })));
export const berkasSlide = (l: Listing, s: Slide) => `/unduh/marketplace/${l.id}/${s.no}-${s.nama}.jpg`;

/**
 * Gambar variasi warna (Ops DECISIONS 279): Shopee meminta satu gambar per pilihan variasi dan menampilkannya besar saat
 * pembeli memilih warna. Satu slide 1080² per warna (ubin besar + nama + kode), urutan & teks pilihan sama dengan varian
 * listing (`Nama (KODE)`), nomor di depan nama berkas supaya warna bernama sama di motif lain tidak bertabrakan.
 */
export type WarnaVarian = { no: number; pilihan: string; nama: string; kode?: string; hex?: string; foto?: ImageMetadata; berkas: string; /** Foto barang (aksesoris), bukan contoh warna. */ produk?: boolean };
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
/**
 * Foto per pilihan variasi aksesoris (Bang Gilang 6 Des: gambar variasi membrane & foil belum ada). Kunci "slug/pilihan" →
 * berkas di assets/gambar/produk. Foto varian baru: membrane berpasir & foil single/double digenerate di Magnific dari foto
 * aksesoris yang sudah ada; underlayer non woven = foto dari Bang Yusuf (orang di latar dihapus).
 */
const FOTO_VARIAN: Record<string, string> = {
  'multiplek/9 mm': 'aksesoris-multiplek-1x1',
  'multiplek/12 mm': 'aksesoris-multiplek-1x1',
  'underlayer/Self adhesive': 'aksesoris-underlayer-1x1',
  'underlayer/Non woven': 'varian-underlayer-non-woven',
  'membrane/Polos': 'aksesoris-membrane-1x1',
  'membrane/Berpasir (sanded)': 'varian-membrane-sanded',
  'aluminium-foil/Single (satu sisi)': 'varian-foil-single',
  'aluminium-foil/Double (dua sisi)': 'varian-foil-double',
};
const fotoProduk = import.meta.glob<{ default: ImageMetadata }>('../../assets/gambar/produk/{aksesoris,varian}-*.jpg', { eager: true });

export function warnaVarian(l: Listing): WarnaVarian[] {
  if (l.ref.jenis === 'aksesoris' && l.varian) {
    const slugAks = l.ref.slug;
    return l.varian.pilihan.map((pilihan, i) => ({
      no: i + 1,
      pilihan,
      nama: pilihan,
      foto: fotoProduk[`../../assets/gambar/produk/${FOTO_VARIAN[`${slugAks}/${pilihan}`]}.jpg`]?.default,
      produk: true,
      berkas: `/unduh/marketplace/${l.id}/warna/${String(i + 1).padStart(2, '0')}-${slug(pilihan)}.jpg`,
    }));
  }
  const p = produkListing(l);
  if (!p || l.ref.jenis !== 'seri') return [];
  return pilihanWarna(p, p.seri.length ? l.ref.seri : null).map((x, i) => ({
    no: i + 1,
    pilihan: x.pilihan,
    nama: x.nama,
    kode: x.w.kode,
    hex: x.w.hex,
    foto: fotoWarna(x.tekstur, x.w.nama),
    berkas: `/unduh/marketplace/${l.id}/warna/${String(i + 1).padStart(2, '0')}-${slug(x.nama)}.jpg`,
  }));
}
export const semuaVarian = listing.flatMap((l) => warnaVarian(l).map((w) => ({ l, w })));
