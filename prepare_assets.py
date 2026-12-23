from pathlib import Path
from PIL import Image, ImageOps

root = Path(__file__).resolve().parent
source = root.parent
names = {
    "cloud": "cloud computing topper certificate.jpeg",
    "coding-stage": "Coding event 1.jpeg",
    "coding-award": "coding event 2.jpeg",
    "design": "desing thinking silver medal certificate.jpeg",
    "dsa": "DSA topper certificate.jpeg",
    "xtreme": "IEEE xtreme event.jpeg",
    "iot": "iot topper certificate.jpeg",
    "mentoring": "mentoring activities.jpeg",
    "nss": "NSS volunteering.jpeg",
    "speaking": "presentation skills 1.jpeg",
    "collaboration": "presentation skills.jpeg",
    "python": "python topper certifiacte.jpeg",
    "recognitions": "recognitions.jpeg",
    "innovathon": "sairam innovation ecosystem innovathon winning.jpeg",
    "solvathon": "sairam innovation ecosystem solvathon winner.jpeg",
    "scout": "SCOUT advocate recognition.jpeg",
    "singapore": "singapore india hackathon.jpeg",
    "sih": "smart india hackathon winner.jpeg",
}
for key, filename in names.items():
    with Image.open(source / filename) as image:
        image = ImageOps.exif_transpose(image).convert("RGB")
        image.thumbnail((1600, 1400))
        image.save(root / "assets" / f"{key}.webp", "WEBP", quality=84, method=6)
