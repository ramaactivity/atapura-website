# Detail tipikal atap bitumen sebagai DXF berskala 1:1 (mm) untuk arsitek & drafter (DECISIONS 141).
# Angka = panduan pemasangan CTI Rev. September 2024, sama dengan /panduan/detail-atap-bitumen (DECISIONS 111).
# Jalankan dari akar repo:
#   uv run -q --with ezdxf python -I tools/detail/buat-dxf.py
# Hasil: public/unduh/detail/detail-atap-bitumen-atapura.dxf (ubah angka di sini, jangan edit DXF-nya).
# DWG (DECISIONS 142): cadcraft-cli convert <dxf> <dwg> dari rilis resmi storytold/cadcraft (cek SHA256SUMS dulu);
# DWG ikut versi DXF (R2010, AC1024). Cek: cadcraft-cli info pada keduanya harus sama jumlah entitas & batas gambarnya.
import math
import sys
from pathlib import Path

import ezdxf
from ezdxf.enums import TextEntityAlignment

KELUAR = Path(sys.argv[1] if len(sys.argv) > 1 else "public/unduh/detail/detail-atap-bitumen-atapura.dxf")

# --- Angka sumber (mm) ---
RENG = 605  # jarak reng untuk papan 12 mm (CTI tanya jawab); 405 untuk GRC 9 mm
PAPAN = 12  # multiplek 12 mm (standar Atapura)
SEKRUP_TEPI = 50  # sekrup terakhir 50 mm dari tepi papan
FL_ATAS, FL_BAWAH = 50, 80  # kaki flashing U menurut gambar CTI
UL = 1.5  # underlayer self-adhesive 1–1,5 mm (Atapura)
STARTER = 190
LEMBAR = 333  # CT3 1.000 × 333 mm
TERLIHAT = 143  # 333 − tumpukan 190
PAKU = 25  # panjang paku; juga jarak paku di atas celah daun
NOK_SISI = 150  # nok CT3 30 cm melintang bubungan
NOK_JARAK = 130
# Skematis (tidak dicantumkan pabrik): tebal genteng, tebal plat, profil reng & kuda-kuda.
TG, PLAT, RENG_H, KK_H = 3.0, 0.5, 30, 75
TEKS = 12  # tinggi teks untuk dicetak 1:5 (2,4 mm di kertas)

doc = ezdxf.new("R2010", setup=True)
doc.units = ezdxf.units.MM
doc.header["$INSUNITS"] = 4
for nama, warna in [
    ("RANGKA", 8), ("RENG", 8), ("PAPAN-ALAS", 30), ("FLASHING", 4), ("UNDERLAYER", 5),
    ("STARTER", 3), ("GENTENG", 1), ("PAKU-SEKRUP", 6), ("UKURAN", 2), ("TEKS", 7),
]:
    doc.layers.add(nama, color=warna)
ds = doc.dimstyles.new("ATAPURA")
ds.dxf.dimtxt, ds.dxf.dimasz, ds.dxf.dimexe, ds.dxf.dimexo, ds.dxf.dimgap = TEKS, 8, 6, 4, 3
ds.dxf.dimdec, ds.dxf.dimtad = 0, 1
msp = doc.modelspace()


def poli(pts, lapis, tutup=True, ubah=None):
    pts = [ubah(p) for p in pts] if ubah else pts
    msp.add_lwpolyline(pts, close=tutup, dxfattribs={"layer": lapis})


def kotak(x0, y0, x1, y1, lapis, ubah=None):
    poli([(x0, y0), (x1, y0), (x1, y1), (x0, y1)], lapis, ubah=ubah)


def garis(a, b, lapis, ubah=None):
    if ubah:
        a, b = ubah(a), ubah(b)
    msp.add_line(a, b, dxfattribs={"layer": lapis})


def teks(s, x, y, h=TEKS, rata=TextEntityAlignment.LEFT):
    msp.add_text(s, height=h, dxfattribs={"layer": "TEKS"}).set_placement((x, y), align=rata)


def ukur(a, b, jarak, sudut=0, ubah=None, teks="<>"):
    if ubah:
        a, b = ubah(a), ubah(b)
    d = msp.add_linear_dim(base=(a[0], a[1] + jarak) if sudut == 0 else (a[0] + jarak, a[1]), p1=a, p2=b,
                           angle=sudut, text=teks, dimstyle="ATAPURA", dxfattribs={"layer": "UKURAN"})
    d.render()


def label(no, ujung, x, y):
    # Garis penunjuk berhenti di tepi lingkaran supaya tidak mencoret angkanya.
    cx, cy, r = x, y + TEKS * 0.4, TEKS * 0.9
    dx, dy = ujung[0] - cx, ujung[1] - cy
    k = r / math.hypot(dx, dy)
    garis(ujung, (cx + dx * k, cy + dy * k), "TEKS")
    msp.add_circle((cx, cy), r, dxfattribs={"layer": "TEKS"})
    teks(str(no), x, y, rata=TextEntityAlignment.CENTER)


def reng_topi(cx, ubah=None):
    # Profil topi skematis, alas di y = −RENG_H, puncak menyentuh papan di y = 0.
    w = [(-30, -RENG_H), (-18, -RENG_H), (-12, 0), (12, 0), (18, -RENG_H), (30, -RENG_H)]
    poli([(cx + x, y) for x, y in w], "RENG", tutup=False, ubah=ubah)


# ================= A. Potongan tepi bawah (digambar sejajar bidang atap) =================
PANJANG = 1400
y_ul = PAPAN + PLAT  # underlayer di atas kaki atas flashing
kotak(-60, -RENG_H - KK_H, PANJANG, -RENG_H, "RANGKA")  # batang atas kuda-kuda (skematis)
for cx in (SEKRUP_TEPI, SEKRUP_TEPI + RENG, SEKRUP_TEPI + 2 * RENG):
    reng_topi(cx)
kotak(0, 0, PANJANG, PAPAN, "PAPAN-ALAS")
poli([(FL_ATAS, PAPAN + PLAT), (-PLAT, PAPAN + PLAT), (-PLAT, -PLAT), (FL_BAWAH, -PLAT)], "FLASHING", tutup=False)
kotak(-PLAT, y_ul, PANJANG, y_ul + UL, "UNDERLAYER")
y0 = y_ul + UL
kotak(0, y0, STARTER, y0 + TG, "STARTER")
# Baris genteng: tepi bawah tiap 143 mm, menumpang starter/baris di bawahnya, tepi atas rebah di underlayer.
n = 0
while n * TERLIHAT < PANJANG - LEMBAR:
    xb = n * TERLIHAT
    yb = y0 + 2 * TG if n else y0 + TG  # baris 1 di atas starter; baris berikutnya di atas dua lapis
    poli([(xb, yb), (xb + LEMBAR, y0), (xb + LEMBAR, y0 + TG), (xb, yb + TG)], "GENTENG")
    # Paku 25 mm di atas celah daun (celah setinggi bagian terlihat), tertutup baris berikutnya.
    xp = xb + TERLIHAT + PAKU
    yt = yb + TG - (yb - y0) * (xp - xb) / LEMBAR
    garis((xp, yt), (xp, yt - PAKU), "PAKU-SEKRUP")
    garis((xp - 3.5, yt), (xp + 3.5, yt), "PAKU-SEKRUP")
    n += 1
# Sekrup papan 50 mm dari tepi, menembus papan ke reng, di bawah underlayer.
garis((SEKRUP_TEPI, PAPAN), (SEKRUP_TEPI, -RENG_H + 5), "PAKU-SEKRUP")
garis((SEKRUP_TEPI - 4, PAPAN), (SEKRUP_TEPI + 4, PAPAN), "PAKU-SEKRUP")

atas = y0 + 3 * TG
ukur((0, atas), (STARTER, atas), 60, teks="starter <>")
ukur((0, atas), (TERLIHAT, atas), 120, teks="terlihat <>")
ukur((TERLIHAT, atas), (TERLIHAT + PAKU, atas), 300, teks="paku <>")
ukur((TERLIHAT, atas), (LEMBAR, atas), 180, teks="tumpukan <>")
ukur((0, atas), (LEMBAR, atas), 240, teks="lembar CT3 <>")
ukur((-PLAT, -RENG_H - KK_H), (SEKRUP_TEPI, -RENG_H - KK_H), -60, teks="sekrup <>")
ukur((SEKRUP_TEPI, -RENG_H - KK_H), (SEKRUP_TEPI + RENG, -RENG_H - KK_H), -60, teks="jarak reng <>")
ukur((-PLAT, -RENG_H - KK_H), (FL_BAWAH, -RENG_H - KK_H), -120, teks="flashing <>")
ukur((PANJANG, 0), (PANJANG, PAPAN), 110, sudut=90, teks="multiplek <>")
for no, ujung, x in [
    (1, (900, y0 + 4), 900), (2, (TERLIHAT + PAKU, y0 + 6), 520), (3, (1150, y0 + 0.7), 1150),
    (4, (1250, PAPAN / 2), 1250), (5, (-PLAT, PAPAN / 2), -120), (6, (SEKRUP_TEPI + RENG, -RENG_H / 2), 700),
    (7, (1000, -RENG_H - KK_H / 2), 1000), (8, (SEKRUP_TEPI, -5), 300),
]:
    label(no, ujung, x, 330 if no <= 4 else -330)
teks("A. POTONGAN TEPI BAWAH ATAP BITUMEN (sejajar bidang atap)", -60, 470, TEKS * 1.5)
keterangan_a = [
    "1  Genteng aspal CTI CT3 1.000 x 333 mm, tumpukan 190 mm, 143 mm terlihat",
    "2  Paku genteng 2,5 cm, kepala min. 7 mm, 25 mm di atas celah daun, 4 per lembar @250 mm",
    "3  Underlayer, sambungan 100 mm (150 mm untuk atap 10-15 derajat)",
    "4  Multiplek 12 mm (atau GRC 9 mm), sekrup ke reng @300 mm",
    "5  Flashing U membungkus tepi papan, kaki 50 mm atas / 80 mm bawah",
    "6  Reng baja ringan @605 mm untuk papan 12 mm (@405 mm untuk GRC 9 mm)",
    "7  Kuda-kuda baja ringan @800-1.200 mm",
    "8  Sekrup papan, sekrup terakhir 50 mm dari tepi; dipasang sebelum flashing & underlayer",
    "   Starter selebar 190 mm di tepi bawah, di atas underlayer",
]
for i, s in enumerate(keterangan_a):
    teks(s, -60, -520 - i * TEKS * 1.8)

# ================= B. Potongan nok (contoh atap 30 derajat) =================
SUDUT = math.radians(30)
OX, OY = 2400, 300  # titik puncak (garis atas papan) di gambar


def sisi(arah):
    # Lokal: u = jarak dari puncak menuruni atap, v = tegak lurus bidang (ke atas positif).
    def ubah(p):
        u, v = p
        return (OX + arah * (u * math.cos(SUDUT) + v * math.sin(SUDUT)), OY - u * math.sin(SUDUT) + v * math.cos(SUDUT))
    return ubah


for arah in (-1, 1):
    t = sisi(arah)
    # Batang atas kuda-kuda dipotong tepat di garis tengah (sambungan miter), u = −v · tan(sudut).
    tg = math.tan(SUDUT)
    poli([(RENG_H * tg, -RENG_H), (900, -RENG_H), (900, -RENG_H - KK_H), ((RENG_H + KK_H) * tg, -RENG_H - KK_H)], "RANGKA", ubah=t)
    for cx in (100, 100 + RENG):
        reng_topi(cx, ubah=t)
    kotak(25, 0, 900, PAPAN, "PAPAN-ALAS", ubah=t)  # papan berhenti sebelum puncak
    garis((0, PAPAN + UL), (900, PAPAN + UL), "UNDERLAYER", ubah=t)
    garis((0, PAPAN), (900, PAPAN), "UNDERLAYER", ubah=t)
    yv = PAPAN + UL
    # u menurun dari puncak. Baris teratas dipotong (u 60–380) menumpang baris di bawahnya (u 190–523), tepi bawahnya terangkat.
    BT = 380
    poli([(BT - (LEMBAR - TERLIHAT), yv), (BT + TERLIHAT, yv), (BT + TERLIHAT, yv + TG),
          (BT - (LEMBAR - TERLIHAT), yv + TG)], "GENTENG", ubah=t)
    poli([(60, yv), (BT, yv + TG), (BT, yv + 2 * TG), (60, yv + TG)], "GENTENG", ubah=t)
    # Nok: potongan genteng dilipat, 150 mm tiap sisi, menumpang baris teratas.
    poli([(0, yv + TG), (NOK_SISI, yv + 1.5 * TG), (NOK_SISI, yv + 2.5 * TG), (0, yv + 2 * TG)], "GENTENG", ubah=t)
    garis((NOK_SISI - 25, yv + 2.4 * TG), (NOK_SISI - 25, yv + 2.4 * TG - PAKU), "PAKU-SEKRUP", ubah=t)
# Lipatan nok di puncak: kedua belahan satu potongan yang sama.
yv = PAPAN + UL
for v in (yv + TG, yv + 2 * TG):
    garis(sisi(-1)((0, v)), sisi(1)((0, v)), "GENTENG")
t = sisi(1)
a, b = t((0, PAPAN + UL + 2.5 * TG)), t((NOK_SISI, PAPAN + UL + 2.5 * TG))
msp.add_aligned_dim(p1=a, p2=b, distance=60, text="nok <>", dimstyle="ATAPURA", dxfattribs={"layer": "UKURAN"}).render()
t = sisi(-1)
a, b = t((NOK_SISI, PAPAN + UL + 2.5 * TG)), t((0, PAPAN + UL + 2.5 * TG))
msp.add_aligned_dim(p1=a, p2=b, distance=60, text="nok <>", dimstyle="ATAPURA", dxfattribs={"layer": "UKURAN"}).render()
teks("B. POTONGAN NOK (contoh atap 30 derajat)", OX - 800, 470, TEKS * 1.5)
keterangan_b = [
    "-  Potongan nok: 1 lembar CT3 dipotong tiga, dilipat di tengah; 30 cm melintang bubungan (15 cm tiap sisi)",
    "-  Paku nok di bagian yang tertutup potongan berikutnya",
    "-  Baris genteng teratas dipotong dekat puncak",
    "-  Underlayer menerus melewati puncak; papan alas kedua sisi berhenti sebelum puncak",
    "-  Reng & kuda-kuda seperti detail A",
]
for i, s in enumerate(keterangan_b):
    teks(s, OX - 800, OY - 760 - i * TEKS * 1.8)

# ================= C. Tampak atas nok =================
CX, CY = OX - 600, OY - 1300
# Hanya bagian yang terlihat: tiap potongan tertutup potongan berikutnya kecuali 130 mm; potongan terakhir utuh.
for i in range(6):
    x0 = CX + i * NOK_JARAK
    kotak(x0, CY - NOK_SISI, x0 + (NOK_JARAK if i < 5 else 333), CY + NOK_SISI, "GENTENG")
garis((CX - 50, CY), (CX + 5 * NOK_JARAK + 383, CY), "TEKS")
teks("garis bubungan", CX + 5 * NOK_JARAK + 395, CY - TEKS / 2)
ukur((CX, CY - NOK_SISI), (CX + NOK_JARAK, CY - NOK_SISI), -60, teks="terlihat <>")
ukur((CX, CY - NOK_SISI), (CX, CY + NOK_SISI), -80, sudut=90, teks="nok <>")
teks("C. TAMPAK ATAS NOK: potongan dipasang tiap 130 mm, menutup paku potongan sebelumnya", CX - 80, CY + NOK_SISI + 60, TEKS * 1.5)

# ================= Kepala gambar =================
KX, KY = -60, -820
kepala = [
    ("ATAPURA - DETAIL TIPIKAL ATAP BITUMEN (GENTENG ASPAL)", TEKS * 2),
    ("Satuan mm, skala 1:1 di model space; teks disiapkan untuk cetak 1:5.", TEKS),
    ("Ukuran: panduan pemasangan CTI Rev. September 2024 dan tanya jawab CTI. Lembar CT3; merek/seri lain ikut panduan masing-masing.", TEKS),
    ("Skematis (tidak dicantumkan pabrik): tebal genteng 3 mm, profil reng & kuda-kuda, tebal plat flashing 0,5 mm; underlayer 1,5 mm.", TEKS),
    ("Detail tipikal untuk bidang atap biasa, bukan gambar kerja. Rangka dihitung perencana struktur; batas kemiringan mengikuti merek.", TEKS),
    ("Penjelasan lengkap: atapura.com/panduan/detail-atap-bitumen  |  Desember 2026", TEKS),
]
y = KY
for s, h in kepala:
    teks(s, KX, y, h)
    y -= h * 1.9

KELUAR.parent.mkdir(parents=True, exist_ok=True)
doc.saveas(KELUAR)
masalah = doc.audit()
print(f"{KELUAR} · entitas {len(msp)} · audit galat {len(masalah.errors)}")
