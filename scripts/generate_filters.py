import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

def render(name, rows):
    def escape(value):
        return value.replace("$", r"\$").replace(",", r"\,")
    header = [
        f"! Title: Access Redirector - {name}",
        "! Version: 1.0.0",
        "! Expires: 1 day",
        "! Homepage: https://github.com/lucasvhol/adguard-access-redirector",
        "! Trusted filter required. See README.",
    ]
    return "\n".join(header + [
        f"||{domain}^$urltransform=/{escape(pattern)}/{escape(replacement)}/"
        for domain, pattern, replacement in rows
    ]) + "\n"

def main():
    rules = json.loads((ROOT / "config/rules.json").read_text())
    for name, rows in rules.items():
        (ROOT / "filters" / f"{name}.txt").write_text(render(name, rows), encoding="utf-8", newline="\n")

if __name__ == "__main__":
    main()
