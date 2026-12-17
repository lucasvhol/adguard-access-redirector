"""Run the generated userscripts in Node against the same cases as the filter lists.

Each case loads the real `userscripts/<name>.user.js` in a `node:vm` sandbox with a
fake `location`, so header, rule data and engine are all tested together.
"""

import json
import re
import shutil
import subprocess

import pytest

from scripts.generate_filters import USERSCRIPTS
from tests.test_rules import CASES, FILTERS, LEGACY

NODE = shutil.which("node")
pytestmark = pytest.mark.skipif(NODE is None, reason="Node.js is needed to run the userscripts")

# Reads [[name, url], ...] on stdin and prints the URL each page load is sent to.
RUNNER = r"""
const vm = require('node:vm');
const fs = require('node:fs');
const cases = JSON.parse(fs.readFileSync(0, 'utf8'));
const sources = {};
const results = cases.map(([name, url]) => {
  sources[name] ??= fs.readFileSync(`${process.argv[1]}/${name}.user.js`, 'utf8');
  let target = url;
  const location = { href: url, replace: next => { target = next; }, assign: next => { target = next; } };
  vm.runInNewContext(sources[name], { location, history: {}, window: { addEventListener() {} } });
  return target;
});
process.stdout.write(JSON.stringify(results));
"""


def run_userscripts(cases: list[tuple[str, str]]) -> list[str]:
    completed = subprocess.run(
        [NODE, "-e", RUNNER, str(USERSCRIPTS)],
        input=json.dumps(cases),
        capture_output=True,
        text=True,
        check=True,
    )
    return json.loads(completed.stdout)


def test_userscripts_match_filter_lists():
    cases = LEGACY + CASES
    sources = [(name, source) for name, source, _ in cases]
    targets = [(name, target) for name, _, target in cases]
    assert run_userscripts(sources) == [target for _, _, target in cases]
    # A redirected page must not be redirected again.
    assert run_userscripts(targets) == [target for _, _, target in cases]


@pytest.mark.parametrize("name", FILTERS)
def test_userscript_header(name):
    text = (USERSCRIPTS / f"{name}.user.js").read_text()
    header = text[: text.index("// ==/UserScript==")]
    assert f"// @name         Reroute Web - {name}\n" in header
    assert re.search(r"// @downloadURL .*/userscripts/" + re.escape(name) + r"\.user\.js\n", header)
    assert "// @run-at       document-start\n" in header
    assert "// @noframes\n" in header
    grants = re.findall(r"// @grant        (\S+)\n", header)
    connects = re.findall(r"// @connect      (\S+)\n", header)
    if "Backups:" in header:
        # Failover reads providers' status codes through the manager's cross-origin request API.
        assert grants[:2] == ["GM.xmlHttpRequest", "GM_xmlhttpRequest"]
        # Only the all-in-one script stores experimental toggles and shows them in the manager's menu.
        assert grants[2:] == (["GM_getValue", "GM_setValue", "GM_registerMenuCommand"] if name == "all-in-one" else [])
        assert connects and all("/" not in host for host in connects)
        assert set(connects) >= set(re.findall(r'"https://([^/"]+)/', text))
    else:
        assert grants == ["none"] and not connects
    assert re.search(r"// @match        \*://\*\.[^/]+/\*\n", header)


def test_userscript_in_app_navigation():
    """Single-page app navigation is redirected through the Navigation API."""
    script = (USERSCRIPTS / "twitter.user.js").read_text()
    runner = r"""
const vm = require('node:vm');
const listeners = {};
let target = null;
const location = { href: 'https://x.com/home', replace() {}, assign: next => { target = next; } };
const navigation = { addEventListener: (type, fn) => { listeners[type] = fn; } };
vm.runInNewContext(process.argv[1], { location, history: {}, window: { navigation } });
let prevented = false;
listeners.navigate({ cancelable: true, hashChange: false, downloadRequest: null,
  destination: { url: 'https://x.com/nasa/status/123' }, preventDefault: () => { prevented = true; } });
process.stdout.write(JSON.stringify({ target, prevented }));
"""
    completed = subprocess.run([NODE, "-e", runner, script], capture_output=True, text=True, check=True)
    assert json.loads(completed.stdout) == {"target": "https://xitter.cf/nasa/status/123", "prevented": True}


# Runs a userscript once with a fake GM.xmlHttpRequest. `down` maps origins to the status they
# answer with (0 = network error); every other origin answers 200. Prints the final location.
FAILOVER_RUNNER = r"""
const vm = require('node:vm');
const [script, url, downJson, storedJson] = process.argv.slice(1);
const down = JSON.parse(downJson);
const store = new Map(storedJson ? [['reroute-web:health', storedJson]] : []);
const probed = [];
let target = url;
const GM = {
  xmlHttpRequest: ({ url: probeUrl, onload, onerror }) => {
    const origin = new URL(probeUrl).origin;
    probed.push(probeUrl);
    setTimeout(() => (down[origin] === 0 ? onerror() : onload({ status: down[origin] ?? 200 })), 1);
  },
};
const location = { href: url, replace: next => { target = next; }, assign: next => { target = next; } };
const localStorage = { getItem: k => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) };
vm.runInNewContext(script, { location, history: {}, window: { addEventListener() {} }, GM, localStorage,
  setTimeout, clearTimeout, JSON, Date });
setTimeout(() => process.stdout.write(JSON.stringify({ target, probed, store: store.get('reroute-web:health') ?? null })), 50);
"""


def run_failover(name: str, url: str, down: dict[str, int], stored: dict | None = None) -> dict:
    script = (USERSCRIPTS / f"{name}.user.js").read_text()
    completed = subprocess.run(
        [NODE, "-e", FAILOVER_RUNNER, script, url, json.dumps(down), json.dumps(stored) if stored else ""],
        capture_output=True,
        text=True,
        check=True,
    )
    return json.loads(completed.stdout)


def test_failover_uses_first_provider_that_answers():
    result = run_failover("twitter", "https://x.com/nasa/status/1", {"https://xitter.cf": 0, "https://xcancel.com": 503})
    assert result["target"] == "https://nitter.net/nasa/status/1"
    # Only provider home pages are probed, never the visited URL.
    assert result["probed"] == ["https://xitter.cf/", "https://xcancel.com/", "https://nitter.net/"]


def test_failover_keeps_original_page_when_every_provider_is_down():
    down = {"https://xitter.cf": 0, "https://xcancel.com": 0, "https://nitter.net": 429, "https://fastsi.de": 502}
    assert run_failover("twitter", "https://x.com/nasa", down)["target"] == "https://x.com/nasa"


def test_failover_cache_skips_known_states():
    import time

    now = int(time.time() * 1000)
    stored = {"https://xitter.cf": {"up": False, "at": now}, "https://xcancel.com": {"up": True, "at": now}}
    result = run_failover("twitter", "https://x.com/nasa", {}, stored)
    assert result == {**result, "target": "https://xcancel.com/nasa", "probed": []}
    # Stale entries are probed again.
    stale = {origin: {**entry, "at": now - 24 * 3600 * 1000} for origin, entry in stored.items()}
    assert run_failover("twitter", "https://x.com/nasa", {}, stale)["target"] == "https://xitter.cf/nasa"


def test_fallback_skips_providers_that_cannot_serve_the_route():
    # ProxiTok needs a username, so @/video/ID links have no backup and go to ExportTok unprobed.
    result = run_failover("tiktok", "https://www.tiktok.com/@/video/123", {"https://exporttok.com": 0})
    assert result == {**result, "target": "https://exporttok.com/tiktok/viewer/@/123", "probed": []}
    result = run_failover("tiktok", "https://www.tiktok.com/@a/video/123", {"https://exporttok.com": 0})
    assert result["target"] == "https://fastsi.de/proxitok/@a/video/123"
