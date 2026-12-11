import json
import re
from pathlib import Path

import pytest

from scripts.generate_filters import render

ROOT = Path(__file__).resolve().parents[1]
RULES = json.loads((ROOT / "config/rules.json").read_text())

def transform(name, url):
    lines = (ROOT / "filters" / f"{name}.txt").read_text().splitlines()
    excluded = set()
    for line in lines:
        if line.startswith("@@"):
            selector, payload = line.removeprefix("@@").rsplit("$urltransform=", 1)
            if selector.startswith("/"):
                matches = re.search(selector[1:-1], url)
            else:
                path = selector.removeprefix("||").removesuffix("^")
                matches = re.match(r"https?://([^/]+\.)?" + re.escape(path) + r"($|[^\w.%-])", url)
            if matches:
                excluded.add(payload)
    for line in lines:
        if not line.startswith(("||", "/")):
            continue
        selector, payload = line.rsplit("$urltransform=", 1)
        if selector.startswith("/") and not re.search(selector[1:-1], url):
            continue
        if selector.startswith("||") and not re.match(
            r"https?://([^/]+\\.)?" + re.escape(selector[2:-1]) + r"(?=[:/?#]|$)", url
        ):
            continue
        assert payload.startswith("/^http"), "Origin-changing rule must begin with /^http"
        if payload in excluded:
            continue
        empty, pattern, replacement, end = re.split(r"(?<!\\)/", payload)
        assert not empty and not end
        pattern = pattern.replace(r"\$", "$").replace(r"\,", ",")
        replacement = replacement.replace(r"\$", "$").replace(r"\,", ",")
        assert "(?" not in pattern
        replacement = replacement.replace(r"\/", "/")
        replacement = re.sub(r"\$(\d+)", r"\\g<\1>", replacement)
        url = re.sub(pattern, replacement, url)
    return url

@pytest.mark.parametrize("name", RULES)
def test_generated(name):
    assert (ROOT / "filters" / f"{name}.txt").read_text() == render(name, RULES[name])

@pytest.mark.parametrize(("name", "source", "target"), [
    ("instagram", "https://www.instagram.com/share/", "https://www.instagram.com/share/"),
    ("instagram", "https://www.instagram.com/challenge/", "https://www.instagram.com/challenge/"),
    ("instagram", "https://www.instagram.com/api/", "https://www.instagram.com/api/"),
    ("instagram", "https://www.instagram.com/graphql/", "https://www.instagram.com/graphql/"),
    ("social-media", "https://www.instagram.com/share/", "https://www.instagram.com/share/"),
    ("social-media", "https://www.instagram.com/challenge/", "https://www.instagram.com/challenge/"),
    ("social-media", "https://www.instagram.com/api/", "https://www.instagram.com/api/"),
    ("social-media", "https://www.instagram.com/graphql/", "https://www.instagram.com/graphql/"),
    ("tiktok", "https://m.tiktok.com/@test/video/123?x=y", "https://exporttok.com/tiktok/viewer/@test/123"),
    ("tiktok", "https://www.tiktok.com/@test/photo/123", "https://exporttok.com/tiktok/viewer/@test/123"),
    ("tiktok", "https://www.tiktok.com/@test", "https://exporttok.com/tiktok/account/test"),
    ("tiktok", "https://www.tiktok.com/@/video/123", "https://exporttok.com/tiktok/viewer/@/123"),
    ("tiktok", "https://www.tiktok.com/@test/live", "https://www.tiktok.com/@test/live"),
    ("tiktok", "https://vm.tiktok.com/test/", "https://vm.tiktok.com/test/"),
    ("social-media", "https://m.tiktok.com/@test/video/123?x=y", "https://exporttok.com/tiktok/viewer/@test/123"),
    ("social-media", "https://www.tiktok.com/@test/photo/123", "https://exporttok.com/tiktok/viewer/@test/123"),
    ("social-media", "https://www.tiktok.com/@test", "https://exporttok.com/tiktok/account/test"),
    ("social-media", "https://www.tiktok.com/@/video/123", "https://exporttok.com/tiktok/viewer/@/123"),
    ("social-media", "https://www.tiktok.com/@test/live", "https://www.tiktok.com/@test/live"),
    ("social-media", "https://vm.tiktok.com/test/", "https://vm.tiktok.com/test/"),
    ("reddit", "https://www.reddit.com/api/vote", "https://www.reddit.com/api/vote"),
    ("reddit", "https://www.reddit.com/v1/api/authorize?client_id=test", "https://www.reddit.com/v1/api/authorize?client_id=test"),
    ("reddit", "https://www.reddit.com/login/", "https://www.reddit.com/login/"),
    ("reddit", "https://www.reddit.com/register/", "https://www.reddit.com/register/"),
    ("reddit", "https://www.reddit.com/media?url=test", "https://www.reddit.com/media?url=test"),
    ("reddit", "https://www.reddit.com/poll/123", "https://www.reddit.com/poll/123"),
    ("reddit", "https://www.reddit.com/chat/", "https://www.reddit.com/chat/"),
    ("reddit", "https://www.reddit.com/r/test/s/AbCd123/", "https://www.reddit.com/r/test/s/AbCd123/"),
    ("reddit", "https://reddit.com/r/test/comments/abc/title/?sort=new", "https://old.reddit.com/r/test/comments/abc/title/?sort=new"),
    ("reddit", "https://oauth.reddit.com/api/vote", "https://oauth.reddit.com/api/vote"),
    ("archive", "https://www1.folha.uol.com.br/mercado/2026/12/example.shtml?utm_source=test&source=chatgpt.com", "https://archive.is/timegate/https://www1.folha.uol.com.br/mercado/2026/12/example.shtml"),
    ("archive", "https://www1.folha.uol.com.br/mercado/2026/12/example.shtml?unknown=123", "https://www1.folha.uol.com.br/mercado/2026/12/example.shtml?unknown=123"),
    ("archive", "https://oglobo.globo.com/economia/noticia/2026/12/11/example.ghtml?utm_source=test&source=chatgpt.com", "https://archive.is/timegate/https://oglobo.globo.com/economia/noticia/2026/12/11/example.ghtml"),
    ("archive", "https://oglobo.globo.com/economia/noticia/2026/12/11/example.ghtml?unknown=123", "https://oglobo.globo.com/economia/noticia/2026/12/11/example.ghtml?unknown=123"),
    ("archive", "https://valor.globo.com/financas/noticia/2026/12/11/example.ghtml?utm_source=test&source=chatgpt.com", "https://archive.is/timegate/https://valor.globo.com/financas/noticia/2026/12/11/example.ghtml"),
    ("archive", "https://valor.globo.com/financas/noticia/2026/12/11/example.ghtml?unknown=123", "https://valor.globo.com/financas/noticia/2026/12/11/example.ghtml?unknown=123"),
    ("archive", "https://www.nytimes.com/2026/12/11/example.html?utm_source=test&source=chatgpt.com", "https://archive.is/timegate/https://www.nytimes.com/2026/12/11/example.html"),
    ("archive", "https://www.nytimes.com/2026/12/11/example.html?unknown=123", "https://www.nytimes.com/2026/12/11/example.html?unknown=123"),
    ("archive", "https://www.bloomberg.com/news/articles/2026-12-11/example?utm_source=test&source=chatgpt.com", "https://archive.is/timegate/https://www.bloomberg.com/news/articles/2026-12-11/example"),
    ("archive", "https://www.bloomberg.com/news/articles/2026-12-11/example?unknown=123", "https://www.bloomberg.com/news/articles/2026-12-11/example?unknown=123"),
    ("archive", "https://www.ft.com/content/12345678-1234-1234-1234-123456789abc?utm_source=test&source=chatgpt.com", "https://archive.is/timegate/https://www.ft.com/content/12345678-1234-1234-1234-123456789abc"),
    ("archive", "https://www.ft.com/content/12345678-1234-1234-1234-123456789abc?unknown=123", "https://www.ft.com/content/12345678-1234-1234-1234-123456789abc?unknown=123"),
    ("archive", "https://www.economist.com/finance/2026/12/11/example?utm_source=test&source=chatgpt.com", "https://archive.is/timegate/https://www.economist.com/finance/2026/12/11/example"),
    ("archive", "https://www.economist.com/finance/2026/12/11/example?unknown=123", "https://www.economist.com/finance/2026/12/11/example?unknown=123"),
    ("archive", "https://www.wired.com/story/example/?utm_source=test&source=chatgpt.com", "https://archive.is/timegate/https://www.wired.com/story/example/"),
    ("archive", "https://www.wired.com/story/example/?unknown=123", "https://www.wired.com/story/example/?unknown=123"),
    ("archive", "https://www.theatlantic.com/technology/archive/2026/12/example/123456/?utm_source=test&source=chatgpt.com", "https://archive.is/timegate/https://www.theatlantic.com/technology/archive/2026/12/example/123456/"),
    ("archive", "https://www.theatlantic.com/technology/archive/2026/12/example/123456/?unknown=123", "https://www.theatlantic.com/technology/archive/2026/12/example/123456/?unknown=123"),
    ("archive", "https://www.scientificamerican.com/article/example/?utm_source=test&source=chatgpt.com", "https://archive.is/timegate/https://www.scientificamerican.com/article/example/"),
    ("archive", "https://www.scientificamerican.com/article/example/?unknown=123", "https://www.scientificamerican.com/article/example/?unknown=123"),
    ("archive", "https://hbr.org/2026/12/example?utm_source=test&source=chatgpt.com", "https://archive.is/timegate/https://hbr.org/2026/12/example"),
    ("archive", "https://hbr.org/2026/12/example?unknown=123", "https://hbr.org/2026/12/example?unknown=123"),
    ("archive", "https://www.washingtonpost.com/technology/2026/12/11/example/?utm_source=test&source=chatgpt.com", "https://archive.is/timegate/https://www.washingtonpost.com/technology/2026/12/11/example/"),
    ("archive", "https://www.washingtonpost.com/technology/2026/12/11/example/?unknown=123", "https://www.washingtonpost.com/technology/2026/12/11/example/?unknown=123"),
    ("archive", "https://www.telegraph.co.uk/news/2026/12/11/example/?utm_source=test&source=chatgpt.com", "https://archive.is/timegate/https://www.telegraph.co.uk/news/2026/12/11/example/"),
    ("archive", "https://www.telegraph.co.uk/news/2026/12/11/example/?unknown=123", "https://www.telegraph.co.uk/news/2026/12/11/example/?unknown=123"),
    ("archive", "https://fortune.com/2026/12/11/example/?utm_source=test&source=chatgpt.com", "https://archive.is/timegate/https://fortune.com/2026/12/11/example/"),
    ("archive", "https://fortune.com/2026/12/11/example/?unknown=123", "https://fortune.com/2026/12/11/example/?unknown=123"),
    ("smry", "https://www1.folha.uol.com.br/mercado/2026/12/example.shtml?utm_source=test&source=chatgpt.com", "https://smry.ai/www1.folha.uol.com.br/mercado/2026/12/example.shtml"),
    ("smry", "https://www1.folha.uol.com.br/mercado/2026/12/example.shtml?unknown=123", "https://www1.folha.uol.com.br/mercado/2026/12/example.shtml?unknown=123"),
    ("smry", "https://oglobo.globo.com/economia/noticia/2026/12/11/example.ghtml?utm_source=test&source=chatgpt.com", "https://smry.ai/oglobo.globo.com/economia/noticia/2026/12/11/example.ghtml"),
    ("smry", "https://oglobo.globo.com/economia/noticia/2026/12/11/example.ghtml?unknown=123", "https://oglobo.globo.com/economia/noticia/2026/12/11/example.ghtml?unknown=123"),
    ("smry", "https://valor.globo.com/financas/noticia/2026/12/11/example.ghtml?utm_source=test&source=chatgpt.com", "https://smry.ai/valor.globo.com/financas/noticia/2026/12/11/example.ghtml"),
    ("smry", "https://valor.globo.com/financas/noticia/2026/12/11/example.ghtml?unknown=123", "https://valor.globo.com/financas/noticia/2026/12/11/example.ghtml?unknown=123"),
    ("smry", "https://www.nytimes.com/2026/12/11/example.html?utm_source=test&source=chatgpt.com", "https://smry.ai/www.nytimes.com/2026/12/11/example.html"),
    ("smry", "https://www.nytimes.com/2026/12/11/example.html?unknown=123", "https://www.nytimes.com/2026/12/11/example.html?unknown=123"),
    ("smry", "https://www.bloomberg.com/news/articles/2026-12-11/example?utm_source=test&source=chatgpt.com", "https://smry.ai/www.bloomberg.com/news/articles/2026-12-11/example"),
    ("smry", "https://www.bloomberg.com/news/articles/2026-12-11/example?unknown=123", "https://www.bloomberg.com/news/articles/2026-12-11/example?unknown=123"),
    ("smry", "https://www.ft.com/content/12345678-1234-1234-1234-123456789abc?utm_source=test&source=chatgpt.com", "https://smry.ai/www.ft.com/content/12345678-1234-1234-1234-123456789abc"),
    ("smry", "https://www.ft.com/content/12345678-1234-1234-1234-123456789abc?unknown=123", "https://www.ft.com/content/12345678-1234-1234-1234-123456789abc?unknown=123"),
    ("smry", "https://www.economist.com/finance/2026/12/11/example?utm_source=test&source=chatgpt.com", "https://smry.ai/www.economist.com/finance/2026/12/11/example"),
    ("smry", "https://www.economist.com/finance/2026/12/11/example?unknown=123", "https://www.economist.com/finance/2026/12/11/example?unknown=123"),
    ("smry", "https://www.wired.com/story/example/?utm_source=test&source=chatgpt.com", "https://smry.ai/www.wired.com/story/example/"),
    ("smry", "https://www.wired.com/story/example/?unknown=123", "https://www.wired.com/story/example/?unknown=123"),
    ("smry", "https://www.theatlantic.com/technology/archive/2026/12/example/123456/?utm_source=test&source=chatgpt.com", "https://smry.ai/www.theatlantic.com/technology/archive/2026/12/example/123456/"),
    ("smry", "https://www.theatlantic.com/technology/archive/2026/12/example/123456/?unknown=123", "https://www.theatlantic.com/technology/archive/2026/12/example/123456/?unknown=123"),
    ("smry", "https://www.scientificamerican.com/article/example/?utm_source=test&source=chatgpt.com", "https://smry.ai/www.scientificamerican.com/article/example/"),
    ("smry", "https://www.scientificamerican.com/article/example/?unknown=123", "https://www.scientificamerican.com/article/example/?unknown=123"),
    ("smry", "https://hbr.org/2026/12/example?utm_source=test&source=chatgpt.com", "https://smry.ai/hbr.org/2026/12/example"),
    ("smry", "https://hbr.org/2026/12/example?unknown=123", "https://hbr.org/2026/12/example?unknown=123"),
    ("smry", "https://www.washingtonpost.com/technology/2026/12/11/example/?utm_source=test&source=chatgpt.com", "https://smry.ai/www.washingtonpost.com/technology/2026/12/11/example/"),
    ("smry", "https://www.washingtonpost.com/technology/2026/12/11/example/?unknown=123", "https://www.washingtonpost.com/technology/2026/12/11/example/?unknown=123"),
    ("smry", "https://www.telegraph.co.uk/news/2026/12/11/example/?utm_source=test&source=chatgpt.com", "https://smry.ai/www.telegraph.co.uk/news/2026/12/11/example/"),
    ("smry", "https://www.telegraph.co.uk/news/2026/12/11/example/?unknown=123", "https://www.telegraph.co.uk/news/2026/12/11/example/?unknown=123"),
    ("smry", "https://fortune.com/2026/12/11/example/?utm_source=test&source=chatgpt.com", "https://smry.ai/fortune.com/2026/12/11/example/"),
    ("smry", "https://fortune.com/2026/12/11/example/?unknown=123", "https://fortune.com/2026/12/11/example/?unknown=123"),
    ("unwall", "https://www1.folha.uol.com.br/mercado/2026/12/example.shtml?utm_source=test&source=chatgpt.com", "https://unwall.app/www1.folha.uol.com.br/mercado/2026/12/example.shtml"),
    ("unwall", "https://www1.folha.uol.com.br/mercado/2026/12/example.shtml?unknown=123", "https://www1.folha.uol.com.br/mercado/2026/12/example.shtml?unknown=123"),
    ("unwall", "https://oglobo.globo.com/economia/noticia/2026/12/11/example.ghtml?utm_source=test&source=chatgpt.com", "https://unwall.app/oglobo.globo.com/economia/noticia/2026/12/11/example.ghtml"),
    ("unwall", "https://oglobo.globo.com/economia/noticia/2026/12/11/example.ghtml?unknown=123", "https://oglobo.globo.com/economia/noticia/2026/12/11/example.ghtml?unknown=123"),
    ("unwall", "https://valor.globo.com/financas/noticia/2026/12/11/example.ghtml?utm_source=test&source=chatgpt.com", "https://unwall.app/valor.globo.com/financas/noticia/2026/12/11/example.ghtml"),
    ("unwall", "https://valor.globo.com/financas/noticia/2026/12/11/example.ghtml?unknown=123", "https://valor.globo.com/financas/noticia/2026/12/11/example.ghtml?unknown=123"),
    ("unwall", "https://www.nytimes.com/2026/12/11/example.html?utm_source=test&source=chatgpt.com", "https://unwall.app/www.nytimes.com/2026/12/11/example.html"),
    ("unwall", "https://www.nytimes.com/2026/12/11/example.html?unknown=123", "https://www.nytimes.com/2026/12/11/example.html?unknown=123"),
    ("unwall", "https://www.bloomberg.com/news/articles/2026-12-11/example?utm_source=test&source=chatgpt.com", "https://unwall.app/www.bloomberg.com/news/articles/2026-12-11/example"),
    ("unwall", "https://www.bloomberg.com/news/articles/2026-12-11/example?unknown=123", "https://www.bloomberg.com/news/articles/2026-12-11/example?unknown=123"),
    ("unwall", "https://www.ft.com/content/12345678-1234-1234-1234-123456789abc?utm_source=test&source=chatgpt.com", "https://unwall.app/www.ft.com/content/12345678-1234-1234-1234-123456789abc"),
    ("unwall", "https://www.ft.com/content/12345678-1234-1234-1234-123456789abc?unknown=123", "https://www.ft.com/content/12345678-1234-1234-1234-123456789abc?unknown=123"),
    ("unwall", "https://www.economist.com/finance/2026/12/11/example?utm_source=test&source=chatgpt.com", "https://unwall.app/www.economist.com/finance/2026/12/11/example"),
    ("unwall", "https://www.economist.com/finance/2026/12/11/example?unknown=123", "https://www.economist.com/finance/2026/12/11/example?unknown=123"),
    ("unwall", "https://www.wired.com/story/example/?utm_source=test&source=chatgpt.com", "https://unwall.app/www.wired.com/story/example/"),
    ("unwall", "https://www.wired.com/story/example/?unknown=123", "https://www.wired.com/story/example/?unknown=123"),
    ("unwall", "https://www.theatlantic.com/technology/archive/2026/12/example/123456/?utm_source=test&source=chatgpt.com", "https://unwall.app/www.theatlantic.com/technology/archive/2026/12/example/123456/"),
    ("unwall", "https://www.theatlantic.com/technology/archive/2026/12/example/123456/?unknown=123", "https://www.theatlantic.com/technology/archive/2026/12/example/123456/?unknown=123"),
    ("unwall", "https://www.scientificamerican.com/article/example/?utm_source=test&source=chatgpt.com", "https://unwall.app/www.scientificamerican.com/article/example/"),
    ("unwall", "https://www.scientificamerican.com/article/example/?unknown=123", "https://www.scientificamerican.com/article/example/?unknown=123"),
    ("unwall", "https://hbr.org/2026/12/example?utm_source=test&source=chatgpt.com", "https://unwall.app/hbr.org/2026/12/example"),
    ("unwall", "https://hbr.org/2026/12/example?unknown=123", "https://hbr.org/2026/12/example?unknown=123"),
    ("unwall", "https://www.washingtonpost.com/technology/2026/12/11/example/?utm_source=test&source=chatgpt.com", "https://unwall.app/www.washingtonpost.com/technology/2026/12/11/example/"),
    ("unwall", "https://www.washingtonpost.com/technology/2026/12/11/example/?unknown=123", "https://www.washingtonpost.com/technology/2026/12/11/example/?unknown=123"),
    ("unwall", "https://www.telegraph.co.uk/news/2026/12/11/example/?utm_source=test&source=chatgpt.com", "https://unwall.app/www.telegraph.co.uk/news/2026/12/11/example/"),
    ("unwall", "https://www.telegraph.co.uk/news/2026/12/11/example/?unknown=123", "https://www.telegraph.co.uk/news/2026/12/11/example/?unknown=123"),
    ("unwall", "https://fortune.com/2026/12/11/example/?utm_source=test&source=chatgpt.com", "https://unwall.app/fortune.com/2026/12/11/example/"),
    ("unwall", "https://fortune.com/2026/12/11/example/?unknown=123", "https://fortune.com/2026/12/11/example/?unknown=123"),
    ("archive", "http://www.wired.com/story/example/", "https://archive.is/timegate/http://www.wired.com/story/example/"),
    ("instagram", "https://instagram.com/nasa", "https://imginn.com/nasa/"),
    ("social-media", "https://instagram.com/nasa", "https://imginn.com/nasa/"),
    ("instagram", "https://www.instagram.com/nasa/?igsh=123", "https://imginn.com/nasa/"),
    ("social-media", "https://www.instagram.com/nasa/?igsh=123", "https://imginn.com/nasa/"),
    ("instagram", "https://m.instagram.com/nasa/", "https://imginn.com/nasa/"),
    ("social-media", "https://m.instagram.com/nasa/", "https://imginn.com/nasa/"),
    ("instagram", "https://instagram.com/p/ABC-1/?igsh=123", "https://imginn.com/p/ABC-1/"),
    ("social-media", "https://instagram.com/p/ABC-1/?igsh=123", "https://imginn.com/p/ABC-1/"),
    ("instagram", "https://www.instagram.com/reel/ABC_1/?igsh=123", "https://imginn.com/reel/ABC_1/"),
    ("social-media", "https://www.instagram.com/reel/ABC_1/?igsh=123", "https://imginn.com/reel/ABC_1/"),
    ("instagram", "https://www.instagram.com/p/?igsh=123", "https://www.instagram.com/p/?igsh=123"),
    ("social-media", "https://www.instagram.com/p/?igsh=123", "https://www.instagram.com/p/?igsh=123"),
    ("instagram", "https://www.instagram.com/reel?igsh=123", "https://www.instagram.com/reel?igsh=123"),
    ("social-media", "https://www.instagram.com/reel?igsh=123", "https://www.instagram.com/reel?igsh=123"),
    ("instagram", "https://www.instagram.com/accounts/login/", "https://www.instagram.com/accounts/login/"),
    ("social-media", "https://www.instagram.com/accounts/login/", "https://www.instagram.com/accounts/login/"),
    ("instagram", "https://www.instagram.com/direct/", "https://www.instagram.com/direct/"),
    ("social-media", "https://www.instagram.com/direct/", "https://www.instagram.com/direct/"),
    ("instagram", "https://www.instagram.com/reels/", "https://www.instagram.com/reels/"),
    ("social-media", "https://www.instagram.com/reels/", "https://www.instagram.com/reels/"),
    ("instagram", "https://www.instagram.com/stories/", "https://www.instagram.com/stories/"),
    ("social-media", "https://www.instagram.com/stories/", "https://www.instagram.com/stories/"),
    ("instagram", "https://www.instagram.com/", "https://www.instagram.com/"),
    ("social-media", "https://www.instagram.com/", "https://www.instagram.com/"),
    ("instagram", "https://www.instagram.com/share/reel/ABC/", "https://www.instagram.com/share/reel/ABC/"),
    ("social-media", "https://www.instagram.com/share/reel/ABC/", "https://www.instagram.com/share/reel/ABC/"),
    ("social-media", "https://x.com/nasa/status/123?s=20", "https://xitter.cf/nasa/status/123"),
    ("social-media", "https://twitter.com/nasa", "https://xitter.cf/nasa"),
    ("twitter", "https://x.com/NASA", "https://xitter.cf/NASA"),
    ("twitter", "https://x.com/settings", "https://x.com/settings"),
    ("instagram", "https://www.instagram.com/reel/ABC/", "https://imginn.com/reel/ABC/"),
    ("instagram", "https://www.instagram.com/p/", "https://www.instagram.com/p/"),
    ("instagram", "https://www.instagram.com/reel/", "https://www.instagram.com/reel/"),
    ("social-media", "https://www.instagram.com/p/ABC/", "https://imginn.com/p/ABC/"),
    ("archive", "https://www.wired.com/story/example/?utm_source=a&source=chatgpt.com", "https://archive.is/timegate/https://www.wired.com/story/example/"),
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


def test_instagram_single_transform():
    assert len(RULES["instagram"]) == 1
    assert sum(row[0] == "instagram.com" for row in RULES["social-media"]) == 1


def test_tiktok_disjoint_selectors():
    for name in ("tiktok", "social-media"):
        rows = [row for row in RULES[name] if row[0] == "tiktok.com"]
        assert len(rows) == 2
        assert all(len(row) == 4 and row[3] == f"/{row[1]}/" for row in rows)
