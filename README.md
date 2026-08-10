# DEHANKAM — Company Profile

Situs profil lembaga kajian **DEHANKAM** (*Desentralisasi Pertahanan dan Keamanan*).

Stack: Next.js (App Router) + TypeScript + Tailwind CSS v4. Bahasa UI: Indonesia. Deploy: GitHub Pages (static export).

## Menjalankan lokal

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

Build statis:

```bash
npm run build
```

Keluaran ada di folder `out/` (siap diunggah ke GitHub Pages).

## Deploy GitHub Pages

Workflow: `.github/workflows/deploy-pages.yml`.

1. Buat repo GitHub (disarankan nama `dehankam` atau `Portofolio-Dehankam`).
2. Push branch `main` atau `master`.
3. Di repo: **Settings → Pages → Source: GitHub Actions**.
4. Setelah workflow sukses, situs tersedia di:
   `https://<user>.github.io/<nama-repo>/`

`NEXT_PUBLIC_BASE_PATH` di-set otomatis ke `/<nama-repo>` saat build CI.

## Menambah karya baru

1. Edit `src/data/site.ts` — tambah objek di array `works`.
2. Isi: `id`, `title`, `summary`, `role`, `output`, `theme`, `themeLabel`, `artifact`, `status`.
3. Jika `status: "publik"` dan aman: tambahkan `links` (`label` + `href`).
4. Jika internal: jangan cantumkan tautan; boleh `note` singkat non-sensitif.
5. Catat sumber di `CONTENT_SOURCES.md`.

Tema yang dikenali filter: `kebencanaan`, `agraria`, `pengadaan`, `keamanan`, `anggaran`, `pemetaan-sosial`, `data`.

## Dokumen presentasi

File PPT company profile: `docs/DEHANKAM-Company-Profile.pptx` (dibangun lewat `docs/build_ppt.py`).

```bash
python docs/build_ppt.py
```

## Kontak

hallodehankam@gmail.com
