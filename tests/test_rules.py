"""Simulate the generated $urltransform rules against real-world URLs.

The simulator mirrors the documented AdGuard behaviour: value-specific exceptions,
rules applied in lexicographic order, and the result re-matched against the list.
It parses the serialized filter text, so it also catches escaping mistakes. It does
not replace a test in a real AdGuard engine.
"""

import re
import tomllib
from functools import cache
from pathlib import Path

import pytest

from scripts.generate_filters import escape_value, main, outputs

ROOT = Path(__file__).resolve().parents[1]
CONFIG = tomllib.loads((ROOT / "config/redirector.toml").read_text())
FILTERS = [f["name"] for f in CONFIG["filters"]]
SPLIT_SLASH = re.compile(r"(?<!\\)/")


def host_matches(domain_path: str, url: str) -> bool:
    """Approximate `||domain/path^` matching: any subdomain, then a separator or end."""
    return bool(re.match(r"https?://([^/]+\.)?" + re.escape(domain_path) + r"([^\w.%-]|$)", url, re.IGNORECASE))


def selector_matches(selector: str, url: str) -> bool:
    if selector.startswith("/"):
        return re.search(selector[1:-1].replace(r"\/", "/"), url, re.IGNORECASE) is not None
    return host_matches(selector.removeprefix("||").removesuffix("^"), url)


@cache
def parse(name: str) -> tuple[list[tuple[str, str]], list[tuple[str, str]]]:
    rules, exceptions = [], []
    for line in (ROOT / "filters" / f"{name}.txt").read_text().splitlines():
        if line.startswith("!") or not line or "#%#" in line:
            continue  # comments and the search box handoff's JavaScript rule
        selector, value = line.rsplit("$urltransform=", 1)
        if selector.startswith("@@"):
            exceptions.append((selector[2:], value))
        else:
            rules.append((selector, value))
    return sorted(rules, key=lambda r: f"{r[0]}$urltransform={r[1]}"), exceptions


def apply_value(value: str, url: str) -> str:
    assert value.startswith("/^http"), "origin-changing rules must start with /^http"
    empty, pattern, replacement, end = SPLIT_SLASH.split(value)
    assert not empty and not end, value
    assert "(?" not in pattern, "lookarounds and non-capturing groups are not RE2/MV3 safe"
    assert not re.search(r"\\[1-9]", pattern), "backreferences are not RE2/MV3 safe"
    unescape = lambda s: s.replace(r"\$", "$").replace(r"\,", ",").replace(r"\/", "/")  # noqa: E731
    replacement = re.sub(r"\$(\d+)", r"\\g<\1>", unescape(replacement))
    return re.sub(unescape(pattern), replacement, url)


def transform_once(name: str, url: str) -> str:
    """Select rules on the original request, then chain them in lexicographic order."""
    rules, exceptions = parse(name)
    excluded = {value for selector, value in exceptions if selector_matches(selector, url)}
    selected = [value for selector, value in rules if value not in excluded and selector_matches(selector, url)]
    for value in selected:
        url = apply_value(value, url)
    return url


def transform(name: str, url: str) -> str:
    """Re-match the result against the list, like AdGuard does, and fail on loops."""
    seen = [url]
    for _ in range(4):
        url = transform_once(name, url)
        if url == seen[-1]:
            return url
        assert url not in seen, f"redirect loop: {seen + [url]}"
        seen.append(url)
    raise AssertionError(f"no fixed point: {seen}")


# --------------------------------------------------------------- generator


def test_generated_files_are_current():
    assert main(["--check"]) == 0


@pytest.mark.parametrize("path", sorted(p for p in outputs() if p.parent.name == "filters"), ids=lambda p: p.name)
def test_header(path):
    text = outputs()[path]
    assert text.startswith(f"! Title: Reroute Web - {path.stem}\n")
    assert f"! Version: {CONFIG['version']}\n" in text
    assert text.endswith("\n") and "\r" not in text


def test_versions_in_sync():
    pyproject = tomllib.loads((ROOT / "pyproject.toml").read_text())
    assert pyproject["project"]["version"] == CONFIG["version"]


def test_escape_value():
    assert escape_value("a/b$1,c") == r"a\/b\$1\,c"
    assert escape_value(r"a\/b") == r"a\/b"


@pytest.mark.parametrize("name", FILTERS)
def test_every_filter_listed_in_readme(name):
    assert f"filters/{name}.txt" in (ROOT / "README.md").read_text()


def test_combined_filters_mirror_individual_lists():
    for combined, members in {
        "social-media": ("twitter", "instagram", "tiktok"),
        "social-media-fastside": ("twitter-fastside", "instagram-fastside", "tiktok-fastside"),
        "all-in-one": ("twitter", "instagram", "tiktok", "reddit", "archive"),
    }.items():
        rules, exceptions = parse(combined)
        assert rules == sorted(r for m in members for r in parse(m)[0])
        assert sorted(exceptions) == sorted(e for m in members for e in parse(m)[1])


@pytest.mark.parametrize("name", FILTERS)
def test_selectors_are_unique(name):
    """MV3 applies only one rule per selector, so no two rules may share one."""
    selectors = [s for s, _ in parse(name)[0]]
    assert len(selectors) == len(set(selectors))


def test_providers_cover_only_known_routes():
    for platform in CONFIG["platforms"].values():
        route_ids = {r["id"] for r in platform["routes"]} | {"*"}
        for provider in platform["providers"].values():
            assert set(provider["routes"]) <= route_ids


# --------------------------------------------------------------- behaviour

LEGACY = [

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
    ("instagram", "https://www.instagram.com/reel/ABC_1/?igsh=123", "https://imginn.com/p/ABC_1/"),
    ("social-media", "https://www.instagram.com/reel/ABC_1/?igsh=123", "https://imginn.com/p/ABC_1/"),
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
    ("instagram", "https://www.instagram.com/reel/ABC/", "https://imginn.com/p/ABC/"),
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
]

CASES = [
    # Twitter / X: status sub-pages, /i/web/status and new reserved names
    ("twitter", "https://x.com/nasa/status/123/photo/1", "https://xitter.cf/nasa/status/123"),
    ("twitter", "https://x.com/nasa/status/123/analytics?s=20", "https://xitter.cf/nasa/status/123"),
    ("twitter", "https://mobile.twitter.com/i/web/status/123", "https://xitter.cf/i/status/123"),
    ("twitter", "https://x.com/i/status/123", "https://xitter.cf/i/status/123"),
    ("twitter", "https://x.com/i/flow/login", "https://x.com/i/flow/login"),
    ("twitter", "https://x.com/grok", "https://x.com/grok"),
    ("twitter", "https://x.com/communities", "https://x.com/communities"),
    ("twitter", "https://x.com/hashtag/python", "https://x.com/hashtag/python"),
    ("twitter", "https://x.com/search?q=test", "https://x.com/search?q=test"),
    ("twitter", "https://x.com/", "https://x.com/"),
    ("twitter-fastside", "https://x.com/NASA", "https://fastsi.de/shitter/NASA"),
    ("twitter-fastside", "https://twitter.com/nasa/status/123?s=20", "https://fastsi.de/shitter/nasa/status/123"),
    ("twitter-fastside", "https://x.com/i/web/status/123", "https://fastsi.de/shitter/i/status/123"),
    ("twitter-fastside", "https://x.com/settings", "https://x.com/settings"),
    # Instagram: username-scoped posts, /reels/<code>, /tv/, share links
    ("instagram", "https://www.instagram.com/nasa/p/ABC-1/?igsh=1", "https://imginn.com/p/ABC-1/"),
    ("instagram", "https://www.instagram.com/nasa/reel/ABC_1/", "https://imginn.com/p/ABC_1/"),
    ("instagram", "https://www.instagram.com/reels/ABC_1/", "https://imginn.com/p/ABC_1/"),
    ("instagram", "https://www.instagram.com/tv/ABC/", "https://imginn.com/p/ABC/"),
    ("instagram", "https://www.instagram.com/share/p/ABC/", "https://www.instagram.com/share/p/ABC/"),
    ("instagram", "https://www.instagram.com/tv/", "https://www.instagram.com/tv/"),
    ("instagram", "https://www.instagram.com/explore/tags/cats/", "https://www.instagram.com/explore/tags/cats/"),
    ("instagram-fastside", "https://www.instagram.com/nasa/", "https://fastsi.de/kittygram/nasa"),
    ("instagram-fastside", "https://www.instagram.com/reel/ABC_1/?igsh=1", "https://fastsi.de/kittygram/p/ABC_1"),
    ("instagram-fastside", "https://www.instagram.com/accounts/login/", "https://www.instagram.com/accounts/login/"),
    ("social-media-fastside", "https://www.instagram.com/p/ABC/", "https://fastsi.de/kittygram/p/ABC"),
    # TikTok
    ("tiktok-fastside", "https://www.tiktok.com/@khaby.lame/video/7714392424071630094?lang=en", "https://fastsi.de/proxitok/@khaby.lame/video/7714392424071630094"),
    ("tiktok-fastside", "https://www.tiktok.com/@sqovie/photo/7142672942479068462", "https://fastsi.de/proxitok/@sqovie/video/7142672942479068462"),
    ("tiktok-fastside", "https://m.tiktok.com/@khaby.lame", "https://fastsi.de/proxitok/@khaby.lame"),
    ("tiktok-fastside", "https://www.tiktok.com/@/video/7714392424071630094", "https://www.tiktok.com/@/video/7714392424071630094"),
    ("tiktok-fastside", "https://vm.tiktok.com/abc/", "https://vm.tiktok.com/abc/"),
    ("social-media-fastside", "https://x.com/nasa", "https://fastsi.de/shitter/nasa"),
    ("social-media-fastside", "https://www.tiktok.com/@test", "https://fastsi.de/proxitok/@test"),
    # Case-insensitive selectors, as in AdGuard
    ("twitter", "https://x.com/Settings", "https://x.com/Settings"),
    ("social-media", "https://x.com/login", "https://x.com/login"),
    ("twitter", "https://x.com/i/web/status/123/photo/1", "https://xitter.cf/i/status/123"),
    ("reddit", "https://www.reddit.com/LOGIN", "https://www.reddit.com/LOGIN"),
    ("reddit", "https://www.reddit.com/u/test/s/AbC", "https://www.reddit.com/u/test/s/AbC"),
    ("reddit", "https://www.reddit.com/user/test/s/AbC", "https://www.reddit.com/user/test/s/AbC"),
    ("reddit", "https://www.reddit.com/gallery/abc?new_reddit=true", "https://www.reddit.com/gallery/abc?new_reddit=true"),
    # Reddit: gallery loop fix, extra hosts, Old Reddit Redirect exclusions, opt-out
    ("reddit", "https://www.reddit.com/gallery/abc123", "https://old.reddit.com/comments/abc123"),
    ("reddit", "https://np.reddit.com/r/python/", "https://old.reddit.com/r/python/"),
    ("reddit", "https://sh.reddit.com/r/python/comments/abc/x/", "https://old.reddit.com/r/python/comments/abc/x/"),
    ("reddit", "https://www.reddit.com/", "https://old.reddit.com/"),
    ("reddit", "https://www.reddit.com/mod/python/queue", "https://www.reddit.com/mod/python/queue"),
    ("reddit", "https://www.reddit.com/notifications", "https://www.reddit.com/notifications"),
    ("reddit", "https://www.reddit.com/message/compose/?to=x", "https://www.reddit.com/message/compose/?to=x"),
    ("reddit", "https://www.reddit.com/message/inbox/", "https://old.reddit.com/message/inbox/"),
    ("reddit", "https://www.reddit.com/answers/", "https://www.reddit.com/answers/"),
    ("reddit", "https://www.reddit.com/r/python/?new_reddit=true", "https://www.reddit.com/r/python/?new_reddit=true"),
    ("reddit", "https://www.reddit.com/r/python/?new_reddit=truely", "https://old.reddit.com/r/python/?new_reddit=truely"),
    ("reddit", "https://www.reddit.com/user/test/", "https://old.reddit.com/user/test/"),
    ("reddit-redlib", "https://www.reddit.com/r/python/comments/abc/x/?sort=new", "https://fastsi.de/libreddit/r/python/comments/abc/x/?sort=new"),
    ("reddit-redlib", "https://www.reddit.com/gallery/abc123", "https://fastsi.de/libreddit/comments/abc123"),
    ("reddit-redlib", "https://www.reddit.com/login/", "https://www.reddit.com/login/"),
    ("reddit-redlib", "https://old.reddit.com/r/python/", "https://old.reddit.com/r/python/"),
    ("reddit-redlib", "https://www.reddit.com/r/test/s/AbCd123/", "https://www.reddit.com/r/test/s/AbCd123/"),
    # Articles: archive.ph mirror
    ("archive-ph", "https://www.nytimes.com/2026/12/11/example.html?utm_source=x", "https://archive.ph/timegate/https://www.nytimes.com/2026/12/11/example.html"),
    ("archive-ph", "https://www.ft.com/content/12345678-1234-1234-1234-123456789abc", "https://archive.ph/timegate/https://www.ft.com/content/12345678-1234-1234-1234-123456789abc"),
    ("archive-ph", "https://www.wired.com/story/example/?id=1", "https://www.wired.com/story/example/?id=1"),
    ("archive-ph", "https://www.wired.com/", "https://www.wired.com/"),
    # All-in-one: every stable platform with its primary provider
    ("all-in-one", "https://x.com/nasa/status/123?s=20", "https://xitter.cf/nasa/status/123"),
    ("all-in-one", "https://www.instagram.com/p/ABC/", "https://imginn.com/p/ABC/"),
    ("all-in-one", "https://www.tiktok.com/@test", "https://exporttok.com/tiktok/account/test"),
    ("all-in-one", "https://www.reddit.com/r/python/", "https://old.reddit.com/r/python/"),
    ("all-in-one", "https://www.nytimes.com/2026/12/11/example.html", "https://archive.is/timegate/https://www.nytimes.com/2026/12/11/example.html"),
    ("all-in-one", "https://x.com/login", "https://x.com/login"),
    ("all-in-one", "https://www.reddit.com/login/", "https://www.reddit.com/login/"),
]


@pytest.mark.parametrize(("name", "source", "target"), LEGACY + CASES)
def test_transform(name, source, target):
    assert transform(name, source) == target
    assert transform(name, target) == target


def test_every_filter_has_cases():
    covered = {name for name, *_ in LEGACY + CASES}
    assert covered >= set(FILTERS)
