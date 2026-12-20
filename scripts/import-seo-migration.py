"""Read the supplied XLSX without modifying it (Python standard library only)."""
import json
import sys
import xml.etree.ElementTree as ET
import zipfile
from pathlib import Path
from urllib.parse import urlsplit

ns = {"m": "http://schemas.openxmlformats.org/spreadsheetml/2006/main"}
with zipfile.ZipFile(sys.argv[1]) as archive:
    strings = ["".join(node.itertext()) for node in ET.fromstring(archive.read("xl/sharedStrings.xml")).findall("m:si", ns)]
    rows = []
    for row in ET.fromstring(archive.read("xl/worksheets/sheet1.xml")).findall(".//m:sheetData/m:row", ns)[1:]:
        cells = {}
        for cell in row:
            value = cell.find("m:v", ns)
            text = value.text if value is not None else ""
            cells["".join(filter(str.isalpha, cell.attrib["r"]))] = strings[int(text)] if cell.attrib.get("t") == "s" else text
        if not cells.get("A"):
            continue
        decision = cells["C"]
        action = "restore" if "odtw" in decision else "keep" if "zachow" in decision else "redirect" if decision.startswith("301") else "gone" if decision.startswith("410") else None
        if action is None:
            raise ValueError(f"Unknown decision: {decision}")
        rows.append({"row": int(row.attrib["r"]), "path": urlsplit(cells["A"]).path, "action": action,
                     **({"preview": urlsplit(cells["B"]).path} if cells.get("B") else {}),
                     **({"target": cells["D"]} if cells.get("D") else {})})

Path("src/data/seo-migration.json").write_text(json.dumps(rows, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print(f"Imported {len(rows)} rows")
