export const site = {
  name: "DEHANKAM",
  legalName: "Dehankam",
  expansion: "Desentralisasi Pertahanan dan Keamanan",
  tagline: "Kajian keamanan terapan berbasis data, pemetaan, dan briefing kebijakan.",
  supporting:
    "Kami menyusun artefak analitik yang dapat dipakai lembaga dan publik: peta konflik, portal kebencanaan, audit pengadaan, serta briefing yang ringkas dan dapat diverifikasi.",
  email: "hallodehankam@gmail.com",
  locale: "id-ID",
} as const;

export type WorkTheme =
  | "kebencanaan"
  | "agraria"
  | "pengadaan"
  | "keamanan"
  | "anggaran"
  | "pemetaan-sosial"
  | "data";

export type WorkStatus = "publik" | "internal";

export type WorkItem = {
  id: string;
  title: string;
  summary: string;
  role: string;
  output: string;
  theme: WorkTheme;
  themeLabel: string;
  artifact: string;
  status: WorkStatus;
  links?: { label: string; href: string }[];
  note?: string;
};

export const themes: { id: WorkTheme | "semua"; label: string }[] = [
  { id: "semua", label: "Semua" },
  { id: "kebencanaan", label: "Kebencanaan" },
  { id: "agraria", label: "Agraria & Konflik" },
  { id: "keamanan", label: "Keamanan" },
  { id: "pengadaan", label: "Pengadaan" },
  { id: "anggaran", label: "Anggaran" },
  { id: "pemetaan-sosial", label: "Pemetaan Sosial" },
  { id: "data", label: "Data & Agent" },
];

export const works: WorkItem[] = [
  {
    id: "siaga-aceh",
    title: "Siaga Aceh (ADIP)",
    summary:
      "Portal publik Aceh Disaster Information Platform untuk laporkan, pantau, peringatan, dan situasi kebencanaan dengan pendekatan Calm Authority.",
    role: "Perancangan produk, arsitektur portal, dan implementasi frontend/ops scaffold.",
    output: "Portal web Next.js, rute publik & ops, checklist go-live, ADR teknis.",
    theme: "kebencanaan",
    themeLabel: "Kebencanaan",
    artifact: "Portal / dashboard",
    status: "publik",
    links: [
      { label: "Demo", href: "https://piygmalion.github.io/Siaga-Aceh/" },
      { label: "Repositori", href: "https://github.com/piygmalion/Siaga-Aceh" },
    ],
  },
  {
    id: "atlas-sawit-riau",
    title: "Atlas Konflik Sawit Riau",
    summary:
      "Peta interaktif konflik dan permasalahan sawit di Provinsi Riau: objek, ranking early-warning, serta lapisan data untuk audit visual.",
    role: "Pemodelan data spasial, quality gate, dan antarmuka peta Leaflet.",
    output: "Peta web, serving layer JSON, skrip validasi & sync data.",
    theme: "agraria",
    themeLabel: "Agraria & Konflik",
    artifact: "Peta interaktif",
    status: "publik",
    links: [
      {
        label: "Demo",
        href: "https://piygmalion.github.io/atlas-konflik-sawit-riau/",
      },
      {
        label: "Repositori",
        href: "https://github.com/piygmalion/atlas-konflik-sawit-riau",
      },
    ],
  },
  {
    id: "agrinas-kso",
    title: "Analisis Agrinas–KSO Harda Riau",
    summary:
      "Paket analisis konflik agraria Agrinas–KSO: laporan, graf jaringan, notebook, dan preview web untuk penelaahan internal.",
    role: "Analisis aktor/jaringan, visualisasi, dan portal preview.",
    output: "Preview web, explorer jaringan KSO, notebook & tabel keluaran.",
    theme: "agraria",
    themeLabel: "Agraria & Konflik",
    artifact: "Laporan + preview web",
    status: "publik",
    note: "Sifat dokumen: analisis internal — bukan perintah operasi.",
    links: [
      {
        label: "Repositori",
        href: "https://github.com/piygmalion/agrinas-kso-harda-riau",
      },
    ],
  },
  {
    id: "satgas-prr-aceh",
    title: "Laporan Satgas PRR Aceh",
    summary:
      "Laporan interaktif percepatan rehabilitasi dan rekonstruksi pascabencana fokus Provinsi Aceh: KPI sektor, status kab/kota, dan rekomendasi prioritas.",
    role: "Sintesis data lintas sumber, model data, dan publikasi laporan interaktif.",
    output: "Laporan web (HTML/JS), unduhan CSV, narasi analitis.",
    theme: "kebencanaan",
    themeLabel: "Kebencanaan",
    artifact: "Laporan interaktif",
    status: "publik",
    links: [
      {
        label: "Repositori",
        href: "https://github.com/piygmalion/satgas-prr-aceh-laporan",
      },
    ],
  },
  {
    id: "pengadaan-aceh",
    title: "Dashboard Pengadaan Aceh",
    summary:
      "Dashboard audit paket pengadaan SiRUP berlokasi di Aceh: KPI, peta kab/kota, sinyal pemborosan, dan monitor kualitas data.",
    role: "Pipeline scrape–analisis, API, dan antarmuka dashboard.",
    output: "Dashboard publik, API bootstrap, model analisis pemborosan.",
    theme: "pengadaan",
    themeLabel: "Pengadaan",
    artifact: "Dashboard",
    status: "publik",
    links: [{ label: "Demo", href: "https://pengadaanaceh.net" }],
    note: "Kode sumber bersifat internal; demo publik tersedia.",
  },
  {
    id: "sik-aceh",
    title: "SIK Aceh — Sistem Informasi Kebencanaan",
    summary:
      "Blueprint dan prototipe F1 sistem informasi kebencanaan Provinsi Aceh berbasis analisis POSKO, SIAT, Geoportal, dan TANGGAPI.",
    role: "Rencana pengembangan, skema data, OpenAPI, dan prototipe UI.",
    output: "Dokumen rencana, DDL PostGIS, prototipe dashboard/peta.",
    theme: "kebencanaan",
    themeLabel: "Kebencanaan",
    artifact: "Blueprint + prototipe",
    status: "internal",
    note: "Prototipe perencanaan — bukan sistem produksi.",
  },
  {
    id: "kajian-konflik-lahan-sawit",
    title: "Kajian Konflik Lahan Sawit",
    summary:
      "Briefing dan ringkasan analitik potensi konflik lahan sawit: agregat wilayah, pola isu, dan bahan paparan untuk pemangku kepentingan.",
    role: "Inventarisasi sumber, penyusunan master data, dan landing briefing.",
    output: "Briefing kebijakan, paparan, artefak agregat.",
    theme: "agraria",
    themeLabel: "Agraria & Konflik",
    artifact: "Briefing",
    status: "internal",
  },
  {
    id: "pemetaan-sosial",
    title: "Dashboard Pemetaan Sosial",
    summary:
      "Dashboard untuk mengonsolidasikan analisis gerakan, media, sosial-politik, evidence register, dan agent otomasi pengumpulan data.",
    role: "Arsitektur dashboard, registry sumber, dan otomasi refresh.",
    output: "Dashboard React, API, seed metrics wilayah, agent scheduler.",
    theme: "pemetaan-sosial",
    themeLabel: "Pemetaan Sosial",
    artifact: "Dashboard + agent",
    status: "internal",
  },
  {
    id: "kajian-keamanan-migas",
    title: "Kajian Keamanan Migas",
    summary:
      "Kajian keamanan terapan untuk rantai operasi migas: penilaian risiko, register temuan, dan briefing eksekutif yang public-safe.",
    role: "Penyusunan assessment, sintesis evidence, dan paket keputusan.",
    output: "Laporan eksekutif, board brief, risk register (ringkas).",
    theme: "keamanan",
    themeLabel: "Keamanan",
    artifact: "Laporan / SRA",
    status: "internal",
  },
  {
    id: "aceh-budget-lens",
    title: "Aceh Budget Lens",
    summary:
      "Dashboard penelaahan anggaran daerah Aceh untuk membaca struktur belanja dan sinyal prioritas dari data publik.",
    role: "Pemodelan tampilan anggaran dan antarmuka eksplorasi.",
    output: "Dashboard visualisasi anggaran.",
    theme: "anggaran",
    themeLabel: "Anggaran",
    artifact: "Dashboard",
    status: "internal",
  },
  {
    id: "agent-jurnalisme-data",
    title: "Agent Jurnalisme Data",
    summary:
      "Agent lokal untuk modul jurnalisme data: membantu alur pengumpulan, pembersihan, dan penyusunan narasi berbasis tabel.",
    role: "Perancangan agent dan alur kerja modul data.",
    output: "Agent lokal / otomasi modul.",
    theme: "data",
    themeLabel: "Data & Agent",
    artifact: "Agent",
    status: "internal",
  },
  {
    id: "respons-banjir-konsolidasi",
    title: "Konsolidasi Respons Banjir",
    summary:
      "Kompilasi laporan respons banjir: tabulasi kegiatan, linimasa, pemberitaan media, dan paket laporan siap cetak.",
    role: "Ekstraksi arsip, tabulasi, dan penyusunan laporan konsolidasi.",
    output: "Laporan PDF/DOCX, workbook linimasa, lampiran media.",
    theme: "kebencanaan",
    themeLabel: "Kebencanaan",
    artifact: "Laporan",
    status: "internal",
  },
];

export const approaches = [
  {
    title: "Riset & sintesis",
    body: "Mengumpulkan sumber terbuka dan dokumen kerja, menormalisasi klaim ke evidence register, lalu menyusun narasi yang dapat diaudit.",
  },
  {
    title: "Data intelligence",
    body: "Membangun pipeline data (scrape, validasi, quality gate) dan model analitik yang menghasilkan sinyal operasional, bukan sekadar visualisasi.",
  },
  {
    title: "Pemetaan spasial",
    body: "Menghubungkan isu ke wilayah: peta konflik, layer kebencanaan, dan ranking early-warning yang dapat dibaca lintas satker.",
  },
  {
    title: "Briefing kebijakan",
    body: "Menyusun keluaran untuk pengambil keputusan: landing briefing, paparan, laporan interaktif, dan ringkasan public-safe.",
  },
] as const;

export const expertise = [
  {
    title: "Kebencanaan & crisis informatics",
    body: "Portal situasi, sistem informasi kebencanaan, dan laporan rehabilitasi–rekonstruksi.",
  },
  {
    title: "Konflik agraria & sumber daya",
    body: "Atlas spasial, jaringan aktor, dan briefing potensi konflik lahan.",
  },
  {
    title: "Keamanan terapan",
    body: "Kajian risiko sektor strategis dan pemetaan sosial-keamanan berbasis evidence.",
  },
  {
    title: "Tata kelola data publik",
    body: "Audit pengadaan, penelaahan anggaran, dan agent jurnalisme data.",
  },
] as const;
