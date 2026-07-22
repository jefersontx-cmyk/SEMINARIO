import re
from pathlib import Path

root = Path(__file__).resolve().parents[1]
files = [root / 'index.html'] + sorted((root / 'html').glob('*.html'))

repls = [
    (r"\binvestigacion(es)?\b", r"investigación\1"),
    (r"\bInvestigacion(es)?\b", r"Investigación\1"),
    (r"\bhipotesis\b", r"hipótesis"),
    (r"\bHipotesis\b", r"Hipótesis"),
    (r"\bpresuncion\b", r"presunción"),
    (r"\bPresuncion\b", r"Presunción"),
    (r"\bArticulo(s)?\b", r"Artículo\1"),
    (r"\bArticulo\b", r"Artículo"),
    (r"\bArticulos\b", r"Artículos"),
    (r"\bConstitucion\b", r"Constitución"),
    (r"\bRepublica\b", r"República"),
    (r"\bpolitica\b", r"política"),
    (r"\bparticipacion\b", r"participación"),
    (r"\bmas\b", r"más"),
    (r"\bmas,", r"más,"),
    (r"\btambien\b", r"también"),
    (r"\bComo imaginamos\b", r"Cómo imaginamos"),
    (r"\bComo se\b", r"Cómo se"),
    (r"\bintroduccion\b", r"introducción"),
    (r"\bIntroduccion\b", r"Introducción"),
    (r"\bjustificacion\b", r"justificación"),
    (r"\bMision\b", r"Misión"),
    (r"\bVision\b", r"Visión"),
    (r"\breligion\b", r"religión"),
    (r"\breligiones\b", r"religiones"),
    (r"\bguatemalteca\b", r"guatemalteca"),
    (r"\bano(s)?\b", r"año\1"),
    (r"\bAnos\b", r"Años"),
    (r"\bni[\u00f1]os\b", r"niños"),
]

for path in files:
    text = path.read_text(encoding='utf-8')
    new = text
    for pat, sub in repls:
        new = re.sub(pat, sub, new, flags=re.IGNORECASE)
    if new != text:
        path.write_text(new, encoding='utf-8')
        print(f'Updated {path}')
print('Done')
