import { useEffect, useRef, useState } from 'preact/hooks';
import { bagianRentang, estimasiPlafon, estimasiPublik, harga, hitungEstimasi, kisaranRupiah, rentangRangka, seriGenteng, type Alas, type Flashing, type LapisKedap, type Merek, type MerekPlafon, type MerekRangka } from '../data/harga';
import { bisnis, dalamJabodetabek, TAMPIL_PLAFON, waLink } from '../data/bisnis';
import './hitung-akal.css';

const MIN = 10;
const MAX = 400;
const LANGKAH = 5;
// Termurah dulu, sama dengan kartu hitung cepat dan daftar harga di /hitung.
const MEREK = (Object.keys(harga.merek) as Merek[]).sort((a, b) => harga.merek[a].terpasang[0] - harga.merek[b].terpasang[0]);
const MEREK_PLAFON = Object.keys(harga.plafon.merek) as MerekPlafon[];
type Lini = 'Atap' | 'Plafon';
// Plafon disembunyikan selama TAMPIL_PLAFON false (DECISIONS 052); langkah "Yang dihitung" ikut hilang.
const LINI: readonly Lini[] = TAMPIL_PLAFON ? ['Atap', 'Plafon'] : ['Atap'];
const ALAS = Object.keys(harga.alas) as Alas[];
const LAPIS = Object.keys(harga.lapisKedap) as LapisKedap[];
const FLASHING = Object.keys(harga.flashing) as Flashing[];
const angka = (n: number) => n.toLocaleString('id-ID');
// Rentang ringkas; satu angka saja kalau batas bawah dan atas sama (mis. harga material yang sudah pasti).
const kisaran = (r: readonly [number, number], d = 1) => kisaranRupiah(r, d);
const termin = bisnis.pembayaran.jasa.map((t) => t.persen).join('/');
// Sinkron dengan PEKERJAAN di Ops (perbaikan bocor tidak ada sejak 19 Nov 2026); nilai Ops ikut terkirim bersama lead.
const PEKERJAAN = ['Pasang baru', 'Ganti atap lama'] as const;
const PEKERJAAN_OPS: Record<(typeof PEKERJAAN)[number], string> = { 'Pasang baru': 'pasang_baru', 'Ganti atap lama': 'ganti_atap_lama' };
const RANGKA = ['Sudah ada', ...(Object.keys(harga.rangka.merek) as MerekRangka[])] as const;
type Rangka = (typeof RANGKA)[number];
type Pekerjaan = (typeof PEKERJAAN)[number];

const jepit = (n: number) => Math.min(MAX, Math.max(MIN, Math.round(n)));

/** Angka bergulir ke nilai baru; langsung lompat kalau pengguna minta gerak dikurangi. */
function useGulir(target: number) {
  const [nilai, setNilai] = useState(target);
  const dari = useRef(target);
  useEffect(() => {
    const awal = dari.current;
    if (awal === target || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      dari.current = target;
      setNilai(target);
      return;
    }
    const t0 = performance.now();
    let id = 0;
    const jalan = (t: number) => {
      const p = Math.min(1, (t - t0) / 520);
      const v = awal + (target - awal) * (1 - Math.pow(1 - p, 4));
      dari.current = v;
      setNilai(v);
      if (p < 1) id = requestAnimationFrame(jalan);
    };
    id = requestAnimationFrame(jalan);
    return () => cancelAnimationFrame(id);
  }, [target]);
  return nilai;
}

/** Kelompok tombol pilihan tunggal (pengganti radio bawaan browser), panah kiri/kanan berpindah pilihan. */
// ket: keterangan kecil di bawah tiap opsi (merek → kelas harga), supaya 5 merek tidak tampak setara (Hick's Law, DECISIONS 125).
function Pilihan<T extends string>({ label, opsi, nilai, ubah, ket }: { label: string; opsi: readonly T[]; nilai: T; ubah: (v: T) => void; ket?: (v: T) => string }) {
  return (
    <div class="segmen" role="radiogroup" aria-label={label}>
      {opsi.map((o) => (
        <button
          type="button"
          role="radio"
          aria-checked={nilai === o}
          tabIndex={nilai === o ? 0 : -1}
          class={ket ? 'segmen-btn segmen-btn-ket' : 'segmen-btn'}
          onClick={() => ubah(o)}
          onKeyDown={(e) => {
            const i = opsi.indexOf(o);
            const arah = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
            if (!arah) return;
            e.preventDefault();
            const n = opsi[(i + arah + opsi.length) % opsi.length];
            ubah(n);
            ((e.currentTarget as HTMLElement).parentElement!.children[opsi.indexOf(n)] as HTMLElement).focus();
          }}
        >
          {o}
          {ket && <span class="segmen-ket">{ket(o)}</span>}
        </button>
      ))}
    </div>
  );
}

// internal: semua pilihan spek, jumlah material & rincian per item (hanya halaman /internal).
// Publik: cukup luas + merek; harga dari patokan terpasang per m², spek pendukung jadi daftar
// "sudah / belum termasuk" (DECISIONS 030). Tanpa qty: dijadikan patokan beli ke orang lain.
export default function HitungAkal({ awal = 100, sumber = 'beranda', internal = false }: { awal?: number; sumber?: string; internal?: boolean }) {
  const [lini, setLini] = useState<Lini>('Atap');
  const [merekPlafon, setMerekPlafon] = useState<MerekPlafon>(MEREK_PLAFON[0]);
  const [luas, setLuas] = useState(awal);
  const [teksLuas, setTeksLuas] = useState(String(awal));
  const [merek, setMerek] = useState<Merek>('CTI');
  const [seri, setSeri] = useState('');
  const [alas, setAlas] = useState<Alas>('Multiplek 12 mm');
  const [lapis, setLapis] = useState<LapisKedap>('Underlayer');
  const [flashing, setFlashing] = useState<Flashing>('Flashing U');
  const [pekerjaan, setPekerjaan] = useState<Pekerjaan>('Pasang baru');
  const [rangka, setRangka] = useState<Rangka>('Sudah ada');
  const [kota, setKota] = useState('');
  const [membuka, setMembuka] = useState(false);
  const [terkirim, setTerkirim] = useState(false);
  // Kontak opsional (publik): diisi → lead otomatis masuk Ops lewat /api/kirim-lead (DECISIONS 068).
  const [nama, setNama] = useState('');
  const [wa, setWa] = useState('');
  const [jebakan, setJebakan] = useState('');
  const [idKirim] = useState(() => crypto.randomUUID());
  const track = useRef<HTMLDivElement>(null);

  // Plafon belum punya resep material: internal & publik sama-sama memakai harga terpasang × luas.
  const plafon = lini === 'Plafon';
  const rinciAtap = internal && !plafon;
  // Seri hanya di internal (isi bundel & harga per seri dari Ops); ganti merek → seri pertama merek itu.
  const daftarSeri = internal ? Object.keys(seriGenteng[merek] ?? {}) : [];
  const seriAktif = daftarSeri.includes(seri) ? seri : daftarSeri[0];
  const atap = hitungEstimasi(luas, { merek, seri: seriAktif, alas, lapis, flashing, rangka: rangka === 'Sudah ada' ? undefined : rangka });
  const est = plafon ? { ...atap, ...estimasiPlafon(luas, merekPlafon) } : internal ? atap : { ...atap, ...estimasiPublik(luas, merek) };
  const namaLuas = plafon ? 'Luas plafon' : 'Luas atap';
  const minTampil = useGulir(est.perM2[0]);
  const maxTampil = useGulir(est.perM2[1]);
  const jabo = dalamJabodetabek(kota);

  const atur = (n: number) => {
    const v = jepit(n);
    setLuas(v);
    // Di atas MAX: angka ketikan tetap tampil (estimasi tetap dibatasi MAX, catatan "dihitung bersama admin" muncul).
    setTeksLuas(String(n > MAX ? Math.round(n) : v));
  };
  const luasKetik = Number(teksLuas);
  const lebih = luasKetik > MAX;

  // Tautan dari kartu hitung cepat, halaman produk, dan artikel: /hitung?luas=120&merek=X.
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    const l = Number((q.get('luas') ?? '').replace(',', '.'));
    if (l >= MIN) atur(l);
    // Huruf besar/kecil diabaikan: ?merek=maxxi = Maxxi.
    const m = q.get('merek')?.toLowerCase();
    const mk = MEREK.find((x) => x.toLowerCase() === m);
    if (mk) setMerek(mk);
    const mp = MEREK_PLAFON.find((x) => x.toLowerCase() === m);
    if (TAMPIL_PLAFON && mp) { setLini('Plafon'); setMerekPlafon(mp); }
  }, []);

  // Bantuan "luas lantai → luas atap" di /hitung mengirim angkanya ke sini.
  useEffect(() => {
    const dengar = (e: Event) => atur(Number((e as CustomEvent<number>).detail) || awal);
    const dengarMerek = (e: Event) => { const m = (e as CustomEvent<string>).detail as Merek; if (MEREK.includes(m)) setMerek(m); };
    addEventListener('atapura:luas', dengar);
    addEventListener('atapura:merek', dengarMerek);
    return () => { removeEventListener('atapura:luas', dengar); removeEventListener('atapura:merek', dengarMerek); };
  }, []);

  const dariPointer = (clientX: number) => {
    const r = track.current!.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (clientX - r.left) / r.width));
    atur(Math.round((MIN + p * (MAX - MIN)) / LANGKAH) * LANGKAH);
  };
  const onSliderKey = (e: KeyboardEvent) => {
    const peta: Record<string, number> = { ArrowRight: LANGKAH, ArrowUp: LANGKAH, ArrowLeft: -LANGKAH, ArrowDown: -LANGKAH, PageUp: 50, PageDown: -50 };
    if (e.key in peta) atur(luas + peta[e.key]);
    else if (e.key === 'Home') atur(MIN);
    else if (e.key === 'End') atur(MAX);
    else return;
    e.preventDefault();
  };

  const persen = ((luas - MIN) / (MAX - MIN)) * 100;
  // Publik: juta dibulatkan tanpa koma supaya enak dibaca; internal tetap 1 desimal.
  const d = internal ? 1 : 0;
  const rentang = kisaranRupiah(est.total, d, true);
  const perM2 = `${kisaranRupiah(est.perM2, 0, true)} per m²`;
  const pesan = [
    `Halo Atapura, saya mau tanya pemasangan ${plafon ? 'plafon' : 'atap bitumen'}.`,
    lebih ? `${namaLuas}: ${luasKetik} m² (estimasi di bawah memakai batas ${MAX} m²)` : `${namaLuas}: ${luas} m²`,
    ...(plafon
      ? [`Merek: ${merekPlafon}`, `Lokasi: ${internal ? kota.trim() || '(belum diisi)' : ''}`]
      : rinciAtap
      ? [
          `Pekerjaan: ${pekerjaan}`,
          `Spek: ${merek}${seriAktif ? ` ${seriAktif}` : ''}, ${alas}, ${harga.lapisKedap[lapis].nama}, ${flashing}, rangka ${rangka === 'Sudah ada' ? 'sudah ada' : `baja ringan ${rangka} baru`}`,
          `Kebutuhan: ${est.kebutuhan.map((k) => `${k.nama} ${angka(k.jumlah)} ${k.satuan}`).join('; ')}`,
          `Lokasi: ${kota.trim() || '(belum diisi)'}`,
        ]
      : [`Merek: ${merek}`, 'Lokasi: ']),
    jabo === false
      ? 'Lokasi di luar Jabodetabek: mohon dihitung termasuk akomodasi tukang dan pengiriman material.'
      : `Estimasi terpasang: ${perM2} (total ${rentang})${harga.contoh ? ', harga acuan' : ''}, final setelah survey`,
    `(dari ${sumber})`,
  ].join('\n');

  // Dikirim saat tombol WhatsApp diketuk; sendBeacon tetap jalan walau tab berganti ke WhatsApp. Gagal = diam (WA tetap terbuka).
  const kirimLead = () => {
    if (internal || nama.trim().length < 2 || wa.replace(/\D/g, '').length < 9) return;
    const utm = Object.fromEntries([...new URLSearchParams(location.search)].filter(([k]) => k.startsWith('utm_')).map(([k, v]) => [k.slice(4), v.slice(0, 200)]));
    const isi = {
      request_id: idKirim, nama: nama.trim(), wa: wa.trim(), luas, merek: plafon ? merekPlafon : merek,
      pekerjaan: plafon ? 'pasang_plafon' : PEKERJAAN_OPS[pekerjaan],
      estimasi: jabo === false ? { luarJabodetabek: true } : { total: est.total, perM2: est.perM2 },
      halaman: `${location.pathname} (${sumber})`, utm, situs: jebakan,
    };
    navigator.sendBeacon?.('/api/kirim-lead', new Blob([JSON.stringify(isi)], { type: 'application/json' }));
  };

  // Nomor langkah dihitung saat render karena jumlah langkah bergantung pada lini & mode internal.
  let langkah = 0;
  const no = () => String(++langkah).padStart(2, '0');

  return (
    <div class="ha">
      <ol class="ha-langkah">
        {LINI.length > 1 && (
        <li>
          <span class="ha-no angka">{no()}</span>
          <div class="ha-isi">
            <p class="ha-label">Yang dihitung</p>
            <Pilihan label="Yang dihitung" opsi={LINI} nilai={lini} ubah={setLini} />
          </div>
        </li>
        )}
        <li>
          <span class="ha-no angka">{no()}</span>
          <div class="ha-isi">
            <div class="ha-baris">
              <label for="luas-teks" class="ha-label">{namaLuas}</label>
              <div class="stepper">
                <button type="button" class="stepper-btn" aria-label="Kurangi 5 m²" onClick={() => atur(luas - LANGKAH)} disabled={luas <= MIN}>
                  <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10" /></svg>
                </button>
                {/* Seluruh kapsul angka bisa diketuk untuk mengetik (Fitts). */}
                <span class="stepper-isi" onClick={(e) => (e.currentTarget.querySelector('input') as HTMLInputElement).focus()}>
                  <input
                    id="luas-teks"
                    class="stepper-input angka"
                    inputMode="numeric"
                    autoComplete="off"
                    value={teksLuas}
                    style={{ '--digit': Math.max(3, teksLuas.length) }}
                    onInput={(e) => {
                      const t = (e.currentTarget as HTMLInputElement).value.replace(/\D/g, '').slice(0, 4);
                      setTeksLuas(t);
                      if (Number(t) >= MIN) setLuas(jepit(Number(t)));
                    }}
                    onBlur={() => atur(Number(teksLuas) || MIN)}
                  />
                  <span class="stepper-satuan">m²</span>
                </span>
                <button type="button" class="stepper-btn" aria-label="Tambah 5 m²" onClick={() => atur(luas + LANGKAH)} disabled={luas >= MAX}>
                  <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M8 3v10" /></svg>
                </button>
              </div>
            </div>
            <div
              ref={track}
              class="slider"
              role="slider"
              tabIndex={0}
              aria-label={`${namaLuas} dalam meter persegi`}
              aria-valuemin={MIN}
              aria-valuemax={MAX}
              aria-valuenow={luas}
              aria-valuetext={`${luas} meter persegi`}
              onPointerDown={(e) => { (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); dariPointer(e.clientX); }}
              onPointerMove={(e) => { if ((e.currentTarget as HTMLElement).hasPointerCapture(e.pointerId)) dariPointer(e.clientX); }}
              onKeyDown={onSliderKey}
              style={{ '--p': `${persen}%` }}
            >
              <span class="slider-isi" />
              <span class="slider-jempol" />
            </div>
            {lebih && (
              <p class="ha-lebih" role="status">
                {namaLuas} di atas {MAX} m² dihitung bersama admin. Angka di bawah memakai batas {MAX} m².{' '}
                <a href={waLink(`Halo Atapura, saya mau hitung ${plafon ? 'plafon' : 'atap'} seluas ${luasKetik} m².\n(dari ${sumber})`)} target="_blank" rel="noopener" data-wa="hitung-lebih">Chat admin</a>
                {!internal && <> atau lihat <a href="/perusahaan">Untuk perusahaan</a></>}
              </p>
            )}
            <p class="ha-bantu">{plafon ? 'Belum tahu luasnya? Luas plafon kira-kira sama dengan luas lantai ruangan: panjang × lebar.' : <>Belum tahu luasnya? Untuk atap miring, kira-kira luas lantai teratas × 1,3.{!internal && <> <a href="#luas-lantai">Hitung dari luas lantai</a></>}</>}</p>
          </div>
        </li>
        <li>
          <span class="ha-no angka">{no()}</span>
          <div class="ha-isi">
            <p class="ha-label">Merek</p>
            {plafon
              ? <Pilihan label="Merek plafon" opsi={MEREK_PLAFON} nilai={merekPlafon} ubah={setMerekPlafon} />
              : <Pilihan label="Merek" opsi={MEREK} nilai={merek} ubah={setMerek} ket={(m) => harga.merek[m].kelas} />}
            {rinciAtap && seriAktif && (
              <div class="ha-spek-baris ha-seri">
                <span class="ha-spek-nama">Seri</span>
                <Pilihan label={`Seri ${merek}`} opsi={daftarSeri} nilai={seriAktif} ubah={setSeri} />
              </div>
            )}
          </div>
        </li>
        {rinciAtap && <>
        <li>
          <span class="ha-no angka">{no()}</span>
          <div class="ha-isi">
            <p class="ha-label">Spek pendukung</p>
            <div class="ha-spek">
              <div class="ha-spek-baris"><span class="ha-spek-nama">Alas</span><Pilihan label="Alas atap" opsi={ALAS} nilai={alas} ubah={setAlas} /></div>
              <div class="ha-spek-baris"><span class="ha-spek-nama">Lapis kedap air</span><Pilihan label="Lapis kedap air" opsi={LAPIS} nilai={lapis} ubah={setLapis} /></div>
              <div class="ha-spek-baris"><span class="ha-spek-nama">Flashing</span><Pilihan label="Flashing" opsi={FLASHING} nilai={flashing} ubah={setFlashing} /></div>
              <div class="ha-spek-baris"><span class="ha-spek-nama">Rangka</span><Pilihan label="Rangka atap" opsi={RANGKA} nilai={rangka} ubah={setRangka} /></div>
              {rangka !== 'Sudah ada' && <p class="ha-bantu">Baja ringan {rangka}: {harga.rangka.merek[rangka].spek}, Rp{angka(harga.rangka.merek[rangka].harga / 1000)} rb per m² terpasang ({harga.rangka.termasuk.toLowerCase()}).</p>}
            </div>
          </div>
        </li>
        <li>
          <span class="ha-no angka">{no()}</span>
          <div class="ha-isi">
            <p class="ha-label">Pekerjaan</p>
            <Pilihan label="Jenis pekerjaan" opsi={PEKERJAAN} nilai={pekerjaan} ubah={setPekerjaan} />
          </div>
        </li>
        </>}
        {internal && <li>
          <span class="ha-no angka">{no()}</span>
          <div class="ha-isi">
            <label for="ha-kota" class="ha-label">Kota</label>
            <input id="ha-kota" class="ha-teks" placeholder="Contoh: Tangerang Selatan" autoComplete="address-level2" value={kota} onInput={(e) => setKota((e.currentTarget as HTMLInputElement).value)} />
            {jabo === true && <p class="ha-bantu">Survey gratis untuk lokasi di Jabodetabek.</p>}
            {jabo === false && <p class="ha-bantu ha-luar">Di luar Jabodetabek: {bisnis.survey.luar.charAt(0).toLowerCase() + bisnis.survey.luar.slice(1)}.</p>}
          </div>
        </li>}
        {!internal && <li>
          <span class="ha-no angka">{no()}</span>
          <div class="ha-isi">
            <p class="ha-label">Nama &amp; nomor WhatsApp <span class="ha-opsional">opsional</span></p>
            <div class="ha-kontak">
              <input class="ha-teks" aria-label="Nama" placeholder="Nama Anda" autoComplete="name" maxLength={120} value={nama} onInput={(e) => setNama((e.currentTarget as HTMLInputElement).value)} />
              <input class="ha-teks" aria-label="Nomor WhatsApp" type="tel" inputMode="tel" placeholder="Contoh: 0812 3456 7890" autoComplete="tel" maxLength={25} value={wa} onInput={(e) => setWa((e.currentTarget as HTMLInputElement).value)} />
              <input class="ha-jebakan" tabIndex={-1} aria-hidden="true" autoComplete="off" name="situs" value={jebakan} onInput={(e) => setJebakan((e.currentTarget as HTMLInputElement).value)} />
            </div>
            <p class="ha-bantu">Boleh dikosongkan. Kalau diisi, admin bisa menghubungi Anda lebih dulu.</p>
          </div>
        </li>}
      </ol>

      <div class="ha-slip" id="hasil" data-nosnippet>
        <div class="ha-slip-kepala">
          <p class="ha-label-kecil">{rinciAtap ? 'Kebutuhan material' : jabo === false ? 'Harga' : 'Estimasi harga terpasang'} untuk {luas} m²</p>
          {harga.contoh && <span class="contoh">Harga acuan</span>}
        </div>
        {rinciAtap && <ul class="ha-butuh">
          {est.kebutuhan.map((k) => (
            <li><span>{k.nama}</span><b class="angka">{angka(k.jumlah)} <small>{k.satuan}</small></b></li>
          ))}
        </ul>}

        {jabo === false ? (
          <div class="ha-luar-kotak" aria-live="polite">
            {rinciAtap && <p class="ha-label-kecil ha-label-harga">Harga untuk lokasi Anda</p>}
            <p class="ha-luar-judul">Dihitung langsung bersama admin</p>
            <p class="ha-luar-isi">Di luar Jabodetabek ada akomodasi tukang dan pengiriman material, misalnya tiket pesawat atau ekspedisi antarpulau. Tiket dan ekspedisi bisa kami carikan atau Anda atur sendiri. Kami tidak mengambil untung dari akomodasi.</p>
          </div>
        ) : (<>
        {rinciAtap && <p class="ha-label-kecil ha-label-harga">Estimasi harga terpasang</p>}
        <p class="hasil-angka" aria-live="polite" aria-atomic="true">
          <span class="sr-only">{perM2}</span>
          {(() => {
            const b = bagianRentang(minTampil, maxTampil);
            return (
              <span aria-hidden="true">
                <span class="hasil-rp">Rp</span>{b.min}<span class="hasil-sd">–</span>{b.max}<span class="hasil-satuan">{b.satuan === 'jt' ? 'juta' : 'ribu'} / m²</span>
              </span>
            );
          })()}
        </p>
        <p class="hasil-durasi angka">Total {rentang}{est.hari && ` · ${est.hari[0]}–${est.hari[1]} hari kerja`}</p>
        {rinciAtap ? (
          <dl class="ha-bayar">
            <div><dt>Material</dt><dd><b class="angka">{kisaran(est.material, d)}</b> dibayar sebelum dikirim</dd></div>
            <div><dt>Jasa pasang</dt><dd><b class="angka">{kisaran(est.jasa, d)}</b> termin {termin}</dd></div>
          </dl>
        ) : (
          <div class="ha-cakup">
            <div>
              <p class="ha-label-kecil">Sudah termasuk</p>
              <ul class="ha-cakup-ya">{(plafon ? [`Plafon ${merekPlafon}`, ...harga.plafon.termasuk] : harga.termasuk).map((t) => <li>{t}</li>)}</ul>
            </div>
            <div>
              <p class="ha-label-kecil">Belum termasuk</p>
              <ul class="ha-cakup-tidak">
                {plafon ? harga.plafon.tidakTermasuk.map((t) => <li>{t}</li>) : <>
                <li>Rangka baja ringan baru, bila perlu: {kisaranRupiah(rentangRangka, 0, true)} per m² terpasang, tergantung merek</li>
                {harga.tidakTermasuk.map((t) => <li>{t}</li>)}</>}
              </ul>
            </div>
            {!plafon && <p class="ha-cakup-bayar">Material dibayar sebelum dikirim, jasa pasang bertahap {termin}.</p>}
          </div>
        )}
        </>)}
        {rinciAtap && jabo !== false && <details class="ha-rinci">
          <summary>Rincian biaya per item</summary>
          <dl class="rincian">
            {est.baris.map((b) => (
              <div class="rincian-baris">
                <dt>{b.label}</dt>
                <dd>{kisaran(b.rentang)}</dd>
              </div>
            ))}
          </dl>
        </details>}
        <a
          class="pill pill-tunas hitung-cta"
          href={waLink(pesan)}
          target="_blank"
          rel="noopener"
          data-wa="hitung"
          onClick={() => { kirimLead(); setMembuka(true); setTerkirim(true); setTimeout(() => setMembuka(false), 2500); }}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" class="ikon-wa"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3a.4.4 0 0 0 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.5-.3Z" /></svg>
          {membuka ? 'Membuka WhatsApp…' : jabo === false ? 'Chat admin untuk lokasi Anda' : 'Kirim estimasi ke WhatsApp'}
        </a>
        {terkirim
          ? <p class="hitung-kaki hitung-terkirim" role="status">WhatsApp sudah terbuka berisi rincian estimasi. Tinggal tekan Kirim di WhatsApp.{!internal && <> <a href="#judul-lanjut">Lihat langkah berikutnya</a></>}</p>
          : <p class="hitung-kaki">Survey gratis di Jabodetabek sebelum harga final.</p>}
      </div>
    </div>
  );
}
