// Kirim URL ke Bing Webmaster (sama dengan tombol "Request indexing", jatah harian ±100) lewat API resmi,
// sekaligus laporkan status tiap URL. Kunci: Bing Webmaster → ikon gerigi → API access → Generate,
// simpan di .env.local sebagai BING_WEBMASTER_KEY (jangan di-commit).
//   npm run bing                       → cek semua URL sitemap, kirim yang belum dirayapi Bing (sebatas jatah)
//   npm run bing -- --cek              → hanya laporan status, tidak mengirim
//   npm run bing -- /panduan/x /hitung → kirim URL ini saja
import { readFileSync } from 'node:fs';
const situs = 'https://atapura.com';
const kunci = readFileSync(new URL('../.env.local', import.meta.url), 'utf8').match(/^BING_WEBMASTER_KEY=(.+)$/m)?.[1].trim().replace(/^['"]|['"]$/g, '');
if (!kunci) throw new Error('BING_WEBMASTER_KEY belum ada di .env.local');
const api = (m, q = '') => `https://ssl.bing.com/webmaster/api.svc/json/${m}?apikey=${kunci}&siteUrl=${encodeURIComponent(situs)}${q}`;
const ambil = async (url, body) => {
  const r = await fetch(url, body ? { method: 'POST', headers: { 'content-type': 'application/json; charset=utf-8' }, body: JSON.stringify(body) } : {});
  const t = await r.text();
  if (!r.ok) throw new Error(`${r.status} ${t.slice(0, 300)}`);
  return t ? JSON.parse(t).d : null;
};
// Bing memakai tanggal 3939-01-01 untuk "belum pernah"; anggap tanggal di masa depan = belum.
const tgl = (s) => { const ms = Number(/-?\d+/.exec(s ?? '')?.[0]); return ms > 946684800000 && ms < Date.now() + 864e5 ? new Date(ms).toISOString().slice(0, 10) : null; };
const jeda = (ms) => new Promise((r) => setTimeout(r, ms));
// GetUrlInfo dibatasi (ThrottleHost) bila terlalu cepat: jeda tiap panggilan + coba ulang dengan jeda makin lama.
const infoUrl = async (url) => {
  for (let n = 0; n < 5; n++) {
    await jeda(1200 * (n + 1));
    try { return await ambil(api('GetUrlInfo', `&url=${encodeURIComponent(url)}`)); }
    catch (e) { if (!String(e.message).includes('Throttle') || n === 4) return { galat: e.message }; }
  }
};

const arg = process.argv.slice(2).filter((a) => a !== '--cek');
const hanyaCek = process.argv.includes('--cek');
const jatah = await ambil(api('GetUrlSubmissionQuota'));
console.log(`jatah hari ini ${jatah.DailyQuota}, bulan ini ${jatah.MonthlyQuota}`);

let kirim;
if (arg.length) kirim = arg.map((u) => (u.startsWith('http') ? u : situs + u));
else {
  const peta = await (await fetch(`${situs}/sitemap-0.xml`)).text();
  const semua = [...peta.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  kirim = [];
  let galat = 0;
  for (const url of semua) {
    const i = await infoUrl(url);
    const dirayapi = tgl(i?.LastCrawledDate);
    console.log(`${dirayapi ? `dirayapi ${dirayapi}` : i?.galat ? `galat ${i.galat.slice(0, 60)}` : 'belum dirayapi'}  ${url}`);
    if (i?.galat) galat++;
    if (!dirayapi) kirim.push(url); // status tak terbaca ikut dikirim (lebih baik dobel daripada terlewat)
  }
  console.log(`\n${semua.length} URL, ${semua.length - kirim.length} sudah dirayapi Bing, ${kirim.length - galat} belum${galat ? `, ${galat} status tak terbaca (dibatasi Bing)` : ''}`);
}
if (hanyaCek || !kirim.length) process.exit(0);
const batas = Math.min(kirim.length, jatah.DailyQuota);
if (!batas) { console.log('jatah hari ini habis; jalankan lagi besok'); process.exit(0); }
await ambil(api('SubmitUrlBatch'), { siteUrl: situs, urlList: kirim.slice(0, batas) });
console.log(`terkirim ${batas} URL${kirim.length > batas ? `; ${kirim.length - batas} sisanya besok` : ''}`);
