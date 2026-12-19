from pathlib import Path
import markdown
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "docs"
OUT = ROOT / "entrega"
EDGE = Path(r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe")

FILES = [
    ("01-plano-de-testes.md", "01-plano-de-testes.pdf"),
    ("02-casos-de-teste-manuais.md", "02-casos-de-teste-manuais.pdf"),
    ("03-execucao-testes-manuais.md", "03-execucao-testes-manuais.pdf"),
    ("04-relatorio-de-defeitos.md", "04-relatorio-de-defeitos.pdf"),
    ("05-parecer.md", "05-parecer.pdf"),
    ("06-execucao-automacao.md", "06-execucao-automacao.pdf"),
    ("07-relatorio-performance.md", "07-relatorio-performance.pdf"),
]

CSS = """
body { font-family: Calibri, Arial, sans-serif; margin: 32px; color: #222; line-height: 1.45; }
h1 { font-size: 24px; border-bottom: 2px solid #f0ad4e; padding-bottom: 8px; }
h2 { font-size: 18px; margin-top: 28px; }
h3 { font-size: 16px; }
table { border-collapse: collapse; width: 100%; margin: 12px 0 20px; font-size: 12px; }
th, td { border: 1px solid #ccc; padding: 6px 8px; vertical-align: top; }
th { background: #f7f7f7; }
code { font-family: Consolas, monospace; font-size: 12px; }
"""


def main() -> None:
    OUT.mkdir(exist_ok=True)
    for source_name, pdf_name in FILES:
        source = DOCS / source_name
        if not source.exists():
            continue
        html_body = markdown.markdown(
            source.read_text(encoding="utf-8"),
            extensions=["tables", "fenced_code"],
        )
        html = f"<!DOCTYPE html><html><head><meta charset='utf-8'><style>{CSS}</style></head><body>{html_body}</body></html>"
        with tempfile.TemporaryDirectory() as tmp:
            html_path = Path(tmp) / "doc.html"
            html_path.write_text(html, encoding="utf-8")
            pdf_path = OUT / pdf_name
            subprocess.run(
                [
                    str(EDGE),
                    "--headless",
                    "--disable-gpu",
                    f"--print-to-pdf={pdf_path}",
                    html_path.as_uri(),
                ],
                check=True,
            )
            print(f"gerado: {pdf_path}")


if __name__ == "__main__":
    main()
