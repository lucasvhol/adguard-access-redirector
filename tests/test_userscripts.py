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
    assert f"// @name         Access Redirector - {name}\n" in header
    assert re.search(r"// @downloadURL .*/userscripts/" + re.escape(name) + r"\.user\.js\n", header)
    assert "// @run-at       document-start\n" in header
    assert "// @noframes\n" in header
    assert header.count("@grant") == 1 and "// @grant        none\n" in header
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
