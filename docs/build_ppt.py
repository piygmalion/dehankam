"""Generate DEHANKAM company profile PPTX."""

from pathlib import Path

from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.util import Emu, Inches, Pt

ROOT = Path(__file__).resolve().parents[1]
OUT = Path(__file__).resolve().parent / "DEHANKAM-Company-Profile.pptx"
LOGO = ROOT / "public" / "logo.png"

NAVY = RGBColor(0x1D, 0x28, 0x3B)
NAVY_DEEP = RGBColor(0x0F, 0x16, 0x24)
GOLD = RGBColor(0xCD, 0xA1, 0x48)
SLATE = RGBColor(0x3D, 0x4A, 0x5C)
PAPER = RGBColor(0xF4, 0xF6, 0xF8)
WHITE = RGBColor(0xFF, 0xFF, 0xFF)


def set_run(run, *, size=18, bold=False, color=NAVY, font="Calibri"):
    run.font.size = Pt(size)
    run.font.bold = bold
    run.font.color.rgb = color
    run.font.name = font


def add_textbox(slide, left, top, width, height, text, *, size=18, bold=False, color=NAVY, font="Calibri", align=PP_ALIGN.LEFT):
    box = slide.shapes.add_textbox(left, top, width, height)
    tf = box.text_frame
    tf.word_wrap = True
    p = tf.paragraphs[0]
    p.alignment = align
    run = p.add_run()
    run.text = text
    set_run(run, size=size, bold=bold, color=color, font=font)
    return box


def add_paragraph(tf, text, *, size=14, bold=False, color=SLATE, font="Calibri", space_before=6):
    p = tf.add_paragraph()
    p.space_before = Pt(space_before)
    run = p.add_run()
    run.text = text
    set_run(run, size=size, bold=bold, color=color, font=font)
    return p


def paint_bg(slide, color):
    fill = slide.background.fill
    fill.solid()
    fill.fore_color.rgb = color


def gold_rule(slide, left, top, width):
    shape = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, left, top, width, Pt(2.5))
    shape.fill.solid()
    shape.fill.fore_color.rgb = GOLD
    shape.line.fill.background()


def footer(slide, label):
    add_textbox(
        slide,
        Inches(0.7),
        Inches(7.05),
        Inches(8),
        Inches(0.3),
        f"DEHANKAM  ·  {label}",
        size=10,
        color=SLATE,
        font="Calibri",
    )


def slide_title(prs):
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    paint_bg(slide, PAPER)
    # left navy panel
    panel = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), Inches(0.18), Inches(7.5))
    panel.fill.solid()
    panel.fill.fore_color.rgb = NAVY
    panel.line.fill.background()

    if LOGO.exists():
        slide.shapes.add_picture(str(LOGO), Inches(0.85), Inches(1.5), height=Inches(0.85))

    add_textbox(
        slide,
        Inches(0.85),
        Inches(2.55),
        Inches(11),
        Inches(1),
        "DEHANKAM",
        size=54,
        bold=True,
        color=NAVY,
        font="Georgia",
    )
    add_textbox(
        slide,
        Inches(0.85),
        Inches(3.45),
        Inches(10),
        Inches(0.4),
        "Desentralisasi Pertahanan dan Keamanan",
        size=18,
        color=SLATE,
        font="Calibri",
    )
    gold_rule(slide, Inches(0.85), Inches(4.05), Inches(2.2))
    add_textbox(
        slide,
        Inches(0.85),
        Inches(4.3),
        Inches(9),
        Inches(0.8),
        "Kajian keamanan terapan berbasis data, pemetaan, dan briefing kebijakan.",
        size=18,
        color=NAVY,
        font="Calibri",
    )
    add_textbox(
        slide,
        Inches(0.85),
        Inches(6.4),
        Inches(8),
        Inches(0.35),
        "Company Profile  ·  2026",
        size=12,
        color=SLATE,
        font="Calibri",
    )


def slide_about(prs):
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    paint_bg(slide, WHITE)
    add_textbox(slide, Inches(0.7), Inches(0.45), Inches(4), Inches(0.3), "TENTANG", size=11, bold=True, color=GOLD, font="Calibri")
    add_textbox(slide, Inches(0.7), Inches(0.8), Inches(10), Inches(0.6), "Identitas lembaga", size=32, bold=True, color=NAVY, font="Georgia")
    gold_rule(slide, Inches(0.7), Inches(1.5), Inches(1.6))

    box = slide.shapes.add_textbox(Inches(0.7), Inches(1.85), Inches(5.5), Inches(4.5))
    tf = box.text_frame
    tf.word_wrap = True
    p = tf.paragraphs[0]
    r = p.add_run()
    r.text = "Misi"
    set_run(r, size=16, bold=True, color=NAVY, font="Georgia")
    add_paragraph(
        tf,
        "Menyediakan kajian keamanan terapan yang dapat dipakai lembaga dan publik: memetakan risiko, menyusun evidence yang dapat diaudit, dan menyampaikan temuan sebagai briefing serta artefak digital yang jelas.",
        size=13,
        color=SLATE,
        space_before=8,
    )
    add_paragraph(tf, "Pendekatan", size=16, bold=True, color=NAVY, font="Georgia", space_before=18)
    add_paragraph(
        tf,
        "Riset + data intelligence + pemetaan spasial + briefing kebijakan. Materi publik dipisahkan dari lampiran internal yang sensitif.",
        size=13,
        color=SLATE,
        space_before=8,
    )

    right = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(6.8), Inches(1.85), Inches(5.7), Inches(4.4))
    right.fill.solid()
    right.fill.fore_color.rgb = PAPER
    right.line.fill.background()
    rbox = slide.shapes.add_textbox(Inches(7.1), Inches(2.15), Inches(5.1), Inches(3.9))
    rtf = rbox.text_frame
    rtf.word_wrap = True
    rp = rtf.paragraphs[0]
    rr = rp.add_run()
    rr.text = "Area keahlian"
    set_run(rr, size=16, bold=True, color=NAVY, font="Georgia")
    for item in [
        "Kebencanaan & crisis informatics",
        "Konflik agraria & sumber daya",
        "Keamanan terapan",
        "Tata kelola data publik (pengadaan, anggaran)",
    ]:
        add_paragraph(rtf, f"•  {item}", size=13, color=SLATE, space_before=10)
    footer(slide, "Tentang")


def slide_method(prs):
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    paint_bg(slide, WHITE)
    add_textbox(slide, Inches(0.7), Inches(0.45), Inches(4), Inches(0.3), "METODE", size=11, bold=True, color=GOLD, font="Calibri")
    add_textbox(slide, Inches(0.7), Inches(0.8), Inches(10), Inches(0.6), "Pendekatan kerja", size=32, bold=True, color=NAVY, font="Georgia")
    gold_rule(slide, Inches(0.7), Inches(1.5), Inches(1.6))

    methods = [
        ("01", "Riset & sintesis", "Normalisasi klaim ke evidence register; narasi dapat diaudit."),
        ("02", "Data intelligence", "Pipeline validasi dan sinyal operasional, bukan sekadar chart."),
        ("03", "Pemetaan spasial", "Isu diikat ke wilayah: peta, ranking, early-warning."),
        ("04", "Briefing kebijakan", "Keluaran siap keputusan: paparan, laporan interaktif, public-safe."),
    ]
    for i, (num, title, body) in enumerate(methods):
        col = i % 2
        row = i // 2
        left = Inches(0.7 + col * 6.1)
        top = Inches(1.9 + row * 2.2)
        card = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, left, top, Inches(5.7), Inches(1.9))
        card.fill.solid()
        card.fill.fore_color.rgb = PAPER
        card.line.fill.background()
        add_textbox(slide, left + Inches(0.3), top + Inches(0.25), Inches(1), Inches(0.35), num, size=18, bold=True, color=GOLD, font="Georgia")
        add_textbox(slide, left + Inches(0.3), top + Inches(0.65), Inches(5), Inches(0.4), title, size=18, bold=True, color=NAVY, font="Georgia")
        add_textbox(slide, left + Inches(0.3), top + Inches(1.1), Inches(5.1), Inches(0.55), body, size=12, color=SLATE, font="Calibri")
    footer(slide, "Pendekatan")


def slide_works(prs, title, items, label):
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    paint_bg(slide, WHITE)
    add_textbox(slide, Inches(0.7), Inches(0.45), Inches(4), Inches(0.3), "PORTOFOLIO", size=11, bold=True, color=GOLD, font="Calibri")
    add_textbox(slide, Inches(0.7), Inches(0.8), Inches(11), Inches(0.55), title, size=28, bold=True, color=NAVY, font="Georgia")
    gold_rule(slide, Inches(0.7), Inches(1.45), Inches(1.6))

    box = slide.shapes.add_textbox(Inches(0.7), Inches(1.75), Inches(11.8), Inches(5))
    tf = box.text_frame
    tf.word_wrap = True
    first = True
    for name, summary, status in items:
        if first:
            p = tf.paragraphs[0]
            first = False
        else:
            p = tf.add_paragraph()
            p.space_before = Pt(12)
        r1 = p.add_run()
        r1.text = name
        set_run(r1, size=14, bold=True, color=NAVY, font="Calibri")
        r2 = p.add_run()
        r2.text = f"  ·  {status}"
        set_run(r2, size=11, bold=False, color=GOLD, font="Calibri")
        add_paragraph(tf, summary, size=12, color=SLATE, space_before=3)
    footer(slide, label)


def slide_contact(prs):
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    paint_bg(slide, NAVY_DEEP)
    if LOGO.exists():
        slide.shapes.add_picture(str(LOGO), Inches(0.9), Inches(1.8), height=Inches(0.7))
    add_textbox(slide, Inches(0.9), Inches(2.8), Inches(11), Inches(0.7), "Hubungi DEHANKAM", size=36, bold=True, color=WHITE, font="Georgia")
    gold_rule(slide, Inches(0.9), Inches(3.6), Inches(1.8))
    add_textbox(
        slide,
        Inches(0.9),
        Inches(3.95),
        Inches(10),
        Inches(0.4),
        "Untuk diskusi kajian, briefing, atau pengembangan artefak analitik.",
        size=15,
        color=RGBColor(0xC5, 0xCD, 0xD6),
        font="Calibri",
    )
    add_textbox(
        slide,
        Inches(0.9),
        Inches(4.7),
        Inches(10),
        Inches(0.5),
        "hallodehankam@gmail.com",
        size=24,
        bold=True,
        color=GOLD,
        font="Calibri",
    )


def main():
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)

    slide_title(prs)
    slide_about(prs)
    slide_method(prs)

    slide_works(
        prs,
        "Karya publik",
        [
            ("Siaga Aceh (ADIP)", "Portal publik kebencanaan: laporkan, pantau, peringatan, situasi.", "Publik"),
            ("Atlas Konflik Sawit Riau", "Peta interaktif konflik dan permasalahan sawit Provinsi Riau.", "Publik"),
            ("Analisis Agrinas–KSO Harda Riau", "Paket analisis + preview web jaringan/objek KSO.", "Publik"),
            ("Laporan Satgas PRR Aceh", "Laporan interaktif rehabilitasi–rekonstruksi pascabencana.", "Publik"),
            ("Dashboard Pengadaan Aceh", "Audit paket SiRUP Aceh dengan peta dan sinyal pemborosan.", "Publik"),
        ],
        "Karya 1",
    )

    slide_works(
        prs,
        "Karya internal (ringkas)",
        [
            ("SIK Aceh", "Blueprint dan prototipe sistem informasi kebencanaan.", "Internal"),
            ("Kajian Konflik Lahan Sawit", "Briefing agregat potensi konflik lahan sawit.", "Internal"),
            ("Dashboard Pemetaan Sosial", "Konsolidasi gerakan, media, dan evidence register.", "Internal"),
            ("Kajian Keamanan Migas", "Assessment risiko dan briefing eksekutif public-safe.", "Internal"),
            ("Aceh Budget Lens", "Penelaahan visual anggaran daerah.", "Internal"),
            ("Agent Jurnalisme Data", "Agent lokal untuk modul jurnalisme data.", "Internal"),
            ("Konsolidasi Respons Banjir", "Kompilasi laporan, linimasa, dan lampiran media.", "Internal"),
        ],
        "Karya 2",
    )

    slide_contact(prs)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    prs.save(OUT)
    print(f"Wrote {OUT}")


if __name__ == "__main__":
    main()
