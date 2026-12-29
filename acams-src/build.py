#!/usr/bin/env python3
"""Builds acams/data.js and the PDF study guides from the content files.
Run from the repo root:  python3 acams-src/build.py
"""
import json, os, sys, re
sys.path.insert(0, os.path.dirname(__file__))
from content_guide import SECTIONS
from content_quiz import Q, CARDS, SCENARIOS, SAVINGS, PLAN

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "acams")
PDF = os.path.join(OUT, "pdf")
os.makedirs(PDF, exist_ok=True)

# ---------- data.js for the site ----------
def block_json(b):
    return {"t": b[0], "v": b[1]}

data = {
    "sections": [{"id": s["id"], "title": s["title"], "intro": s["intro"],
                  "blocks": [block_json(b) for b in s["blocks"]]} for s in SECTIONS],
    "questions": [{"id": f"q{i+1}", "s": q[0], "q": q[1], "c": q[2], "a": q[3], "e": q[4]} for i, q in enumerate(Q)],
    "cards": [{"id": f"c{i+1}", "s": c[0], "term": c[1], "def": c[2]} for i, c in enumerate(CARDS)],
    "scenarios": SCENARIOS,
    "savings": SAVINGS,
    "plan": PLAN,
}
for q in data["questions"]:
    assert 0 <= q["a"] < len(q["c"]), q
with open(os.path.join(OUT, "data.js"), "w", encoding="utf-8") as f:
    f.write("window.ACAMS_DATA=" + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n")
print("data.js:", len(data["questions"]), "questions,", len(data["cards"]), "cards,", len(data["sections"]), "sections")

# ---------- PDFs ----------
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import inch
from reportlab.lib import colors
from reportlab.platypus import (BaseDocTemplate, PageTemplate, Frame, Paragraph, Spacer, PageBreak,
                                ListFlowable, ListItem, Table, TableStyle, KeepTogether, NextPageTemplate)
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.fonts import addMapping

FD = "/usr/share/fonts/truetype/dejavu/"
pdfmetrics.registerFont(TTFont("DV", FD + "DejaVuSans.ttf"))
pdfmetrics.registerFont(TTFont("DV-B", FD + "DejaVuSans-Bold.ttf"))
pdfmetrics.registerFont(TTFont("DV-I", FD + "DejaVuSans-Oblique.ttf"))
pdfmetrics.registerFont(TTFont("DV-BI", FD + "DejaVuSans-BoldOblique.ttf"))
addMapping("DV", 0, 0, "DV"); addMapping("DV", 1, 0, "DV-B"); addMapping("DV", 0, 1, "DV-I"); addMapping("DV", 1, 1, "DV-BI")

NAVY = colors.HexColor("#1f3a68"); TEAL = colors.HexColor("#0f766e"); INK = colors.HexColor("#16202e")
GREY = colors.HexColor("#5a6572"); LIGHT = colors.HexColor("#eef2f7"); TIPBG = colors.HexColor("#e6f4f1")

def S(name, **kw):
    base = dict(fontName="DV", fontSize=9.6, leading=14, textColor=INK)
    base.update(kw)
    return ParagraphStyle(name, **base)

ST = {
    "title": S("title", fontName="DV-B", fontSize=28, leading=34, textColor=NAVY),
    "sub": S("sub", fontSize=13, leading=19, textColor=GREY),
    "h1": S("h1", fontName="DV-B", fontSize=18, leading=23, textColor=NAVY, spaceBefore=4, spaceAfter=6),
    "h2": S("h2", fontName="DV-B", fontSize=11.5, leading=15, textColor=TEAL, spaceBefore=10, spaceAfter=3),
    "p": S("p", spaceAfter=5),
    "intro": S("intro", fontName="DV-I", fontSize=10.2, leading=15, textColor=GREY, spaceAfter=8),
    "li": S("li", spaceAfter=2),
    "small": S("small", fontSize=8, leading=11, textColor=GREY),
    "tip": S("tip", fontSize=9.2, leading=13.5),
    "q": S("q", fontName="DV-B", fontSize=9.4, leading=13.5, spaceBefore=6),
    "ch": S("ch", fontSize=9.2, leading=13, leftIndent=14),
    "kvt": S("kvt", fontName="DV-B", fontSize=9.4, leading=13),
    "kvd": S("kvd", fontSize=9.4, leading=13),
}

def esc(t):
    return t.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")

def bullets(items, ordered=False):
    lis = [ListItem(Paragraph(esc(i), ST["li"]), leftIndent=14) for i in items]
    return ListFlowable(lis, bulletType="1" if ordered else "bullet", bulletFontName="DV", bulletFontSize=8.5,
                        bulletColor=TEAL, leftIndent=14, start=None if ordered else "•")

def tipbox(text):
    t = Table([[Paragraph("<b>Exam tip.</b> " + esc(text), ST["tip"])]], colWidths=[6.5 * inch])
    t.setStyle(TableStyle([("BACKGROUND", (0, 0), (-1, -1), TIPBG), ("LINEBEFORE", (0, 0), (0, -1), 3, TEAL),
                           ("LEFTPADDING", (0, 0), (-1, -1), 9), ("RIGHTPADDING", (0, 0), (-1, -1), 9),
                           ("TOPPADDING", (0, 0), (-1, -1), 6), ("BOTTOMPADDING", (0, 0), (-1, -1), 6)]))
    return [Spacer(1, 3), t, Spacer(1, 6)]

def kvtable(pairs):
    rows = [[Paragraph(esc(a), ST["kvt"]), Paragraph(esc(b), ST["kvd"])] for a, b in pairs]
    t = Table(rows, colWidths=[1.7 * inch, 4.8 * inch])
    t.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "TOP"), ("ROWBACKGROUNDS", (0, 0), (-1, -1), [colors.white, LIGHT]),
                           ("LINEBELOW", (0, 0), (-1, -1), 0.3, colors.HexColor("#d9dee6")),
                           ("TOPPADDING", (0, 0), (-1, -1), 5), ("BOTTOMPADDING", (0, 0), (-1, -1), 5)]))
    return [t, Spacer(1, 6)]

def section_flow(idx, s):
    fl = [Paragraph(f"Section {idx}", S("sn", fontName="DV-B", fontSize=9, textColor=TEAL, leading=12)),
          Paragraph(esc(s["title"]), ST["h1"]), Paragraph(esc(s["intro"]), ST["intro"])]
    for t, v in s["blocks"]:
        if t == "h": fl.append(Paragraph(esc(v), ST["h2"]))
        elif t == "p": fl.append(Paragraph(esc(v), ST["p"]))
        elif t == "ul": fl += [bullets(v), Spacer(1, 4)]
        elif t == "ol": fl += [bullets(v, True), Spacer(1, 4)]
        elif t == "tip": fl += tipbox(v)
        elif t == "kv": fl += kvtable(v)
    return fl

def review_flow(sec_id, idx):
    qs = [q for q in Q if q[0] == sec_id]
    fl = [Paragraph("Review questions", ST["h2"]),
          Paragraph("Original practice questions written for this guide. Answers are on the last page of this section.", ST["small"])]
    for n, q in enumerate(qs, 1):
        blk = [Paragraph(f"{n}. {esc(q[1])}", ST["q"])]
        for j, c in enumerate(q[2]):
            blk.append(Paragraph(f"{'ABCD'[j]}.&nbsp; {esc(c)}", ST["ch"]))
        fl.append(KeepTogether(blk))
    fl.append(PageBreak())
    fl.append(Paragraph(f"Answer key, section {idx}", ST["h2"]))
    for n, q in enumerate(qs, 1):
        fl.append(Paragraph(f"<b>{n}. {'ABCD'[q[3]]}.</b> {esc(q[4])}", ST["p"]))
    return fl

def cards_flow(sec_id):
    cs = [c for c in CARDS if c[0] == sec_id]
    return [Paragraph("Key terms", ST["h2"])] + kvtable([(c[1], c[2]) for c in cs])

class Doc(BaseDocTemplate):
    def __init__(self, path, label, **kw):
        super().__init__(path, pagesize=letter, leftMargin=1 * inch, rightMargin=1 * inch,
                         topMargin=0.9 * inch, bottomMargin=0.85 * inch, title=label,
                         author="Unofficial AML study aid", **kw)
        self.label = label
        fr = Frame(self.leftMargin, self.bottomMargin, self.width, self.height, id="f")
        self.addPageTemplates([PageTemplate(id="cover", frames=[Frame(self.leftMargin, self.bottomMargin, self.width, self.height)]),
                               PageTemplate(id="body", frames=[fr], onPage=self.deco)])
    def deco(self, c, d):
        c.saveState(); c.setFont("DV", 7.5); c.setFillColor(GREY)
        c.drawString(inch, 0.55 * inch, "Unofficial study aid. Not affiliated with or endorsed by ACAMS. Not real exam content.")
        c.drawRightString(letter[0] - inch, 0.55 * inch, f"{self.label}  |  Page {d.page}")
        c.setStrokeColor(colors.HexColor("#d9dee6")); c.line(inch, 0.72 * inch, letter[0] - inch, 0.72 * inch)
        c.restoreState()

def cover(title, subtitle):
    return [Spacer(1, 1.6 * inch), Paragraph("AML / KYC Study Guide", S("k", fontName="DV-B", fontSize=11, textColor=TEAL, leading=14)),
            Spacer(1, 6), Paragraph(esc(title), ST["title"]), Spacer(1, 10), Paragraph(esc(subtitle), ST["sub"]),
            Spacer(1, 0.5 * inch),
            Paragraph("Original study notes built from public sources: the FATF Recommendations, FinCEN guidance, the FFIEC BSA/AML Examination Manual and OFAC materials. "
                      "It is <b>not</b> ACAMS material and does not reproduce ACAMS content. It is meant to help you learn the ideas before or alongside the official ACAMS study materials. "
                      "Rules and thresholds change, so confirm current requirements with the official sources listed at the end.", ST["p"]),
            Spacer(1, 6), Paragraph("Last checked: December 28, 2026.", ST["small"]),
            NextPageTemplate("body"), PageBreak()]

def how_to():
    fl = [Paragraph("How to use this guide", ST["h1"]),
          Paragraph("Each section has the notes, a list of key terms, ten or fewer review questions and an answer key. A good routine per section:", ST["p"]),
          bullets(["Read the notes once without stopping to memorize.",
                   "Write the key terms from memory on a blank page, then check yourself.",
                   "Answer the review questions without looking. Mark the ones you miss.",
                   "Read the answer key explanations for the missed ones and write why you were wrong.",
                   "Repeat the missed questions two days later."], True),
          Spacer(1, 8), Paragraph("Sections", ST["h2"])]
    for i, s in enumerate(SECTIONS, 1):
        fl.append(Paragraph(f"{i}. {esc(s['title'])}", ST["p"]))
    fl += [Spacer(1, 10), Paragraph("The interactive practice site has more flashcards, timed practice sets and scenarios that match this guide.", ST["p"]), PageBreak()]
    return fl

def sources_flow():
    src = [("FATF Recommendations", "https://www.fatf-gafi.org/en/topics/fatf-recommendations.html"),
           ("FFIEC BSA/AML Examination Manual", "https://bsaaml.ffiec.gov/manual"),
           ("FinCEN SAR FAQs, October 9, 2025", "https://www.fincen.gov/system/files/2025-10/SAR-FAQs-October-2025.pdf"),
           ("FinCEN SAR filing guide", "https://www.fincen.gov/resources/sar/sar-filing-guide/"),
           ("FinCEN beneficial ownership information (CTA) page", "https://www.fincen.gov/BOI"),
           ("OFAC sanctions resources", "https://ofac.treasury.gov"),
           ("ACAMS CKYCA certification page", "https://www.acams.org/ckyca/")]
    fl = [Paragraph("Sources and where to confirm current rules", ST["h1"]),
          Paragraph("Facts in this guide come from the public sources below. I checked FinCEN's October 2025 SAR FAQs and FinCEN's beneficial ownership (CTA) reporting changes through search results on December 28, 2026. Everything else is general knowledge that you should verify against the official source before relying on it at work.", ST["p"]), Spacer(1, 4)]
    for t, u in src:
        fl.append(Paragraph(f'{esc(t)}: <font color="#0f766e">{esc(u)}</font>', ST["p"]))
    fl += [Spacer(1, 10), Paragraph("About the ACAMS exams", ST["h2"]),
           Paragraph("ACAMS sells official study materials with each certification package, and its exams test content from those materials. Use this guide as a foundation and the official materials for final preparation.", ST["p"])]
    return fl

def build(path, label, title, subtitle, secs, with_front=True, with_sources=True):
    doc = Doc(path, label)
    flow = cover(title, subtitle)
    if with_front: flow += how_to()
    for i, s in secs:
        flow += section_flow(i, s) + cards_flow(s["id"]) + [PageBreak()] + review_flow(s["id"], i) + [PageBreak()]
    if with_sources: flow += sources_flow()
    else: flow = flow[:-1] if isinstance(flow[-1], PageBreak) else flow
    doc.build(flow)

SHORT = ["Money-laundering-basics","Laws-and-standards","AML-program-and-risk","KYC-and-CDD","EDD-and-high-risk","Monitoring-and-red-flags","Reporting-and-records","Sanctions-and-investigations"]
for f in os.listdir(PDF): os.remove(os.path.join(PDF, f))
build(os.path.join(PDF, "AML-KYC-Study-Guide-Complete.pdf"), "Complete guide",
      "AML and KYC Foundations", "Complete study guide for entry-level AML and KYC certification prep",
      list(enumerate(SECTIONS, 1)))
for i, s in enumerate(SECTIONS, 1):
    build(os.path.join(PDF, f"Section-{i}-{SHORT[i-1]}.pdf"), f"Section {i}",
          s["title"], "Section study guide with key terms and review questions", [(i, s)], with_front=False, with_sources=False)
print("PDFs:", sorted(os.listdir(PDF)))
