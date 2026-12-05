// Kabari Bing/Yandex/Seznam (IndexNow) bahwa halaman situs berubah. Indeks Bing juga dipakai ChatGPT search & Copilot (DECISIONS 102).
// Bing meminta HANYA URL yang berubah: kiriman ulang URL yang sama berkali-kali (1,4 ribu kiriman untuk 81 URL per 5 Des 2026)
// bisa membuat kiriman kita diabaikan. Jadi:
//   npm run indexnow                      → URL sitemap ber-lastmod ≤ 3 hari terakhir
//   npm run indexnow -- /panduan/x /hitung → hanya URL ini (path atau URL penuh)
//   npm run indexnow -- --semua           → semua URL sitemap (hanya untuk perubahan seluruh situs)
// Kunci = nama file public/<kunci>.txt (isinya sama), boleh publik.
const KUNCI = '5af0096afb141e9949240cfc75c691fb';
const situs = 'https://atapura.com';
const arg = process.argv.slice(2);
let urlList;
if (arg.length && !arg.includes('--semua')) {
  urlList = arg.map((u) => (u.startsWith('http') ? u : situs + u));
} else {
  const peta = await (await fetch(`${situs}/sitemap-0.xml`)).text();
  const semua = [...peta.matchAll(/<url><loc>([^<]+)<\/loc>(?:<lastmod>([^<]+)<\/lastmod>)?/g)];
  if (!semua.length) throw new Error('sitemap kosong');
  const batas = Date.now() - 3 * 86400e3;
  urlList = arg.includes('--semua') ? semua.map((m) => m[1]) : semua.filter((m) => m[2] && Date.parse(m[2]) >= batas).map((m) => m[1]);
}
if (!urlList.length) {
  console.log('indexnow: tidak ada URL berubah dalam 3 hari; tidak mengirim apa pun. Sebut URL-nya sebagai argumen bila perlu.');
  process.exit(0);
}
const r = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'content-type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: 'atapura.com', key: KUNCI, keyLocation: `${situs}/${KUNCI}.txt`, urlList }),
});
console.log(`indexnow: ${urlList.length} URL → HTTP ${r.status}\n${urlList.join('\n')}`);
if (r.status >= 400) process.exit(1);
