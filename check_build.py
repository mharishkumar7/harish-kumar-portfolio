from pathlib import Path
from html.parser import HTMLParser

root = Path(__file__).resolve().parent / "dist"
class Check(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = set()
        self.refs = []
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if "id" in a:
            self.ids.add(a["id"])
        for key in ("src", "href"):
            value = a.get(key, "")
            if value and not value.startswith(("#", "https:", "mailto:")):
                self.refs.append(value)

html = (root / "index.html").read_text(encoding="utf-8")
check = Check()
check.feed(html)
missing = [ref for ref in check.refs if not (root / ref).is_file()]
assert not missing, missing
for phrase in ("Hot Metal Ladle Tracking", "Singapore–India", "Yukthi Finalist",
               "Spark Innovate Tech", "Python", "Smart India Hackathon"):
    assert phrase in html, f"Missing rendered content: {phrase}"
print("Static content and all referenced files verified.")
