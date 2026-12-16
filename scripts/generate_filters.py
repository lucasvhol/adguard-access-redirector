"""Generate AdGuard lists, userscripts and uBlock Origin lists from config/redirector.toml.

Usage:
    python scripts/generate_filters.py           # write filters/, userscripts/ and ubo/
    python scripts/generate_filters.py --check   # exit 1 if any generated file is stale
"""

from __future__ import annotations

import argparse
import json
import re
import sys
import tomllib
from collections.abc import Iterator
from dataclasses import dataclass
from functools import cache
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CONFIG = ROOT / "config" / "redirector.toml"
OUT = ROOT / "filters"
USERSCRIPTS = ROOT / "userscripts"
UBO = ROOT / "ubo"
UBO_RESOURCES = UBO / "reroute-web.resources.js"
UBO_SCRIPTLET = "reroute-web.js"
ENGINE = ROOT / "scripts" / "redirect_engine.js"
HOMEPAGE = "https://github.com/lucasvhol/reroute-web"
RAW = "https://raw.githubusercontent.com/lucasvhol/reroute-web/main"

_UNESCAPED_SLASH = re.compile(r"(?<!\\)/")


@dataclass(frozen=True, slots=True)
class Rule:
    """One urltransform rule plus the value-specific exceptions that guard it."""

    selector: str
    value: str
    exceptions: tuple[str, ...]
    pattern: str = ""
    replacement: str = ""
    fallbacks: tuple[str, ...] = ()

    def lines(self) -> Iterator[str]:
        yield f"{self.selector}$urltransform={self.value}"
        for selector in self.exceptions:
            yield f"@@{selector}$urltransform={self.value}"


@cache
def load_config() -> dict:
    return tomllib.loads(CONFIG.read_text(encoding="utf-8"))


def escape_slashes(text: str) -> str:
    return _UNESCAPED_SLASH.sub(r"\/", text)


def escape_value(text: str) -> str:
    """Escape a pattern or replacement for use inside a $urltransform value."""
    return escape_slashes(text).replace("$", r"\$").replace(",", r"\,")


def regex_selector(pattern: str) -> str:
    return f"/{escape_slashes(pattern)}/"


def expand_pattern(platform: dict, route: dict, host: str) -> str:
    if "template" in platform:
        pattern = platform["template"].replace("<path>", route["path"])
        pattern = pattern.replace("<tracking>", platform["tracking"])
    else:
        pattern = route["pattern"]
    return pattern.replace("<host>", re.escape(host))


def route_replacement(provider: dict, route_id: str) -> str | None:
    return provider["routes"].get(route_id, provider["routes"].get("*"))


def build_rules(platform_id: str, provider_id: str) -> Iterator[Rule]:
    platform = load_config()["platforms"][platform_id]
    providers = platform["providers"]
    provider = providers[provider_id]
    for route in platform["routes"]:
        replacement = route_replacement(provider, route["id"])
        if replacement is None:
            continue  # provider cannot serve this route; leave the original page alone
        # Backups that cannot serve this route are skipped for it.
        fallbacks = tuple(
            backup
            for fallback_id in provider.get("fallbacks", ())
            if (backup := route_replacement(providers[fallback_id], route["id"])) is not None
        )
        for host in route["hosts"]:
            pattern = expand_pattern(platform, route, host)
            assert pattern.startswith("^http"), f"{route['id']}: origin change needs ^http"
            value = f"/{escape_value(pattern)}/{escape_value(replacement)}/"
            selector = regex_selector(pattern) if platform.get("regex_selector") else f"||{host}^"
            exceptions = tuple(
                [f"||{host}/{segment}^" for segment in route.get("reserved", ())]
                + [regex_selector(p) for p in route.get("reserved_patterns", ())]
            )
            yield Rule(selector, value, exceptions, pattern, replacement, fallbacks)


def describe(parts: list[list[str]]) -> str:
    platforms = load_config()["platforms"]
    return "; ".join(
        f"{platforms[p]['title']} to {platforms[p]['providers'][v]['name']}" for p, v in parts
    )


def render(filter_def: dict) -> str:
    config = load_config()
    header = [
        f"! Title: Reroute Web - {filter_def['name']}",
        f"! Description: Redirects {describe(filter_def['parts'])}.",
        f"! Version: {config['version']}",
        "! Expires: 1 day",
        f"! Homepage: {HOMEPAGE}",
        "! License: MIT",
        "! Trusted filter required. See README.",
    ]
    body = [
        line
        for platform_id, provider_id in filter_def["parts"]
        for rule in build_rules(platform_id, provider_id)
        for line in rule.lines()
    ]
    return "\n".join(header + body) + "\n"


def selector_regex(selector: str) -> str:
    """JS regex source equivalent to an AdGuard `||domain/path^` or `/regex/` selector."""
    if selector.startswith("/"):
        return selector[1:-1].replace(r"\/", "/")
    domain_path = selector.removeprefix("||").removesuffix("^")
    return r"^https?://([^/]+\.)?" + re.escape(domain_path) + r"([^\w.%-]|$)"


def filter_rules(filter_def: dict) -> list[Rule]:
    """The filter's rules in AdGuard's lexicographic order."""
    rules = [
        rule
        for platform_id, provider_id in filter_def["parts"]
        for rule in build_rules(platform_id, provider_id)
    ]
    return sorted(rules, key=lambda rule: next(rule.lines()))


def script_rules(filter_def: dict) -> list[dict]:
    """The filter's rules as plain JS regex sources, each with its ordered replacement candidates."""
    return [
        {
            "select": selector_regex(rule.selector),
            "except": [selector_regex(e) for e in rule.exceptions],
            "pattern": rule.pattern,
            "replace": [rule.replacement, *rule.fallbacks],
        }
        for rule in filter_rules(filter_def)
    ]


def provider_hosts(filter_def: dict) -> list[str]:
    """Every host a script may probe for this filter, primary providers first."""
    replacements = [r for rule in filter_rules(filter_def) for r in (rule.replacement, *rule.fallbacks)]
    return list(dict.fromkeys(re.match(r"https://([^/]+)/", r).group(1) for r in replacements))


def has_fallbacks(filter_def: dict) -> bool:
    return any(rule.fallbacks for rule in filter_rules(filter_def))


def source_hosts(filter_def: dict) -> list[str]:
    platforms = load_config()["platforms"]
    return list(
        dict.fromkeys(
            host
            for platform_id, _ in filter_def["parts"]
            for route in platforms[platform_id]["routes"]
            for host in route["hosts"]
        )
    )


def describe_fallbacks(filter_def: dict) -> str:
    platforms = load_config()["platforms"]
    names = [
        platforms[p]["providers"][f]["name"]
        for p, v in filter_def["parts"]
        for f in platforms[p]["providers"][v].get("fallbacks", ())
    ]
    return f" Backups: {', '.join(dict.fromkeys(names))}." if names else ""


def match_patterns(filter_def: dict) -> list[str]:
    # "*." in a match pattern also matches the bare domain.
    return [f"*://*.{host}/*" for host in source_hosts(filter_def)]


def render_userscript(filter_def: dict) -> str:
    config = load_config()
    name = filter_def["name"]
    url = f"{RAW}/userscripts/{name}.user.js"
    if has_fallbacks(filter_def):
        # The cross-origin request API reads a provider's status code despite the page's CSP.
        grants = ["GM.xmlHttpRequest", "GM_xmlhttpRequest"]
        connects = provider_hosts(filter_def)
    else:
        grants, connects = ["none"], []
    header = [
        "// ==UserScript==",
        f"// @name         Reroute Web - {name}",
        # Kept from the old repository name: managers identify installed scripts by name and namespace.
        "// @namespace    https://github.com/lucasvhol/adguard-access-redirector",
        f"// @version      {config['version']}",
        f"// @description  Redirects {describe(filter_def['parts'])}.{describe_fallbacks(filter_def)}",
        f"// @homepageURL  {HOMEPAGE}",
        f"// @supportURL   {HOMEPAGE}/issues",
        f"// @updateURL    {url}",
        f"// @downloadURL  {url}",
        f"// @icon         {RAW}/assets/icon.svg",
        "// @license      MIT",
        "// @run-at       document-start",
        "// @noframes",
        *[f"// @grant        {grant}" for grant in grants],
        "// @inject-into  auto",
        *[f"// @match        {pattern}" for pattern in match_patterns(filter_def)],
        *[f"// @connect      {host}" for host in connects],
        "// ==/UserScript==",
        "",
        f"// Generated by scripts/generate_filters.py from config/redirector.toml ({name}). Do not edit.",
    ]
    rules = json.dumps(script_rules(filter_def), indent=1, ensure_ascii=False)
    engine = ENGINE.read_text(encoding="utf-8").replace("/*RULES*/[]", rules)
    return "\n".join(header) + "\n" + engine


def render_ubo_resources() -> str:
    """One uBO scriptlet resource holding every list's rules, selected by the list name argument.

    uBO's resource parser ends a resource at the first empty line, drops lines starting with
    "// " or "#", and strips /* ... */ blocks from the code, so the output has none of those.
    """
    config = load_config()
    lists = {f["name"]: script_rules(f) for f in config["filters"]}
    # Escaping "*" keeps "/*" and "*/" out of the rule data; JSON.parse reads it back unchanged.
    data = json.dumps(lists, separators=(",", ":"), ensure_ascii=True).replace("*", "\\u002a")
    engine = ENGINE.read_text(encoding="utf-8").replace("/*RULES*/[]", "LISTS[name]")
    code = "\n".join(line for line in engine.splitlines() if line.strip() and not line.lstrip().startswith("//"))
    body = f"function accessRedirector(name = '') {{\nconst LISTS = JSON.parse({json.dumps(data)});\n"
    body += "if (!Object.prototype.hasOwnProperty.call(LISTS, name)) return;\n" + code + "\n}"
    assert "/*" not in body and "*/" not in body and "\n\n" not in body
    header = [
        f"# Reroute Web {config['version']} scriptlet for uBlock Origin. {HOMEPAGE}",
        "# Generated by scripts/generate_filters.py from config/redirector.toml. Do not edit.",
        f"# Add {RAW}/ubo/{UBO_RESOURCES.name} to the userResourcesLocation advanced setting.",
        "",
    ]
    return "\n".join(header) + f"/// {UBO_SCRIPTLET}\n/// world isolated\n{body}\n"


def render_ubo(filter_def: dict) -> str:
    config = load_config()
    name = filter_def["name"]
    header = [
        f"! Title: Reroute Web - {name} (uBlock Origin)",
        f"! Description: Redirects {describe(filter_def['parts'])}.{describe_fallbacks(filter_def)}",
        f"! Version: {config['version']}",
        "! Expires: 1 day",
        f"! Homepage: {HOMEPAGE}",
        "! License: MIT",
        f"! Needs {RAW}/ubo/{UBO_RESOURCES.name} in uBO's userResourcesLocation. See README.",
    ]
    rule = f"{','.join(source_hosts(filter_def))}##+js({UBO_SCRIPTLET.removesuffix('.js')}, {name})"
    return "\n".join([*header, rule]) + "\n"


def outputs() -> dict[Path, str]:
    filters = load_config()["filters"]
    return {
        **{OUT / f"{f['name']}.txt": render(f) for f in filters},
        **{USERSCRIPTS / f"{f['name']}.user.js": render_userscript(f) for f in filters},
        **{UBO / f"{f['name']}.txt": render_ubo(f) for f in filters},
        UBO_RESOURCES: render_ubo_resources(),
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--check", action="store_true", help="fail if generated files are stale")
    args = parser.parse_args(argv)

    expected = outputs()
    existing = [*OUT.glob("*.txt"), *USERSCRIPTS.glob("*.user.js"), *UBO.glob("*")]
    stray = sorted(p.relative_to(ROOT).as_posix() for p in existing if p not in expected)
    if args.check:
        stale = [
            p.relative_to(ROOT).as_posix()
            for p, text in expected.items()
            if not p.exists() or p.read_bytes() != text.encode()
        ]
        for name in stale:
            print(f"stale: {name}", file=sys.stderr)
        for name in stray:
            print(f"not generated by config: {name}", file=sys.stderr)
        return 1 if stale or stray else 0

    for path, text in expected.items():
        path.parent.mkdir(exist_ok=True)
        path.write_text(text, encoding="utf-8", newline="\n")
    for name in stray:
        print(f"warning: {name} is not generated by config", file=sys.stderr)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
