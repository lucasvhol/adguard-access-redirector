"""Generate AdGuard lists, userscripts and uBlock Origin lists from config/redirector.toml.

Stable lists come from config/redirector.toml. Experimental lists come from config/experimental.toml,
which may add providers to stable platforms or define new platforms, and are written to an
`experimental/` subfolder of each output folder so stable subscriptions never change because of it.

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
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
CONFIG = ROOT / "config" / "redirector.toml"
EXPERIMENTAL = ROOT / "config" / "experimental.toml"
EXPERIMENTAL_DIR = "experimental"
OUT = ROOT / "filters"
USERSCRIPTS = ROOT / "userscripts"
UBO = ROOT / "ubo"
UBO_RESOURCES = UBO / "reroute-web.resources.js"
UBO_SCRIPTLET = "reroute-web.js"
UBO_EXPERIMENTAL_RESOURCES = UBO / EXPERIMENTAL_DIR / "reroute-web-experimental.resources.js"
UBO_EXPERIMENTAL_SCRIPTLET = "reroute-web-experimental.js"
ENGINE = ROOT / "scripts" / "redirect_engine.js"
HANDOFF = ROOT / "scripts" / "handoff.js"
SETTINGS = ROOT / "scripts" / "settings.js"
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


@cache
def load_experimental() -> dict:
    return tomllib.loads(EXPERIMENTAL.read_text(encoding="utf-8"))


@cache
def platforms() -> dict:
    """Stable platforms plus experimental ones and experimental providers on stable platforms."""
    merged = {
        pid: {**platform, "providers": dict(platform["providers"])}
        for pid, platform in load_config()["platforms"].items()
    }
    for pid, platform in load_experimental()["platforms"].items():
        if pid not in merged:
            merged[pid] = platform
            continue
        extra = set(platform) - {"providers"}
        assert not extra, f"experimental.toml may only add providers to stable platform {pid}, not {extra}"
        clash = set(platform["providers"]) & set(merged[pid]["providers"])
        assert not clash, f"experimental.toml redefines stable providers {clash} of {pid}"
        merged[pid]["providers"].update(platform["providers"])
    return merged


def is_experimental(filter_def: dict) -> bool:
    return filter_def.get("channel") == EXPERIMENTAL_DIR


@cache
def all_filters() -> tuple[dict, ...]:
    """Stable filter definitions, then experimental ones tagged with their channel."""
    experimental = [{**f, "channel": EXPERIMENTAL_DIR} for f in load_experimental()["filters"]]
    names = [f["name"] for f in load_config()["filters"]]
    assert len(set(names)) == len(names) and len({f["name"] for f in experimental}) == len(experimental)
    return (*load_config()["filters"], *experimental)


def subdir(filter_def: dict) -> str:
    return f"{EXPERIMENTAL_DIR}/" if is_experimental(filter_def) else ""


def version(filter_def: dict) -> str:
    return (load_experimental() if is_experimental(filter_def) else load_config())["version"]


def title(filter_def: dict) -> str:
    return f"Reroute Web{' (experimental)' if is_experimental(filter_def) else ''} - {filter_def['name']}"


def provider(platform_id: str, provider_id: str) -> dict:
    return platforms()[platform_id]["providers"][provider_id]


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
    platform = platforms()[platform_id]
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
    return "; ".join(f"{platforms()[p]['title']} to {provider(p, v)['name']}" for p, v in parts)


def adguard_parts(filter_def: dict) -> list[list[str]]:
    """Parts whose provider can run as a plain AdGuard rule (`adguard = false` opts out)."""
    return [[p, v] for p, v in filter_def["parts"] if provider(p, v).get("adguard", True)]


def handoff_providers(filter_def: dict, parts: list[list[str]] | None = None) -> dict[str, dict]:
    """Search box handoff settings by viewer host (without www.), for primaries and their backups."""
    found = {}
    for platform_id, provider_id in filter_def["parts"] if parts is None else parts:
        for pid in (provider_id, *provider(platform_id, provider_id).get("fallbacks", ())):
            candidate = provider(platform_id, pid)
            if "handoff" in candidate:
                host = urlsplit(candidate["home"]).hostname.removeprefix("www.")
                settings = candidate["handoff"]
                found[host] = {key: settings[key] for key in ("input", "submit") if key in settings}
    return dict(sorted(found.items()))


def handoff_code(providers: dict[str, dict]) -> str:
    code = HANDOFF.read_text(encoding="utf-8")
    return code.replace("/*HANDOFF*/{}", json.dumps(providers, ensure_ascii=False))


def one_line(code: str) -> str:
    """Join code written for it (whole-line comments, explicit semicolons) into one line."""
    return " ".join(line.strip() for line in code.splitlines() if line.strip() and not line.lstrip().startswith("//"))


def render(filter_def: dict) -> str | None:
    """The AdGuard list, or None when no part of the filter can run in AdGuard."""
    parts = adguard_parts(filter_def)
    if not parts:
        return None
    header = [
        f"! Title: {title(filter_def)}",
        f"! Description: Redirects {describe(parts)}.",
        f"! Version: {version(filter_def)}",
        "! Expires: 1 day",
        f"! Homepage: {HOMEPAGE}",
        "! License: MIT",
        "! Trusted filter required. See README.",
    ]
    body = [
        line
        for platform_id, provider_id in parts
        for rule in build_rules(platform_id, provider_id)
        for line in rule.lines()
    ]
    if handoff := handoff_providers(filter_def, parts):
        # The search box handoff runs as a trusted JavaScript rule on the viewer's own site.
        body.append(f"{','.join(handoff)}#%#{one_line(handoff_code(handoff))}")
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


def script_rule(rule: Rule) -> dict:
    """A rule as plain JS regex sources with its ordered replacement candidates."""
    return {
        "select": selector_regex(rule.selector),
        "except": [selector_regex(e) for e in rule.exceptions],
        "pattern": rule.pattern,
        "replace": [rule.replacement, *rule.fallbacks],
    }


def script_rules(filter_def: dict) -> list[dict]:
    return [script_rule(rule) for rule in filter_rules(filter_def)]


# ------------------------------------------------------- experimental toggles


def has_toggles(filter_def: dict) -> bool:
    """`experimental_toggles = true` adds every experimental provider to a stable userscript, off by default."""
    return bool(filter_def.get("experimental_toggles"))


def experimental_toggles() -> list[dict]:
    """One toggle per single-provider experimental list, in config order."""
    toggles = []
    for filter_def in all_filters():
        if not is_experimental(filter_def) or len(filter_def["parts"]) != 1:
            continue
        (platform_id, provider_id), = filter_def["parts"]
        toggle = {
            "id": filter_def["name"],
            "name": provider(platform_id, provider_id)["name"],
            "platform": platform_id,
            "group": f"{platform_id}:{provider_id}",
        }
        toggles.append(toggle)
    return toggles


def with_toggles(filter_def: dict) -> dict:
    """The filter with every toggleable part added, for hosts, @connect and search box handoff."""
    if not has_toggles(filter_def):
        return filter_def
    extra = [[t["platform"], t["group"].split(":")[1]] for t in experimental_toggles()]
    return {**filter_def, "parts": [*filter_def["parts"], *extra]}


def settings_platforms(filter_def: dict) -> list[dict]:
    """Rows of the settings panel: stable platforms in config order, then experimental-only platforms.

    Each row offers "off", the platform's stable provider (if any) and its experimental viewers.
    """
    stable = {p: {"group": f"{p}:{v}", "name": provider(p, v)["name"]} for p, v in filter_def["parts"]}
    assert len(stable) == len(filter_def["parts"]), "settings need one stable provider per platform"
    toggles = experimental_toggles()
    order = dict.fromkeys([*stable, *(t["platform"] for t in toggles)])
    return [
        {
            "id": platform_id,
            "title": platforms()[platform_id]["title"],
            "stable": stable.get(platform_id),
            "experimental": [
                {"id": t["id"], "group": t["group"], "name": t["name"]} for t in toggles if t["platform"] == platform_id
            ],
        }
        for platform_id in order
    ]


def toggle_rules_code(filter_def: dict) -> str:
    """JS expression for the engine's rule list: every candidate rule, filtered by the panel's settings."""
    parts = with_toggles(filter_def)["parts"]
    tagged = [(rule, f"{p}:{v}") for p, v in parts for rule in build_rules(p, v)]
    tagged.sort(key=lambda item: next(item[0].lines()))
    rules = [{**script_rule(rule), "group": group} for rule, group in tagged]
    code = SETTINGS.read_text(encoding="utf-8").rstrip("\n")
    for marker, value in (("RULES", rules), ("PLATFORMS", settings_platforms(filter_def))):
        code = code.replace(f"/*{marker}*/[]", json.dumps(value, indent=1, ensure_ascii=False))
    return code


def userscript_version(filter_def: dict) -> str:
    """Stable version, plus the experimental version as a fourth number when experimental rules are bundled.

    Script managers compare versions number by number, so a change to either config is an update.
    """
    if not has_toggles(filter_def):
        return version(filter_def)
    major, minor, patch = (int(n) for n in load_experimental()["version"].split("."))
    return f"{version(filter_def)}.{major * 10000 + minor * 100 + patch}"


def provider_hosts(filter_def: dict) -> list[str]:
    """Every host a script may probe for this filter, primary providers first."""
    replacements = [r for rule in filter_rules(filter_def) for r in (rule.replacement, *rule.fallbacks)]
    return list(dict.fromkeys(re.match(r"https://([^/]+)/", r).group(1) for r in replacements))


def has_fallbacks(filter_def: dict) -> bool:
    return any(rule.fallbacks for rule in filter_rules(filter_def))


def source_hosts(filter_def: dict) -> list[str]:
    return list(
        dict.fromkeys(
            host
            for platform_id, _ in filter_def["parts"]
            for route in platforms()[platform_id]["routes"]
            for host in route["hosts"]
        )
    )


def script_hosts(filter_def: dict) -> list[str]:
    """Hosts the userscript and uBO scriptlet run on: sources, then search box handoff viewers."""
    return list(dict.fromkeys([*source_hosts(filter_def), *handoff_providers(filter_def)]))


def describe_fallbacks(filter_def: dict) -> str:
    names = [provider(p, f)["name"] for p, v in filter_def["parts"] for f in provider(p, v).get("fallbacks", ())]
    return f" Backups: {', '.join(dict.fromkeys(names))}." if names else ""


def menu_match_patterns(filter_def: dict) -> list[str]:
    """Source hosts plus every provider host, so the script also runs after a redirect.

    On a provider's page no rule selects the URL, so the script only registers its menu there and
    checks whether the page it landed on is an error page.
    """
    covered = script_hosts(filter_def)
    extra = [
        host.removeprefix("www.")
        for host in provider_hosts(filter_def)
        if not any(host == c or host.endswith(f".{c}") for c in covered)
    ]
    return [*match_patterns(filter_def), *(f"*://*.{host}/*" for host in dict.fromkeys(extra))]


def match_patterns(filter_def: dict) -> list[str]:
    # "*." in a match pattern also matches the bare domain.
    return [f"*://*.{host}/*" for host in script_hosts(filter_def)]


def script_code(rules: str, handoff: dict[str, dict]) -> str:
    """The redirect engine with its rules, followed by the search box handoff when it is needed."""
    code = ENGINE.read_text(encoding="utf-8").replace("/*RULES*/[]", rules)
    return code + handoff_code(handoff) if handoff else code


def render_userscript(filter_def: dict) -> str:
    name = filter_def["name"]
    url = f"{RAW}/userscripts/{subdir(filter_def)}{name}.user.js"
    toggles = has_toggles(filter_def)
    every = with_toggles(filter_def)
    fallbacks = has_fallbacks(every)
    if fallbacks:
        # The cross-origin request API reads a provider's status code despite the page's CSP, and the
        # shared storage carries the alternatives still to try to the provider's page.
        grants = ["GM.xmlHttpRequest", "GM_xmlhttpRequest", "GM_getValue", "GM_setValue"]
        connects = provider_hosts(every)
    else:
        grants, connects = ["none"], []
    if toggles:
        grants = [g for g in grants if g != "none"]
        grants += [g for g in ("GM_getValue", "GM_setValue", "GM_registerMenuCommand") if g not in grants]
    extra = " Choose providers and experimental viewers in Reroute Web settings (userscript menu)." if toggles else ""
    # With fallbacks the script also runs on provider pages, to move on from one that shows an error.
    patterns = menu_match_patterns(every) if toggles or fallbacks else match_patterns(every)
    header = [
        "// ==UserScript==",
        f"// @name         {title(filter_def)}",
        # Kept from the old repository name: managers identify installed scripts by name and namespace.
        "// @namespace    https://github.com/lucasvhol/adguard-access-redirector",
        "// @author       lucasvhol",
        f"// @version      {userscript_version(filter_def)}",
        f"// @description  Redirects {describe(filter_def['parts'])}.{describe_fallbacks(filter_def)}{extra}",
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
        *[f"// @match        {pattern}" for pattern in patterns],
        *[f"// @connect      {host}" for host in connects],
        "// ==/UserScript==",
        "",
        f"// Generated by scripts/generate_filters.py from {config_name(filter_def)} ({name})"
        + (f" and {EXPERIMENTAL.relative_to(ROOT).as_posix()}" if toggles else "")
        + ". Do not edit.",
    ]
    if toggles:
        rules = toggle_rules_code(filter_def)
    else:
        rules = json.dumps(script_rules(filter_def), indent=1, ensure_ascii=False)
    return "\n".join(header) + "\n" + script_code(rules, handoff_providers(every))


def config_name(filter_def: dict) -> str:
    return (EXPERIMENTAL if is_experimental(filter_def) else CONFIG).relative_to(ROOT).as_posix()


def ubo_resources_path(filter_def: dict) -> Path:
    return UBO_EXPERIMENTAL_RESOURCES if is_experimental(filter_def) else UBO_RESOURCES


def ubo_scriptlet(filter_def: dict) -> str:
    return UBO_EXPERIMENTAL_SCRIPTLET if is_experimental(filter_def) else UBO_SCRIPTLET


def render_ubo_resources(experimental: bool = False) -> str:
    """One uBO scriptlet resource holding every list's rules, selected by the list name argument.

    uBO's resource parser ends a resource at the first empty line, drops lines starting with
    "// " or "#", and strips /* ... */ blocks from the code, so the output has none of those.
    Stable and experimental lists each get their own resource file and scriptlet name.
    """
    filters = [f for f in all_filters() if is_experimental(f) == experimental]
    sample = filters[0]
    lists = {f["name"]: script_rules(f) for f in filters}
    handoff = {host: cfg for f in filters for host, cfg in handoff_providers(f).items()}
    # Escaping "*" keeps "/*" and "*/" out of the rule data; JSON.parse reads it back unchanged.
    data = json.dumps(lists, separators=(",", ":"), ensure_ascii=True).replace("*", "\\u002a")
    engine = script_code("LISTS[name]", dict(sorted(handoff.items())))
    code = "\n".join(line for line in engine.splitlines() if line.strip() and not line.lstrip().startswith("//"))
    body = f"function accessRedirector(name = '') {{\nconst LISTS = JSON.parse({json.dumps(data)});\n"
    body += "if (!Object.prototype.hasOwnProperty.call(LISTS, name)) return;\n" + code + "\n}"
    assert "/*" not in body and "*/" not in body and "\n\n" not in body
    path = ubo_resources_path(sample)
    header = [
        f"# Reroute Web {version(sample)} {'experimental ' * experimental}scriptlet for uBlock Origin. {HOMEPAGE}",
        f"# Generated by scripts/generate_filters.py from {config_name(sample)}. Do not edit.",
        f"# Add {RAW}/{path.relative_to(ROOT).as_posix()} to the userResourcesLocation advanced setting.",
        "",
    ]
    return "\n".join(header) + f"/// {ubo_scriptlet(sample)}\n/// world isolated\n{body}\n"


def render_ubo(filter_def: dict) -> str:
    name = filter_def["name"]
    resources = ubo_resources_path(filter_def).relative_to(ROOT).as_posix()
    header = [
        f"! Title: {title(filter_def)} (uBlock Origin)",
        f"! Description: Redirects {describe(filter_def['parts'])}.{describe_fallbacks(filter_def)}",
        f"! Version: {version(filter_def)}",
        "! Expires: 1 day",
        f"! Homepage: {HOMEPAGE}",
        "! License: MIT",
        f"! Needs {RAW}/{resources} in uBO's userResourcesLocation. See README.",
    ]
    rule = f"{','.join(script_hosts(filter_def))}##+js({ubo_scriptlet(filter_def).removesuffix('.js')}, {name})"
    return "\n".join([*header, rule]) + "\n"


def outputs() -> dict[Path, str]:
    filters = all_filters()
    adguard = {OUT / f"{subdir(f)}{f['name']}.txt": render(f) for f in filters}
    return {
        **{path: text for path, text in adguard.items() if text is not None},
        **{USERSCRIPTS / f"{subdir(f)}{f['name']}.user.js": render_userscript(f) for f in filters},
        **{UBO / f"{subdir(f)}{f['name']}.txt": render_ubo(f) for f in filters},
        UBO_RESOURCES: render_ubo_resources(),
        UBO_EXPERIMENTAL_RESOURCES: render_ubo_resources(experimental=True),
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--check", action="store_true", help="fail if generated files are stale")
    args = parser.parse_args(argv)

    expected = outputs()
    existing = [
        *OUT.glob("*.txt"),
        *OUT.glob(f"{EXPERIMENTAL_DIR}/*.txt"),
        *USERSCRIPTS.glob("*.user.js"),
        *USERSCRIPTS.glob(f"{EXPERIMENTAL_DIR}/*.user.js"),
        *(p for p in UBO.glob("*") if p.is_file()),
        *UBO.glob(f"{EXPERIMENTAL_DIR}/*"),
    ]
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
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(text, encoding="utf-8", newline="\n")
    for name in stray:
        print(f"warning: {name} is not generated by config", file=sys.stderr)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
