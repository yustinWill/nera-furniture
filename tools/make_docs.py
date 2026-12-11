"""Sample product documents for the prototype UI (v0.6v). One-page PDFs written by hand, no dependencies.
Replace with Rexus's real manuals / assembly guides before launch."""
import pathlib
OUT = pathlib.Path(__file__).resolve().parent.parent / "proto" / "docs"
OUT.mkdir(exist_ok=True)

def pdf(path, lines):
    text = "BT /F1 20 Tf 72 760 Td " + " ".join(f"({l}) Tj 0 -30 Td" for l in lines) + " ET"
    objs = ["<< /Type /Catalog /Pages 2 0 R >>",
            "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
            "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>",
            f"<< /Length {len(text)} >>\nstream\n{text}\nendstream",
            "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>"]
    out, offs = "%PDF-1.4\n", []
    for i, o in enumerate(objs, 1):
        offs.append(len(out)); out += f"{i} 0 obj\n{o}\nendobj\n"
    x = len(out)
    out += f"xref\n0 {len(objs) + 1}\n0000000000 65535 f \n" + "".join(f"{o:010d} 00000 n \n" for o in offs)
    out += f"trailer\n<< /Size {len(objs) + 1} /Root 1 0 R >>\nstartxref\n{x}\n%%EOF\n"
    path.write_bytes(out.encode("latin-1"))
    return path.stat().st_size

for slug, name in [("kursi-ergonomis", "Kursi Ergonomis Mesh"), ("meja-elektrik-dual", "Meja Elektrik Dual-Motor")]:
    for kind, title in [("panduan-perakitan", "Panduan perakitan"), ("buku-manual", "Buku manual")]:
        f = OUT / f"nera-{slug}-{kind}.pdf"
        print(f.name, pdf(f, ["Nera", f"{title}: {name}", "Dokumen contoh untuk prototipe."]))
