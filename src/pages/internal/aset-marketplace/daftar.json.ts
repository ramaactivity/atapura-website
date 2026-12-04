// Manifest ekspor aset marketplace (website DECISIONS 059): halaman slide → berkas JPG. Dibaca tools/aset/render.mjs.
import { berkasSlide, semuaSlide, semuaVarian } from '../../../data/aset';

export function GET() {
  return Response.json([
    ...semuaSlide.map(({ l, s }) => ({ halaman: `/internal/aset-marketplace/${l.id}/${s.no}`, berkas: berkasSlide(l, s) })),
    ...semuaVarian.map(({ l, w }) => ({ halaman: `/internal/aset-marketplace/${l.id}/w${String(w.no).padStart(2, '0')}`, berkas: w.berkas })),
  ]);
}
