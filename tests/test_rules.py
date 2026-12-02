import json
import re
from pathlib import Path

import pytest

from scripts.generate_filters import render

ROOT = Path(__file__).resolve().parents[1]
RULES = json.loads((ROOT / "config/rules.json").read_text())

def transform(name, url):
    for _, pattern, replacement in RULES[name]:
        replacement = replacement.replace(r"\/", "/")
        replacement = re.sub(r"\$(\d+)", r"\\g<\1>", replacement)
        url = re.sub(pattern, replacement, url)
    return url

@pytest.mark.parametrize("name", RULES)
def test_generated(name):
    assert (ROOT / "filters" / f"{name}.txt").read_text() == render(name, RULES[name])

@pytest.mark.parametrize(("name", "source", "target"), [
    ("twitter", "https://x.com/example/status/123?s=20", "https://xitter.cf/example/status/123"),
    ("twitter", "https://x.com/login", "https://x.com/login"),
    ("instagram", "https://www.instagram.com/p/ABC/?igsh=123", "https://imginn.com/p/ABC/"),
    ("instagram", "https://www.instagram.com/accounts/", "https://www.instagram.com/accounts/"),
    ("tiktok", "https://www.tiktok.com/@khaby.lame/video/7714392424071630094", "https://exporttok.com/tiktok/viewer/@khaby.lame/7714392424071630094"),
    ("tiktok", "https://vm.tiktok.com/abc/", "https://vm.tiktok.com/abc/"),
    ("tiktok", "https://www.tiktok.com/@sqovie/photo/7142672942479068462", "https://exporttok.com/tiktok/viewer/@sqovie/7142672942479068462"),
    ("tiktok", "https://www.tiktok.com/@/video/7714392424071630094", "https://exporttok.com/tiktok/viewer/@/7714392424071630094"),
    ("tiktok", "https://www.tiktok.com/@/photo/7142672942479068462", "https://exporttok.com/tiktok/viewer/@/7142672942479068462"),
    ("tiktok", "https://www.tiktok.com/@khaby.lame", "https://exporttok.com/tiktok/account/khaby.lame"),
    ("tiktok", "https://vt.tiktok.com/ZS4Ng6129/", "https://vt.tiktok.com/ZS4Ng6129/"),
    ("tiktok", "https://www.tiktok.com/t/abc/", "https://www.tiktok.com/t/abc/"),
    ("tiktok", "https://www.tiktok.com/@/", "https://www.tiktok.com/@/"),
    ("tiktok", "https://www.tiktok.com/@sqovie/photo/7142672942479068462?source=chatgpt.com", "https://exporttok.com/tiktok/viewer/@sqovie/7142672942479068462"),
    ("social-media", "https://www.tiktok.com/@/photo/7142672942479068462", "https://exporttok.com/tiktok/viewer/@/7142672942479068462"),
    ("reddit", "https://www.reddit.com/r/python/", "https://old.reddit.com/r/python/"),
    ("reddit", "https://old.reddit.com/r/python/", "https://old.reddit.com/r/python/"),
    ("archive", "https://www.wired.com/story/example/?source=chatgpt.com", "https://archive.is/timegate/https://www.wired.com/story/example/"),
    ("smry", "https://www.wired.com/story/example/", "https://smry.ai/www.wired.com/story/example/"),
    ("unwall", "https://www.wired.com/story/example/", "https://unwall.app/www.wired.com/story/example/"),
    ("archive", "https://www.wired.com/story/example/?id=123", "https://www.wired.com/story/example/?id=123"),
    ("archive", "https://www.wired.com/", "https://www.wired.com/"),
])
def test_transform(name, source, target):
    assert transform(name, source) == target
    assert transform(name, target) == target

def test_combined():
    assert RULES["social-media"] == RULES["twitter"] + RULES["instagram"] + RULES["tiktok"]
