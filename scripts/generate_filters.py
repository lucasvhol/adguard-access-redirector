import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

def render(name, rows):
    exceptions = json.loads((ROOT / "config/exceptions.json").read_text())
    def escape(value):
        return value.replace("$", r"\$").replace(",", r"\,")
    version = "1.0.1" if name == "twitter" else "1.0.3"
    def exception_selector(domain, path):
        return path if path.startswith("/") else f"||{domain}/{path}^"
    header = [
        f"! Title: Access Redirector - {name}",
        f"! Version: {version}",
        "! Expires: 1 day",
        "! Homepage: https://github.com/lucasvhol/adguard-access-redirector",
        "! Trusted filter required. See README.",
    ]
    return "\n".join(header + [
        f"{selector[0] if selector else f'||{domain}^'}$urltransform=/{escape(pattern)}/{escape(replacement)}/"
        for domain, pattern, replacement, *selector in rows
    ] + [
        f"@@{exception_selector(domain, path)}$urltransform=/{escape(pattern)}/{escape(replacement)}/"
        for domain, path, pattern, replacement in exceptions.get(name, [])
    ]) + "\n"

def main():
    rules = json.loads((ROOT / "config/rules.json").read_text())
    for name, rows in rules.items():
        (ROOT / "filters" / f"{name}.txt").write_text(render(name, rows), encoding="utf-8", newline="\n")

if __name__ == "__main__":
    main()
