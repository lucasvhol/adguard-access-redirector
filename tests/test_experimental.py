"""Experimental lists: config isolation, redirects in all three formats, loop guard and search box handoff.

Experimental lists live under `experimental/` in filters/, userscripts/ and ubo/. Their cases run
through the same AdGuard simulator, userscript runner and uBO scriptlet runner as the stable ones.
"""

import json
import re
import shutil
import subprocess
import tomllib

import pytest

from scripts.generate_filters import (
    EXPERIMENTAL_DIR,
    OUT,
    RAW,
    UBO,
    UBO_EXPERIMENTAL_RESOURCES,
    USERSCRIPTS,
    all_filters,
    experimental_toggles,
    handoff_code,
    handoff_providers,
    is_experimental,
    load_config,
    load_experimental,
    one_line,
    outputs,
    platforms,
    render,
    script_hosts,
)
from tests.test_rules import ROOT, transform
from tests.test_ubo import run_scriptlet, scriptlet_code
from tests.test_userscripts import run_userscripts

NODE = shutil.which("node")
needs_node = pytest.mark.skipif(NODE is None, reason="Node.js is needed to run the scripts")

EXPERIMENTAL = [f for f in all_filters() if is_experimental(f)]
NAMES = [f["name"] for f in EXPERIMENTAL]
ADGUARD = [f["name"] for f in EXPERIMENTAL if render(f) is not None]

EINZZ = "https://einzzcookie.org/#reroute="
VIDEO = "7714392424071630094"
CHANNEL_ID = "UC" + "A" * 22

CASES = [
    # X: TwStalker mirrors profiles and posts; /i/web/status has no username, so it stays.
    ("twitter-twstalker", "https://x.com/nasa/status/123/photo/1?s=20", "https://twstalker.com/nasa/status/123"),
    ("twitter-twstalker", "https://twitter.com/nasa", "https://twstalker.com/nasa"),
    ("twitter-twstalker", "https://x.com/i/web/status/123", "https://x.com/i/web/status/123"),
    ("twitter-twstalker", "https://x.com/settings", "https://x.com/settings"),
    ("twitter-sotwe", "https://x.com/nasa?s=20", "https://www.sotwe.com/nasa"),
    ("twitter-sotwe", "https://x.com/nasa/status/123", "https://x.com/nasa/status/123"),
    # Instagram
    ("instagram-dumpor", "https://www.instagram.com/nasa/?igsh=1", "https://dumpor.io/v/nasa/"),
    ("instagram-dumpor", "https://www.instagram.com/p/ABC/", "https://www.instagram.com/p/ABC/"),
    ("instagram-dumpor", "https://www.instagram.com/accounts/login/", "https://www.instagram.com/accounts/login/"),
    ("instagram-anonyig", "https://www.instagram.com/nasa/", "https://anonyig.com/#reroute=nasa"),
    ("instagram-anonyig", "https://www.instagram.com/p/ABC/", "https://www.instagram.com/p/ABC/"),
    ("instagram-kittygram", "https://www.instagram.com/lilbieber/?igsh=1", "https://kg.meowing.de/lilbieber"),
    ("instagram-kittygram", "https://www.instagram.com/reel/ABC_d-1/", "https://kg.meowing.de/p/ABC_d-1"),
    ("instagram-kittygram", "https://www.instagram.com/nasa/p/ABC/", "https://kg.meowing.de/p/ABC"),
    ("instagram-kittygram", "https://www.instagram.com/explore/", "https://www.instagram.com/explore/"),
    # TikTok: search box viewers get a canonical URL or the handle, never tracking parameters.
    ("tiktok-einzz", f"https://www.tiktok.com/@khaby.lame/video/{VIDEO}?is_from_webapp=1&sender_device=pc", f"{EINZZ}https://www.tiktok.com/@khaby.lame/video/{VIDEO}"),
    ("tiktok-einzz", f"https://m.tiktok.com/@sqovie/photo/{VIDEO}", f"{EINZZ}https://www.tiktok.com/@sqovie/photo/{VIDEO}"),
    ("tiktok-einzz", f"https://www.tiktok.com/@/video/{VIDEO}", f"{EINZZ}https://www.tiktok.com/@/video/{VIDEO}"),
    ("tiktok-einzz", "https://www.tiktok.com/@khaby.lame?lang=en", f"{EINZZ}@khaby.lame"),
    ("tiktok-einzz", "https://vm.tiktok.com/ZS4Ng6129/", "https://vm.tiktok.com/ZS4Ng6129/"),
    ("tiktok-einzz", "https://www.tiktok.com/@khaby.lame/live", "https://www.tiktok.com/@khaby.lame/live"),
    ("tiktok-tikvib", f"https://www.tiktok.com/@khaby.lame/video/{VIDEO}", f"https://www.tikvib.com/#reroute=https://www.tiktok.com/@khaby.lame/video/{VIDEO}"),
    ("tiktok-tikvib", "https://www.tiktok.com/@justinbieber?lang=en", "https://www.tikvib.com/profile/justinbieber"),
    ("tiktok-tikvib", f"https://www.tiktok.com/@/video/{VIDEO}", f"https://www.tiktok.com/@/video/{VIDEO}"),
    ("tiktok-urlebird", "https://www.tiktok.com/@khaby.lame?lang=en", "https://urlebird.com/user/khaby.lame/"),
    ("tiktok-urlebird", f"https://www.tiktok.com/@khaby.lame/video/{VIDEO}?is_from_webapp=1", f"https://urlebird.com/video/{VIDEO}/"),
    ("tiktok-urlebird", f"https://www.tiktok.com/@/video/{VIDEO}", f"https://urlebird.com/video/{VIDEO}/"),
    ("tiktok-urlebird", "https://vm.tiktok.com/ZS4Ng6129/", "https://vm.tiktok.com/ZS4Ng6129/"),
    ("tiktok-peekprofile", "https://www.tiktok.com/@khaby.lame", "https://peekprofile.com/#reroute=khaby.lame"),
    ("tiktok-peekprofile", f"https://www.tiktok.com/@khaby.lame/video/{VIDEO}", f"https://www.tiktok.com/@khaby.lame/video/{VIDEO}"),
    # Reddit: direct Redlib instances
    ("reddit-redlib", "https://www.reddit.com/r/python/comments/abc123/title/?utm_source=share", "https://redlib.catsarch.com/r/python/comments/abc123/title/?utm_source=share"),
    ("reddit-redlib", "https://www.reddit.com/gallery/abc123", "https://redlib.catsarch.com/comments/abc123"),
    ("reddit-redlib", "https://www.reddit.com/settings", "https://www.reddit.com/settings"),
    ("reddit-redlib", "https://www.reddit.com/r/python/?new_reddit=true", "https://www.reddit.com/r/python/?new_reddit=true"),
    # Facebook: public profiles and pages only.
    ("facebook", "https://www.facebook.com/natgeo?mibextid=abc", "https://peekvoya.com/#reroute=https://www.facebook.com/natgeo"),
    ("facebook", "https://m.facebook.com/profile.php?id=4&ref=x", "https://peekvoya.com/#reroute=4"),
    ("facebook", "https://www.facebook.com/", "https://www.facebook.com/"),
    ("facebook", "https://www.facebook.com/watch/", "https://www.facebook.com/watch/"),
    ("facebook", "https://www.facebook.com/login.php", "https://www.facebook.com/login.php"),
    ("facebook", "https://www.facebook.com/photo.php?fbid=1", "https://www.facebook.com/photo.php?fbid=1"),
    ("facebook", "https://www.facebook.com/groups/python/", "https://www.facebook.com/groups/python/"),
    ("facebook", "https://www.facebook.com/natgeo/posts/123", "https://www.facebook.com/natgeo/posts/123"),
    ("facebook", "https://www.facebook.com/marketplace", "https://www.facebook.com/marketplace"),
    # Pinterest
    ("pinterest", "https://www.pinterest.com/pin/123456789/", "https://pinterest.bunk.im/pin/123456789"),
    ("pinterest", "https://br.pinterest.com/pin/123456789/?mt=login", "https://pinterest.bunk.im/pin/123456789"),
    ("pinterest", "https://www.pinterest.co.uk/nasa/", "https://pinterest.bunk.im/nasa/"),
    ("pinterest", "https://www.pinterest.com/nasa/space-photos/", "https://pinterest.bunk.im/nasa/space-photos"),
    ("pinterest", "https://www.pinterest.com/", "https://www.pinterest.com/"),
    ("pinterest", "https://www.pinterest.com/ideas/", "https://www.pinterest.com/ideas/"),
    ("pinterest", "https://www.pinterest.com/search/pins/?q=cats", "https://www.pinterest.com/search/pins/?q=cats"),
    ("pinterest", "https://www.pinterest.com/settings/", "https://www.pinterest.com/settings/"),
    # Tumblr
    ("tumblr", "https://www.tumblr.com/staff", "https://fastsi.de/priviblur/staff"),
    ("tumblr", "https://www.tumblr.com/staff/123456/hello-world?source=share", "https://fastsi.de/priviblur/staff/123456/hello-world"),
    ("tumblr", "https://staff.tumblr.com/", "https://fastsi.de/priviblur/staff/"),
    ("tumblr", "https://staff.tumblr.com/post/123456/hello-world", "https://fastsi.de/priviblur/staff/123456/hello-world"),
    ("tumblr", "https://www.tumblr.com/", "https://www.tumblr.com/"),
    ("tumblr", "https://www.tumblr.com/dashboard", "https://www.tumblr.com/dashboard"),
    ("tumblr", "https://www.tumblr.com/tagged/cats", "https://www.tumblr.com/tagged/cats"),
    ("tumblr", "https://staff.tumblr.com/tagged/cats", "https://staff.tumblr.com/tagged/cats"),
    ("tumblr", "https://assets.tumblr.com/", "https://assets.tumblr.com/"),
    # YouTube
    ("youtube", "https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=PL1&t=10s", "https://fastsi.de/invidious/watch?v=dQw4w9WgXcQ"),
    ("youtube", "https://m.youtube.com/watch?feature=share&v=dQw4w9WgXcQ", "https://fastsi.de/invidious/watch?v=dQw4w9WgXcQ"),
    ("youtube", "https://www.youtube.com/shorts/dQw4w9WgXcQ", "https://fastsi.de/invidious/watch?v=dQw4w9WgXcQ"),
    ("youtube", "https://youtu.be/dQw4w9WgXcQ?si=tracking", "https://fastsi.de/invidious/watch?v=dQw4w9WgXcQ"),
    ("youtube", "https://www.youtube.com/@NASA", "https://fastsi.de/invidious/@NASA"),
    ("youtube", f"https://www.youtube.com/channel/{CHANNEL_ID}", f"https://fastsi.de/invidious/channel/{CHANNEL_ID}"),
    ("youtube", "https://www.youtube.com/playlist?list=PL123", "https://fastsi.de/invidious/playlist?list=PL123"),
    ("youtube", "https://www.youtube.com/", "https://www.youtube.com/"),
    ("youtube", "https://www.youtube.com/results?search_query=cats", "https://www.youtube.com/results?search_query=cats"),
    ("youtube", "https://www.youtube.com/embed/dQw4w9WgXcQ", "https://www.youtube.com/embed/dQw4w9WgXcQ"),
    ("youtube", "https://music.youtube.com/watch?v=dQw4w9WgXcQ", "https://music.youtube.com/watch?v=dQw4w9WgXcQ"),
    # Twitch
    ("twitch", "https://www.twitch.tv/shroud", "https://fastsi.de/safetwitch/shroud"),
    ("twitch", "https://www.twitch.tv/videos/123456", "https://fastsi.de/safetwitch/videos/123456"),
    ("twitch", "https://www.twitch.tv/shroud/clip/Funny-Slug_1?filter=clips", "https://fastsi.de/safetwitch/clip/Funny-Slug_1"),
    ("twitch", "https://clips.twitch.tv/Funny-Slug_1", "https://fastsi.de/safetwitch/clip/Funny-Slug_1"),
    ("twitch", "https://www.twitch.tv/", "https://www.twitch.tv/"),
    ("twitch", "https://www.twitch.tv/directory", "https://www.twitch.tv/directory"),
    ("twitch", "https://www.twitch.tv/settings", "https://www.twitch.tv/settings"),
    # Bluesky
    ("bluesky", "https://bsky.app/profile/bsky.app", "https://witchsky.app/profile/bsky.app"),
    ("bluesky", "https://bsky.app/profile/did:plc:abc123/post/3kabc", "https://witchsky.app/profile/did:plc:abc123/post/3kabc"),
    ("bluesky", "https://bsky.app/", "https://bsky.app/"),
    ("bluesky", "https://bsky.app/search?q=cats", "https://bsky.app/search?q=cats"),
    # Imgur
    ("imgur", "https://imgur.com/a/H8M4rcp", "https://fastsi.de/rimgo/a/H8M4rcp"),
    ("imgur", "https://imgur.com/gallery/funny-cat-AbC12xY?utm_source=share", "https://fastsi.de/rimgo/gallery/funny-cat-AbC12xY"),
    ("imgur", "https://m.imgur.com/t/aww", "https://fastsi.de/rimgo/t/aww"),
    ("imgur", "https://imgur.com/user/someone", "https://fastsi.de/rimgo/user/someone"),
    ("imgur", "https://imgur.com/AbC12xY", "https://fastsi.de/rimgo/AbC12xY"),
    ("imgur", "https://i.imgur.com/AbC12xY.jpeg", "https://fastsi.de/rimgo/AbC12xY.jpeg"),
    ("imgur", "https://imgur.com/", "https://imgur.com/"),
    ("imgur", "https://imgur.com/upload", "https://imgur.com/upload"),
    ("imgur", "https://imgur.com/signin", "https://imgur.com/signin"),
    # Quora
    ("quora", "https://www.quora.com/How-does-the-Z-boson-decay", "https://fastsi.de/quetre/How-does-the-Z-boson-decay"),
    ("quora", "https://www.quora.com/How-does-the-Z-boson-decay/answer/Some-Person?ch=10&share=1", "https://fastsi.de/quetre/How-does-the-Z-boson-decay"),
    ("quora", "https://www.quora.com/profile/Some-Person", "https://fastsi.de/quetre/profile/Some-Person"),
    ("quora", "https://www.quora.com/topic/Linux", "https://fastsi.de/quetre/topic/Linux"),
    ("quora", "https://pt.quora.com/Qual-%C3%A9-a-melhor-linguagem", "https://fastsi.de/quetre/Qual-%C3%A9-a-melhor-linguagem?lang=pt"),
    ("quora", "https://es.quora.com/profile/Alguien", "https://fastsi.de/quetre/profile/Alguien?lang=es"),
    ("quora", "https://www.quora.com/", "https://www.quora.com/"),
    ("quora", "https://www.quora.com/notifications", "https://www.quora.com/notifications"),
    ("quora", "https://www.quora.com/search?q=python", "https://www.quora.com/search?q=python"),
    ("quora", "https://www.quora.com/spaces", "https://www.quora.com/spaces"),
    # Medium
    ("medium", "https://medium.com/@ftrain/big-data-small-effort-b62607a43a8c", "https://fastsi.de/scribe/@ftrain/big-data-small-effort-b62607a43a8c"),
    ("medium", "https://medium.com/towards-data-science/some-title-1a2b3c4d5e6f?source=rss", "https://fastsi.de/scribe/towards-data-science/some-title-1a2b3c4d5e6f"),
    ("medium", "https://medium.com/p/b62607a43a8c", "https://fastsi.de/scribe/p/b62607a43a8c"),
    ("medium", "https://ftrain.medium.com/big-data-small-effort-b62607a43a8c", "https://fastsi.de/scribe/@ftrain/big-data-small-effort-b62607a43a8c"),
    ("medium", "https://medium.com/", "https://medium.com/"),
    ("medium", "https://medium.com/@ftrain", "https://medium.com/@ftrain"),
    ("medium", "https://medium.com/tag/python", "https://medium.com/tag/python"),
    ("medium", "https://policy.medium.com/medium-terms-of-service-9db0094a1e0f", "https://policy.medium.com/medium-terms-of-service-9db0094a1e0f"),
    # Fandom
    ("fandom", "https://undertale.fandom.com/wiki/Hot_Dog...%3F", "https://fastsi.de/breezewiki/undertale/wiki/Hot_Dog...%3F"),
    ("fandom", "https://minecraft.fandom.com/wiki/Creeper?so=search#Behavior", "https://fastsi.de/breezewiki/minecraft/wiki/Creeper"),
    ("fandom", "https://minecraft.fandom.com/pt/wiki/Creeper", "https://minecraft.fandom.com/pt/wiki/Creeper"),
    ("fandom", "https://www.fandom.com/", "https://www.fandom.com/"),
    ("fandom", "https://community.fandom.com/wiki/Help:Contents", "https://community.fandom.com/wiki/Help:Contents"),
    # Genius
    ("genius", "https://genius.com/Red-hot-chili-peppers-cant-stop-lyrics", "https://fastsi.de/dumb/Red-hot-chili-peppers-cant-stop-lyrics"),
    ("genius", "https://genius.com/Red-hot-chili-peppers-cant-stop-lyrics?referrer=x", "https://fastsi.de/dumb/Red-hot-chili-peppers-cant-stop-lyrics"),
    ("genius", "https://genius.com/artists/Red-hot-chili-peppers", "https://genius.com/artists/Red-hot-chili-peppers"),
    ("genius", "https://genius.com/", "https://genius.com/"),
    # Goodreads
    ("goodreads", "https://www.goodreads.com/book/show/5907.The_Hobbit?from_search=true", "https://fastsi.de/biblioreads/book/show/5907.The_Hobbit"),
    ("goodreads", "https://www.goodreads.com/author/show/656983.J_R_R_Tolkien", "https://fastsi.de/biblioreads/author/show/656983.J_R_R_Tolkien"),
    ("goodreads", "https://www.goodreads.com/series/66175-the-lord-of-the-rings", "https://fastsi.de/biblioreads/series/66175-the-lord-of-the-rings"),
    ("goodreads", "https://www.goodreads.com/work/quotes/1540236", "https://fastsi.de/biblioreads/work/quotes/1540236"),
    ("goodreads", "https://www.goodreads.com/", "https://www.goodreads.com/"),
    ("goodreads", "https://www.goodreads.com/review/list/1", "https://www.goodreads.com/review/list/1"),
    # Pixiv
    ("pixiv", "https://www.pixiv.net/en/artworks/12345678", "https://fastsi.de/pixivfe/artworks/12345678"),
    ("pixiv", "https://www.pixiv.net/users/11", "https://fastsi.de/pixivfe/users/11"),
    ("pixiv", "https://www.pixiv.net/", "https://www.pixiv.net/"),
    ("pixiv", "https://www.pixiv.net/tags/cat", "https://www.pixiv.net/tags/cat"),
    # Tenor
    ("tenor", "https://tenor.com/view/cat-dance-gif-12345678", "https://fastsi.de/soprano/view/cat-dance-gif-12345678"),
    ("tenor", "https://tenor.com/pt-BR/view/cat-dance-gif-12345678", "https://fastsi.de/soprano/view/cat-dance-gif-12345678"),
    ("tenor", "https://tenor.com/", "https://tenor.com/"),
    ("tenor", "https://tenor.com/search/cat-gifs", "https://tenor.com/search/cat-gifs"),
    # Combined list
    ("new-platforms", "https://www.pinterest.com/pin/1/", "https://pinterest.bunk.im/pin/1"),
    ("new-platforms", "https://www.facebook.com/natgeo", "https://peekvoya.com/#reroute=https://www.facebook.com/natgeo"),
    ("new-platforms", "https://staff.tumblr.com/", "https://fastsi.de/priviblur/staff/"),
    ("new-platforms", "https://www.twitch.tv/shroud", "https://fastsi.de/safetwitch/shroud"),
    ("new-platforms", "https://bsky.app/profile/bsky.app", "https://witchsky.app/profile/bsky.app"),
    ("new-platforms", "https://www.youtube.com/watch?v=dQw4w9WgXcQ", "https://www.youtube.com/watch?v=dQw4w9WgXcQ"),
]

# Not in the AdGuard lists (`adguard = false`), so only the userscripts and uBO scriptlet run these.
SCRIPT_CASES = [
    ("telegram", "https://t.me/durov", "https://t.me/s/durov"),
    ("telegram", "https://telegram.me/durov/123?single", "https://t.me/s/durov/123"),
    ("telegram", "https://t.me/s/durov", "https://t.me/s/durov"),
    ("telegram", "https://t.me/+AbCdEf123", "https://t.me/+AbCdEf123"),
    ("telegram", "https://t.me/joinchat/AbCdEf", "https://t.me/joinchat/AbCdEf"),
    ("telegram", "https://t.me/addstickers", "https://t.me/addstickers"),
    ("telegram", "https://t.me/c/123/45", "https://t.me/c/123/45"),
    ("new-platforms", "https://t.me/durov", "https://t.me/s/durov"),
]


def path_name(name: str) -> str:
    return f"{EXPERIMENTAL_DIR}/{name}"


# ----------------------------------------------------------------- config


def test_stable_outputs_do_not_depend_on_experimental_config():
    stable = {p for p in outputs() if EXPERIMENTAL_DIR not in p.relative_to(ROOT).parts}
    assert all(p.relative_to(ROOT).parts[0] in {"filters", "userscripts", "ubo"} for p in stable)
    # Stable lists only name stable providers.
    for filter_def in load_config()["filters"]:
        for platform_id, provider_id in filter_def["parts"]:
            assert provider_id in load_config()["platforms"][platform_id]["providers"]


def test_experimental_only_adds_providers_to_stable_platforms():
    for platform_id, platform in load_experimental()["platforms"].items():
        if platform_id in load_config()["platforms"]:
            assert set(platform) == {"providers"}
            assert not set(platform["providers"]) & set(load_config()["platforms"][platform_id]["providers"])


def test_experimental_version_in_readme():
    assert f"{EXPERIMENTAL_DIR}" in (ROOT / "README.md").read_text()
    assert re.fullmatch(r"\d+\.\d+\.\d+", load_experimental()["version"])


def test_providers_cover_only_known_routes():
    for platform in platforms().values():
        route_ids = {r["id"] for r in platform["routes"]} | {"*"}
        for provider in platform["providers"].values():
            assert set(provider["routes"]) <= route_ids
            for fallback in provider.get("fallbacks", ()):
                assert fallback in platform["providers"]


@pytest.mark.parametrize("name", NAMES)
def test_listed_in_readme(name):
    readme = (ROOT / "README.md").read_text()
    assert f"userscripts/experimental/{name}.user.js" in readme
    assert f"ubo/experimental/{name}.txt" in readme
    if name in ADGUARD:
        assert f"filters/experimental/{name}.txt" in readme


def test_every_list_has_cases():
    assert {n for n, *_ in CASES + SCRIPT_CASES} == set(NAMES)


def test_adguard_opt_out():
    assert "telegram" in NAMES and "telegram" not in ADGUARD
    assert not (OUT / EXPERIMENTAL_DIR / "telegram.txt").exists()
    assert "t.me" not in (OUT / EXPERIMENTAL_DIR / "new-platforms.txt").read_text()


@pytest.mark.parametrize("name", ADGUARD)
def test_adguard_header_and_selectors(name):
    text = (OUT / EXPERIMENTAL_DIR / f"{name}.txt").read_text()
    assert text.startswith(f"! Title: Reroute Web (experimental) - {name}\n")
    assert f"! Version: {load_experimental()['version']}\n" in text
    selectors = [line.split("$urltransform=")[0] for line in text.splitlines() if "$urltransform=" in line and not line.startswith("@@")]
    assert len(selectors) == len(set(selectors)), "MV3 applies only one rule per selector"


# -------------------------------------------------------------- redirects


@pytest.mark.parametrize(("name", "source", "target"), CASES)
def test_adguard_transform(name, source, target):
    assert transform(path_name(name), source) == target
    assert transform(path_name(name), target) == target


@needs_node
def test_userscripts_and_scriptlet_match():
    cases = CASES + SCRIPT_CASES
    sources = [(path_name(n), s) for n, s, _ in cases]
    targets = [t for *_, t in cases]
    assert run_userscripts(sources) == targets
    assert run_userscripts([(path_name(n), t) for n, _, t in cases]) == targets
    code = scriptlet_code(UBO_EXPERIMENTAL_RESOURCES, "reroute-web-experimental.js")
    assert run_scriptlet([(n, s) for n, s, _ in cases], code=code) == targets


@pytest.mark.parametrize("name", NAMES)
def test_ubo_list(name):
    filter_def = next(f for f in EXPERIMENTAL if f["name"] == name)
    text = (UBO / EXPERIMENTAL_DIR / f"{name}.txt").read_text()
    assert f"{RAW}/ubo/experimental/{UBO_EXPERIMENTAL_RESOURCES.name}" in text
    rules = [line for line in text.splitlines() if not line.startswith("!")]
    assert rules == [f"{','.join(script_hosts(filter_def))}##+js(reroute-web-experimental, {name})"]


@pytest.mark.parametrize("name", NAMES)
def test_userscript_matches_handoff_viewers(name):
    filter_def = next(f for f in EXPERIMENTAL if f["name"] == name)
    header = (USERSCRIPTS / EXPERIMENTAL_DIR / f"{name}.user.js").read_text().split("// ==/UserScript==")[0]
    assert f"// @name         Reroute Web (experimental) - {name}\n" in header
    for host in handoff_providers(filter_def):
        assert f"// @match        *://*.{host}/*\n" in header


# --------------------------------------------------------------- loop guard

LOOP_RUNNER = r"""
const vm = require('node:vm');
const [script, first, bounced] = process.argv.slice(1);
const store = new Map();
const sessionStorage = { getItem: k => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) };
const run = url => {
  let target = url;
  const location = { href: url, replace: next => { target = next; }, assign: next => { target = next; } };
  vm.runInNewContext(script, { location, history: {}, window: { addEventListener() {} }, sessionStorage, JSON, Date });
  return target;
};
process.stdout.write(JSON.stringify([run(first), run(bounced)]));
"""


@needs_node
def test_loop_guard_keeps_page_a_provider_sent_back():
    """t.me/s/<name> sends users, bots and groups back to t.me/<name>; the second visit must stay."""
    script = (USERSCRIPTS / EXPERIMENTAL_DIR / "telegram.user.js").read_text()
    url = "https://t.me/someuser"
    completed = subprocess.run([NODE, "-e", LOOP_RUNNER, script, url, url], capture_output=True, text=True, check=True)
    assert json.loads(completed.stdout) == ["https://t.me/s/someuser", url]


# ------------------------------------------------------- search box handoff

HANDOFF_RUNNER = r"""
const vm = require('node:vm');
const [code, href] = process.argv.slice(1);
const url = new URL(href);
const log = [];
class Input {
  constructor() { this._value = ''; this.form = form; this.disabled = false; this.readOnly = false; }
  get value() { return this._value; }
  set value(v) { log.push(['set', v]); this._value = v; }
  getClientRects() { return [1]; }
  focus() { log.push(['focus']); }
  dispatchEvent(event) { log.push(['event', event.type]); }
}
const button = { getClientRects: () => [1], click: () => log.push(['click']) };
const form = { querySelectorAll: () => [button] };
const input = new Input();
const document = {
  readyState: 'complete',
  querySelectorAll: selector => (selector.includes('input') ? [input] : []),
  addEventListener() {},
};
const location = { hostname: url.hostname, hash: url.hash, pathname: url.pathname, search: url.search };
const history = { state: null, replaceState: (s, t, u) => log.push(['replaceState', u]) };
vm.runInNewContext(code, { location, history, document, Event: class { constructor(type) { this.type = type; } },
  setTimeout: (fn) => fn(), MutationObserver: class { observe() {} disconnect() {} } });
process.stdout.write(JSON.stringify({ value: input.value, log }));
"""


def run_handoff(href: str) -> dict:
    code = handoff_code({"einzzcookie.org": {"input": "input[type=\"text\"]"}, "tikvib.com": {"input": "input"}})
    completed = subprocess.run([NODE, "-e", HANDOFF_RUNNER, code, href], capture_output=True, text=True, check=True)
    return json.loads(completed.stdout)


@needs_node
def test_handoff_fills_and_submits_the_search_box():
    result = run_handoff("https://einzzcookie.org/#reroute=https://www.tiktok.com/@khaby.lame/video/1")
    assert result["value"] == "https://www.tiktok.com/@khaby.lame/video/1"
    assert result["log"] == [
        ["replaceState", "/"],
        ["focus"],
        ["set", "https://www.tiktok.com/@khaby.lame/video/1"],
        ["event", "input"],
        ["event", "change"],
        ["click"],
    ]
    # www. is ignored when looking up the viewer.
    assert run_handoff("https://www.tikvib.com/#reroute=khaby.lame")["value"] == "khaby.lame"


@needs_node
@pytest.mark.parametrize(
    "href",
    [
        "https://einzzcookie.org/",  # no handoff requested
        "https://einzzcookie.org/#other=1",
        "https://example.com/#reroute=khaby.lame",  # not a configured viewer
        "https://einzzcookie.org/#reroute=%E0%A4%A",  # malformed escape
        "https://einzzcookie.org/#reroute=",
    ],
)
def test_handoff_ignores_other_pages(href):
    assert run_handoff(href) == {"value": "", "log": []}


@needs_node
def test_adguard_handoff_rule_is_valid_one_line_javascript(tmp_path):
    for name in ADGUARD:
        for line in (OUT / EXPERIMENTAL_DIR / f"{name}.txt").read_text().splitlines():
            if "#%#" in line:
                hosts, code = line.split("#%#", 1)
                assert hosts.split(",") == list(handoff_providers(next(f for f in EXPERIMENTAL if f["name"] == name)))
                script = tmp_path / f"{name}.js"
                script.write_text(code)
                subprocess.run([NODE, "--check", str(script)], check=True)


def test_one_line_drops_whole_line_comments_only():
    assert one_line("// a\nconst x = 1;\n  // b\nfoo('//not a comment');\n") == "const x = 1; foo('//not a comment');"


def test_pyproject_tracks_stable_version_only():
    pyproject = tomllib.loads((ROOT / "pyproject.toml").read_text())
    assert pyproject["project"]["version"] == load_config()["version"]


# ------------------------------------------------- all-in-one userscript settings

# A tiny DOM: enough for the settings panel, which is built with createElement and properties only.
SETTINGS_RUNNER = r"""
const vm = require('node:vm');
const fs = require('node:fs');
const { script, cases, steps, confirmed, referrer } = JSON.parse(fs.readFileSync(0, 'utf8'));
class Element {
  constructor(tag) { Object.assign(this, { tag, children: [], listeners: {}, attributes: {}, parent: null, value: '' }); }
  append(...nodes) { for (const node of nodes) { node.parent = this; this.children.push(node); } }
  addEventListener(type, fn) { (this.listeners[type] ??= []).push(fn); }
  setAttribute(name, value) { this.attributes[name] = String(value); }
  attachShadow() { this.shadow = new Element('#shadow-root'); this.shadow.parent = this; return this.shadow; }
  remove() { if (this.parent) this.parent.children = this.parent.children.filter(node => node !== this); this.parent = null; }
  focus() {}
  fire(type, init = {}) {
    // Bubbles up to the shadow root's children, like the real event path the panel relies on.
    for (let node = this; node && node.tag !== '#shadow-root'; node = node.parent) {
      for (const fn of node.listeners[type] ?? []) fn({ type, target: this, ...init });
    }
  }
  *walk() { yield this; for (const node of [...(this.shadow ? [this.shadow] : []), ...this.children]) yield* node.walk(); }
}
const results = cases.map(([enabled, url, off = [], saved = {}]) => {
  const gm = { ...saved };
  let target = url;
  let stored = enabled;
  let disabled = off;
  let reloaded = false;
  const warnings = [];
  const menu = [];
  const body = new Element('body');
  const document = { referrer, addEventListener() {}, createElement: tag => new Element(tag), body, documentElement: new Element('html') };
  const location = { href: url, replace: next => { target = next; }, assign: next => { target = next; },
    reload: () => { reloaded = true; } };
  vm.runInNewContext(script, {
    location, history: {}, window: { addEventListener() {} }, document,
    GM_getValue: (key, fallback) => ({ ...gm, experimental: stored, disabled }[key] ?? fallback),
    GM_setValue: (key, value) => {
      if (key === 'disabled') disabled = value;
      else if (key === 'experimental') stored = value;
      else gm[key] = value;
    },
    GM_registerMenuCommand: (label, fn) => menu.push([label, fn]),
    confirm: text => { warnings.push(text); return confirmed; },
  });
  const nodes = () => [...body.walk()];
  for (const [action, name, value] of steps) {
    if (action === 'menu') menu[0][1]();
    if (action === 'pick') {
      const select = nodes().find(node => node.tag === 'select' && node.name === name);
      select.value = value;
      select.fire('change');
    }
    if (action === 'click') nodes().find(node => node.tag === 'button' && node.textContent === name).fire('click');
    if (action === 'key') nodes().find(node => node.tag === 'select').fire('keydown', { key: name });
  }
  const panel = Object.fromEntries(nodes().filter(node => node.tag === 'select').map(node => [node.name, node.value]));
  return { target, stored, disabled, fallback: gm.fallback ?? null, reloaded, warnings, panel, menu: menu.map(([label]) => label) };
});
process.stdout.write(JSON.stringify(results));
"""

ALL_IN_ONE = USERSCRIPTS / "all-in-one.user.js"
TOGGLE_IDS = [t["id"] for t in experimental_toggles()]
STABLE_PARTS = next(f for f in load_config()["filters"] if f["name"] == "all-in-one")["parts"]
STABLE_PLATFORMS = [p for p, _ in STABLE_PARTS]
MENU = ["\u2699 Reroute Web settings"]


def run_all_in_one(cases: list[tuple], steps: list[list] = (), confirmed: bool = True, referrer: str = "") -> list[dict]:
    """Runs the all-in-one userscript per (enabled viewers, url, disabled platforms) case.

    `steps` drive the settings panel: ["menu"] opens it, ["pick", platform, group] changes a drop-down,
    ["click", button text] presses a button and ["key", key] sends a key press.
    """
    payload = {"script": ALL_IN_ONE.read_text(), "cases": cases, "steps": list(steps), "confirmed": confirmed, "referrer": referrer}
    completed = subprocess.run([NODE, "-e", SETTINGS_RUNNER], input=json.dumps(payload), capture_output=True, text=True, check=True)
    return json.loads(completed.stdout)


def test_toggles_cover_every_single_provider_experimental_list():
    singles = [f["name"] for f in EXPERIMENTAL if len(f["parts"]) == 1]
    assert singles == TOGGLE_IDS and "new-platforms" not in TOGGLE_IDS
    header = ALL_IN_ONE.read_text().split("// ==/UserScript==")[0]
    for filter_def in EXPERIMENTAL:
        for host in script_hosts(filter_def):
            assert f"// @match        *://*.{host}/*\n" in header
    for grant in ("GM_getValue", "GM_setValue", "GM_registerMenuCommand"):
        assert f"// @grant        {grant}\n" in header
    assert re.search(r"// @version      \d+\.\d+\.\d+\.\d+\n", header)


def test_settings_script_avoids_html_parsing():
    """X and YouTube enforce Trusted Types, so the panel must never assign HTML strings."""
    lines = (ROOT / "scripts" / "settings.js").read_text().splitlines()
    code = "\n".join(line for line in lines if not line.lstrip().startswith("//"))
    assert not re.search(r"innerHTML|outerHTML|insertAdjacentHTML|document\.write", code)


@needs_node
def test_toggled_all_in_one_matches_experimental_lists():
    cases = [(n, s, t) for n, s, t in CASES + SCRIPT_CASES if n in TOGGLE_IDS]
    results = run_all_in_one([([n], s) for n, s, _ in cases])
    assert [r["target"] for r in results] == [t for *_, t in cases]


@needs_node
def test_experimental_toggles_are_off_by_default():
    urls = ["https://www.youtube.com/watch?v=dQw4w9WgXcQ", "https://bsky.app/profile/nasa.bsky.social", "https://t.me/durov"]
    assert [r["target"] for r in run_all_in_one([([], url) for url in urls])] == urls


@needs_node
def test_experimental_provider_replaces_stable_provider_of_its_platform():
    results = run_all_in_one([
        (["twitter-sotwe"], "https://x.com/nasa"),
        (["twitter-sotwe"], "https://www.instagram.com/nasa/"),
        # Only the first enabled provider of a platform is used.
        (["twitter-twstalker", "twitter-sotwe"], "https://x.com/nasa"),
        (["unknown-toggle"], "https://x.com/nasa"),
    ])
    assert [r["target"] for r in results] == [
        "https://www.sotwe.com/nasa",
        "https://imginn.com/nasa/",
        "https://twstalker.com/nasa",
        "https://xitter.cf/nasa",
    ]


@needs_node
def test_menu_has_a_single_settings_entry_and_panel_shows_current_choices():
    [result] = run_all_in_one([(["twitter-sotwe", "youtube"], "https://x.com/home", ["reddit"])], steps=[["menu"]])
    assert result["menu"] == MENU
    expected = {p: f"{p}:{v}" for p, v in STABLE_PARTS} | {"twitter": "twitter:sotwe", "reddit": "", "youtube": "youtube:fastside"}
    platforms_in_panel = list(dict.fromkeys([*STABLE_PLATFORMS, *(t["platform"] for t in experimental_toggles())]))
    assert list(result["panel"]) == [*platforms_in_panel, "fallback-mode", "fallback-timeout"]
    assert result["panel"] == {p: expected.get(p, "") for p in platforms_in_panel} | FALLBACK_DEFAULTS
    # Opening the panel changes nothing until it is saved.
    assert not result["reloaded"] and result["stored"] == ["twitter-sotwe", "youtube"]


@needs_node
def test_panel_enables_experimental_viewer_after_warning_and_keeps_one_per_platform():
    pick_sotwe = [["menu"], ["pick", "twitter", "twitter:sotwe"]]
    [declined] = run_all_in_one([(["twitter-twstalker"], "https://x.com/home")], steps=[*pick_sotwe, ["click", "Save & reload"]], confirmed=False)
    assert len(declined["warnings"]) == 1 and "replaces the stable Xitter redirect" in declined["warnings"][0]
    assert declined["panel"]["twitter"] == "twitter:twstalker"
    assert declined["stored"] == ["twitter-twstalker"] and declined["reloaded"]
    [accepted] = run_all_in_one([(["twitter-twstalker", "youtube"], "https://x.com/home")], steps=[*pick_sotwe, ["click", "Save & reload"]])
    assert sorted(accepted["stored"]) == ["twitter-sotwe", "youtube"] and accepted["reloaded"]
    # An experimental-only platform has no stable provider to replace; switching a viewer off needs no warning.
    [new] = run_all_in_one([([], "https://x.com/home")], steps=[["menu"], ["pick", "bluesky", "bluesky:witchsky"], ["click", "Save & reload"]])
    assert new["stored"] == ["bluesky"] and "replaces" not in new["warnings"][0]
    [off] = run_all_in_one([(["youtube"], "https://x.com/home")], steps=[["menu"], ["pick", "youtube", ""], ["click", "Save & reload"]], confirmed=False)
    assert off["stored"] == [] and off["disabled"] == [] and not off["warnings"]


@needs_node
def test_panel_cancel_escape_and_defaults():
    pick = [["menu"], ["pick", "reddit", ""]]
    for close in (["click", "Cancel"], ["click", "\u2715"], ["key", "Escape"]):
        [closed] = run_all_in_one([([], "https://x.com/home")], steps=[*pick, close])
        assert not closed["reloaded"] and closed["panel"] == {} and closed["disabled"] == [] and closed["fallback"] is None
    [reset] = run_all_in_one([(["twitter-sotwe", "youtube"], "https://x.com/home", ["reddit"])], steps=[["menu"], ["click", "Defaults"], ["click", "Save & reload"]])
    assert reset["stored"] == [] and reset["disabled"] == [] and reset["reloaded"]
    assert reset["fallback"] == {"mode": "all", "timeout": 2500}


FALLBACK_DEFAULTS = {"fallback-mode": "all", "fallback-timeout": "2500"}


@needs_node
def test_panel_saves_fallback_options():
    steps = [["menu"], ["pick", "fallback-mode", "primary"], ["pick", "fallback-timeout", "1500"], ["click", "Save & reload"]]
    [saved] = run_all_in_one([([], "https://x.com/home")], steps=steps)
    assert saved["fallback"] == {"mode": "primary", "timeout": 1500} and saved["reloaded"] and not saved["warnings"]
    # Saved options show when the panel opens again; unknown values fall back to the defaults.
    [shown] = run_all_in_one([([], "https://x.com/home", [], {"fallback": {"mode": "direct", "timeout": 5000}})], steps=[["menu"]])
    assert {k: shown["panel"][k] for k in FALLBACK_DEFAULTS} == {"fallback-mode": "direct", "fallback-timeout": "5000"}
    [bad] = run_all_in_one([([], "https://x.com/home", [], {"fallback": {"mode": "x", "timeout": 7}})], steps=[["menu"]])
    assert {k: bad["panel"][k] for k in FALLBACK_DEFAULTS} == FALLBACK_DEFAULTS


@needs_node
def test_menu_is_reachable_on_provider_pages_after_a_redirect():
    """After a redirect the user lands on a provider, so the menu must be there and nothing may redirect."""
    from scripts.generate_filters import load_config as stable_config
    from scripts.generate_filters import menu_match_patterns, provider_hosts, with_toggles

    every = with_toggles(next(f for f in stable_config()["filters"] if f["name"] == "all-in-one"))
    header = ALL_IN_ONE.read_text().split("// ==/UserScript==")[0]
    matches = re.findall(r"// @match        (\S+)\n", header)
    assert matches == menu_match_patterns(every) and len(matches) == len(set(matches))
    hosts = provider_hosts(every)
    for host in hosts:
        assert any(re.fullmatch(p.replace(".", r"\.").replace("*://*\\.", r"https://([^/]+\.)?").replace("/*", "/.*"), f"https://{host}/x") for p in matches), host
    urls = [f"https://{host}/nasa/status/1" for host in hosts]
    for enabled in ([], TOGGLE_IDS):
        results = run_all_in_one([(enabled, url) for url in urls])
        assert [r["target"] for r in results] == urls
        assert all(r["menu"] == MENU for r in results)


@needs_node
def test_stable_platforms_can_be_switched_off_from_the_panel():
    results = run_all_in_one([
        ([], "https://www.reddit.com/r/python/", ["reddit"]),
        ([], "https://x.com/nasa", ["tiktok"]),
        # An experimental viewer still works for a platform whose stable provider is off.
        (["twitter-sotwe"], "https://x.com/nasa", ["twitter"]),
    ])
    assert [r["target"] for r in results] == ["https://www.reddit.com/r/python/", "https://xitter.cf/nasa", "https://www.sotwe.com/nasa"]
    # Switching off needs no warning; switching back on clears it.
    [off] = run_all_in_one([([], "https://x.com/home")], steps=[["menu"], ["pick", "reddit", ""], ["click", "Save & reload"]], confirmed=False)
    assert off["disabled"] == ["reddit"] and off["reloaded"] and not off["warnings"]
    [on] = run_all_in_one([([], "https://x.com/home", ["reddit", "tiktok"])], steps=[["menu"], ["pick", "reddit", "reddit:old"], ["click", "Save & reload"]])
    assert on["disabled"] == ["tiktok"] and on["reloaded"]


@needs_node
def test_page_opened_from_its_provider_is_kept():
    """Another script on Old Reddit sending the user back to new Reddit must not loop."""
    url = "https://reddit.com/r/python/comments/abc/title/"
    [kept] = run_all_in_one([([], url)], referrer="https://old.reddit.com/r/python/comments/abc/title/")
    assert kept["target"] == url
    # A referrer from an unrelated site, or from another platform's provider, still redirects.
    for referrer in ("https://www.google.com/", "https://xitter.cf/nasa"):
        [moved] = run_all_in_one([([], url)], referrer=referrer)
        assert moved["target"] == "https://old.reddit.com/r/python/comments/abc/title/"
