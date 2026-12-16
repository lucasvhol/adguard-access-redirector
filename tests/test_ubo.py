"""Check the uBlock Origin lists and run the scriptlet the way uBO loads it.

The resource file is parsed with the rules of uBO's redirect-engine.js `resourcesFromString`
and wrapped like make-scriptlets.js `importScriptlet`, then run in Node with each list name.
"""

import json
import re
import shutil
import subprocess

import pytest

from scripts.generate_filters import RAW, UBO, UBO_RESOURCES, load_config, source_hosts
from tests.test_rules import CASES, FILTERS, LEGACY, ROOT

NODE = shutil.which("node")


def ubo_resources(text: str) -> dict[str, dict]:
    """Port of uBO's resource parser: `/// name` header, `/// prop value` details, ends at an empty line."""
    resources, current = {}, None
    for line in (text + "\n\n").split("\n"):
        if line.startswith(("#", "// ")):
            continue
        if current is None:
            if line.startswith("/// "):
                current = {"name": line[4:].strip(), "details": {}, "lines": []}
            continue
        if line.startswith("/// "):
            prop, *value = line[4:].split()
            current["details"][prop] = value[0] if value else None
        elif line.strip():
            current["lines"].append(line)
        else:
            resources[current["name"]] = current
            current = None
    return resources


def scriptlet_code(path=UBO_RESOURCES, name="reroute-web.js") -> str:
    resource = ubo_resources(path.read_text())[name]
    body = re.sub(r"/\*.+?\*/", "", "\n".join(resource["lines"]), flags=re.S).strip()
    assert re.fullmatch(r"function\s+[^(]+\(.*?\)\s*\{.*\}", body, re.S), "uBO would not pass arguments"
    return body


def test_resource_survives_ubo_parser():
    resources = ubo_resources(UBO_RESOURCES.read_text())
    assert list(resources) == ["reroute-web.js"]
    assert resources["reroute-web.js"]["details"] == {"world": "isolated"}
    # Nothing was cut: the parsed body is the whole function.
    assert scriptlet_code().count("\n") + 1 == len(resources["reroute-web.js"]["lines"])


@pytest.mark.parametrize("name", FILTERS)
def test_ubo_list(name):
    filter_def = next(f for f in load_config()["filters"] if f["name"] == name)
    text = (UBO / f"{name}.txt").read_text()
    assert text.startswith(f"! Title: Reroute Web - {name} (uBlock Origin)\n")
    assert f"{RAW}/ubo/{UBO_RESOURCES.name}" in text
    rules = [line for line in text.splitlines() if not line.startswith("!")]
    assert rules == [f"{','.join(source_hosts(filter_def))}##+js(reroute-web, {name})"]


@pytest.mark.parametrize("name", FILTERS)
def test_ubo_list_in_readme(name):
    assert f"ubo/{name}.txt" in (ROOT / "README.md").read_text()


RUNNER = r"""
const vm = require('node:vm');
const fs = require('node:fs');
const { code, cases, down } = JSON.parse(fs.readFileSync(0, 'utf8'));
const run = ([name, url]) => new Promise(resolve => {
  let target = url;
  const location = { href: url, replace: next => { target = next; }, assign: next => { target = next; } };
  const fetch = probe => (down.includes(new URL(probe).origin) ? Promise.reject(new TypeError('offline')) : Promise.resolve({}));
  const context = { location, history: {}, window: { addEventListener() {} }, setTimeout, clearTimeout, AbortController,
    document: { addEventListener() {} } };
  if (down.length) context.fetch = fetch;
  vm.runInNewContext(`(${code})(${JSON.stringify(name)})`, context);
  setTimeout(() => resolve(target), down.length ? 120 : 0);
});
Promise.all(cases.map(run)).then(results => process.stdout.write(JSON.stringify(results)));
"""


def run_scriptlet(cases: list[tuple[str, str]], down: tuple[str, ...] = (), code: str | None = None) -> list[str]:
    payload = json.dumps({"code": code or scriptlet_code(), "cases": cases, "down": list(down)})
    completed = subprocess.run([NODE, "-e", RUNNER], input=payload, capture_output=True, text=True, check=True)
    return json.loads(completed.stdout)


@pytest.mark.skipif(NODE is None, reason="Node.js is needed to run the scriptlet")
def test_scriptlet_matches_filter_lists():
    cases = LEGACY + CASES
    assert run_scriptlet([(n, s) for n, s, _ in cases]) == [t for *_, t in cases]
    assert run_scriptlet([(n, t) for n, _, t in cases]) == [t for *_, t in cases]


@pytest.mark.skipif(NODE is None, reason="Node.js is needed to run the scriptlet")
def test_scriptlet_failover_and_unknown_list():
    url = "https://www.nytimes.com/2026/12/11/example.html"
    assert run_scriptlet([("archive", url)], down=("https://archive.is",)) == [f"https://archive.ph/timegate/{url}"]
    assert run_scriptlet([("no-such-list", url)]) == [url]
