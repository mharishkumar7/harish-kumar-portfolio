"""Remove the phone text and its link from the supplied LaTeX résumé."""
from pathlib import Path
from pypdf import PdfReader, PdfWriter
from pypdf.generic import ContentStream, NameObject, NumberObject

root = Path(__file__).resolve().parent
reader = PdfReader(Path.home() / "Downloads" / "Harish Kumar M.pdf")
source = reader.pages[0]
stream = ContentStream(source.get_contents(), reader)
ops = list(stream.operations)
assert "+91" in str(ops[16][0]) and ops[14][1] == b"TJ" and ops[20][1] == b"TJ"
# The original header uses consecutive text runs for the phone icon, number,
# and separator. Removing them also removes their horizontal advance.
ops[13] = ([NumberObject(-70), NumberObject(-23)], b"Td")
ops = [op for i, op in enumerate(ops) if i not in {14, 16, 20}]
stream.operations = ops
writer = PdfWriter()
page = writer.add_page(source, excluded_keys=["/Contents", "/Annots"])
page[NameObject("/Contents")] = writer._add_object(stream)
for ref in source.get("/Annots", []):
    annotation = ref.get_object()
    uri = str(annotation.get("/A", {}).get("/URI", ""))
    if not uri.lower().startswith("tel:"):
        writer.add_annotation(0, annotation.clone(writer))
writer.add_metadata({"/Title": "Harish Kumar M — Resume", "/Author": "Harish Kumar M"})
output = root / "assets" / "harish-kumar-resume.pdf"
with output.open("wb") as file:
    writer.write(file)
check = PdfReader(output)
text = check.pages[0].extract_text()
assert "83000" not in text and "+91" not in text
assert "harishkumar0busy@gmail.com" in text
assert all("tel:" not in str(a.get_object()) for a in check.pages[0].get("/Annots", []))
print("Original résumé preserved with phone text and link removed.")
