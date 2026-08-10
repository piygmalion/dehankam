# CONTENT_SOURCES — pemetaan section/karya → sumber

Dokumen ini memetakan salinan publik di situs ini ke folder lokal, Drive, dan repositori GitHub. Tidak mencantumkan isi sensitif.

## Identitas lembaga

| Klaim di situs | Sumber | Catatan |
|---|---|---|
| Nama merek DEHANKAM / Dehankam | Konfirmasi pemilik (2026-08-10) | Tidak ditemukan di arsip lokal/Drive/GitHub sebelum konfirmasi |
| Ekspansi: Desentralisasi Pertahanan dan Keamanan | Konfirmasi pemilik | Sama |
| Logo monogram DK (navy + gold) | File dilampirkan user → `public/logo.png` | Asal: lampiran chat |
| Email `hallodehankam@gmail.com` | Konfirmasi pemilik | |
| Tagline & misi | Inferensi netral dari pola karya + konfirmasi “tulis netral” | Bukan klaim legal dari akta |

## Media atmosferik (Unsplash / Pexels)

| Penggunaan | URL / ID | Catatan |
|---|---|---|
| Hero video | Pexels `3571264` (aerial) | `src/data/media.ts` → `heroVideo` |
| Hero poster / earth | Unsplash `photo-1451187580459-43490279c0fa` | Fallback poster |
| Tentang / peta | Unsplash `photo-1524661135-423995f22d0b` | |
| Kebencanaan | Unsplash `photo-1547683905-f686c993aae5` | |
| Agraria | Unsplash `photo-1500382017468-9049fed747ef` | |
| Keamanan / kota | Unsplash `photo-1486406146926-c627a92ad1ab` | |
| Data | Unsplash `photo-1551288049-bebda4e38f71` | |
| Kontak / gunung | Unsplash `photo-1506905925346-21bda4d32df4` | |
| Karya thumbnails | Lihat `workImages` di `src/data/media.ts` | Hanya atmosferik, bukan dokumentasi operasional |

Inspirasi layout: pola cinematic Wolverine Worldwide (full-bleed hero video, panel fokus, storytelling gambar) — diadaptasi untuk lembaga kajian (calm authority).

## Halaman

| Section | Isi | Sumber |
|---|---|---|
| Beranda — hero | Identitas, tagline, CTA + video | `src/data/site.ts` + `media.ts` |
| Beranda — fokus | Area keahlian + foto full-bleed | Diturunkan dari daftar karya |
| Beranda — karya terpilih | Grid visual + Tabs shadcn | `works` + `workImages` |
| Beranda — pendekatan | Accordion shadcn | Pola README karya |
| Tentang / Karya / Pendekatan / Hubungi | Immersive sections | Sama + media |
| Hubungi | Email | Konfirmasi pemilik |

## Karya → sumber

| ID karya | Judul publik | Sumber utama | Status tautan |
|---|---|---|---|
| `siaga-aceh` | Siaga Aceh (ADIP) | `https://github.com/piygmalion/Siaga-Aceh`; lokal `Documents/sistem bencana/`, `Documents/sik-aceh` terkait | Demo + repo publik |
| `atlas-sawit-riau` | Atlas Konflik Sawit Riau | `https://github.com/piygmalion/atlas-konflik-sawit-riau`; lokal `Documents/Konflik Sawit di Riau/` | Demo + repo publik |
| `agrinas-kso` | Analisis Agrinas–KSO Harda Riau | `https://github.com/piygmalion/agrinas-kso-harda-riau` | Repo publik (analisis internal) |
| `satgas-prr-aceh` | Laporan Satgas PRR Aceh | `https://github.com/piygmalion/satgas-prr-aceh-laporan`; lokal `Documents/update satgas PRR/` | Repo publik |
| `pengadaan-aceh` | Dashboard Pengadaan Aceh | `https://github.com/piygmalion/pengadaan-aceh-dashboard`; demo `https://pengadaanaceh.net` | Demo publik; repo private |
| `sik-aceh` | SIK Aceh | `https://github.com/piygmalion/sik-aceh` (private); lokal `Documents/sik-aceh/` | Internal — tanpa tautan |
| `kajian-konflik-lahan-sawit` | Kajian Konflik Lahan Sawit | Repo private `konflik-agraria-polda-riau`; lokal `Documents/konflik tanah Riau/`, `Documents/sawit riau extended/` | Internal — judul digenerikkan per konfirmasi |
| `pemetaan-sosial` | Dashboard Pemetaan Sosial | `https://github.com/piygmalion/pemetaan-sosial` (private); lokal `Documents/GitHub/pemetaan-sosial`; Drive `KERANGKA_AGENT_PEMETAAN_SOSIAL_KEAMANAN_INDONESIA.md` | Internal |
| `kajian-keamanan-migas` | Kajian Keamanan Migas | Lokal `Documents/laporan final untuk eksekutif/`, `Documents/kompilasi laporan/`, `Documents/ANDAMAN UNTUK KESEJAHTERAAN/` | Internal — judul digenerikkan; detail SRA tidak dipublikasikan |
| `aceh-budget-lens` | Aceh Budget Lens | `https://github.com/piygmalion/aceh-budget-lens` (private); terkait `Documents/Output tabel APBA/` | Internal |
| `agent-jurnalisme-data` | Agent Jurnalisme Data | `https://github.com/piygmalion/agent-jurnalisme-data` (private); lokal `Documents/DATA JURNALISME/` | Internal |
| `respons-banjir-konsolidasi` | Konsolidasi Respons Banjir | Lokal `Documents/response banjir geutanyoe/` | Internal |

## Sumber yang disengaja tidak diklaim sebagai DEHANKAM

- Materi branding Patron / Tilikan / Widya Patria Tama di Google Drive
- CV personal dan afiliasi institusi lain di `Documents/cv hafid/`
- Repo pribadi tidak terkait (`Al-quran-buat-Mamak`)

## Prioritas jika konflik informasi

1. Konfirmasi pemilik untuk identitas lembaga
2. Folder `Portofolio Dehankam` (situs ini)
3. README repositori GitHub
4. Inferensi hati-hati dari artefak lokal
