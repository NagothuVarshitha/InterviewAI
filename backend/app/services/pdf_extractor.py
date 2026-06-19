"""
Simple PDF text extractor using PyPDF2.
"""
from PyPDF2 import PdfReader

def extract_text_from_pdf(path: str) -> str:
    text_parts = []
    reader = PdfReader(path)
    for page in reader.pages:
        try:
            text_parts.append(page.extract_text() or "")
        except Exception:
            continue
    return "\n".join(text_parts)
