<div align="center">

<img src="assets/icon.svg" alt="Access Redirector icon" width="112" height="112">

# Access Redirector for AdGuard

**Open X, Instagram, TikTok, Reddit and paywalled articles in lighter, login-free alternatives, natively in AdGuard.**

[![Validate filters](https://github.com/lucasvhol/adguard-access-redirector/actions/workflows/validate.yml/badge.svg?branch=main)](https://github.com/lucasvhol/adguard-access-redirector/actions/workflows/validate.yml)
[![Version](https://img.shields.io/badge/dynamic/toml?url=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Fadguard-access-redirector%2Fmain%2Fpyproject.toml&query=%24.project.version&label=version&color=7c3aed)](https://github.com/lucasvhol/adguard-access-redirector/commits/main)
[![License: MIT](https://img.shields.io/github/license/lucasvhol/adguard-access-redirector?color=0ea5e9)](LICENSE)
[![AdGuard filter](https://img.shields.io/badge/AdGuard-%24urltransform-68bc71)](https://adguard.com/kb/general/ad-filtering/create-own-filters/#urltransform-modifier)

[Install](#quick-install) · [Fallbacks](#when-a-provider-goes-down) · [What is redirected](#what-is-redirected) · [Limitations](#known-limitations) · [Development](#development)

</div>

---

Access Redirector is a set of AdGuard filter lists built only from native `$urltransform` rules. There are no userscripts, no extensions and nothing running in the page. When you open a post, profile or article, AdGuard rewrites the address before the request leaves the browser and you land on the alternative directly.

## Quick install

Click a link, turn on **Trusted** in AdGuard's dialog, and save. Pick **one column per platform**, never both.

| Platform | Main list | Fallback list (auto-failover) |
|---|---|---|
| <img src="https://www.google.com/s2/favicons?domain=x.com&sz=32" width="16" height="16" alt=""> **X / Twitter** | <img src="https://www.google.com/s2/favicons?domain=xitter.cf&sz=32" width="16" height="16" alt=""> [Xitter](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Fadguard-access-redirector%2Fmain%2Ffilters%2Ftwitter.txt&title=Access%20Redirector%20-%20twitter) | <img src="https://www.google.com/s2/favicons?domain=fastsi.de&sz=32" width="16" height="16" alt=""> [Nitter via Fastside](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Fadguard-access-redirector%2Fmain%2Ffilters%2Ftwitter-fastside.txt&title=Access%20Redirector%20-%20twitter-fastside) |
| <img src="https://www.google.com/s2/favicons?domain=instagram.com&sz=32" width="16" height="16" alt=""> **Instagram** | <img src="https://www.google.com/s2/favicons?domain=imginn.com&sz=32" width="16" height="16" alt=""> [Imginn](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Fadguard-access-redirector%2Fmain%2Ffilters%2Finstagram.txt&title=Access%20Redirector%20-%20instagram) | <img src="https://www.google.com/s2/favicons?domain=fastsi.de&sz=32" width="16" height="16" alt=""> [KittyGram via Fastside](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Fadguard-access-redirector%2Fmain%2Ffilters%2Finstagram-fastside.txt&title=Access%20Redirector%20-%20instagram-fastside) |
| <img src="https://www.google.com/s2/favicons?domain=tiktok.com&sz=32" width="16" height="16" alt=""> **TikTok** | <img src="https://www.google.com/s2/favicons?domain=exporttok.com&sz=32" width="16" height="16" alt=""> [ExportTok](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Fadguard-access-redirector%2Fmain%2Ffilters%2Ftiktok.txt&title=Access%20Redirector%20-%20tiktok) | <img src="https://www.google.com/s2/favicons?domain=fastsi.de&sz=32" width="16" height="16" alt=""> [ProxiTok via Fastside](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Fadguard-access-redirector%2Fmain%2Ffilters%2Ftiktok-fastside.txt&title=Access%20Redirector%20-%20tiktok-fastside) |
| <img src="https://www.google.com/s2/favicons?domain=reddit.com&sz=32" width="16" height="16" alt=""> **Reddit** | <img src="https://www.google.com/s2/favicons?domain=old.reddit.com&sz=32" width="16" height="16" alt=""> [Old Reddit](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Fadguard-access-redirector%2Fmain%2Ffilters%2Freddit.txt&title=Access%20Redirector%20-%20reddit) | <img src="https://www.google.com/s2/favicons?domain=fastsi.de&sz=32" width="16" height="16" alt=""> [Redlib via Fastside](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Fadguard-access-redirector%2Fmain%2Ffilters%2Freddit-redlib.txt&title=Access%20Redirector%20-%20reddit-redlib) |
| 📦 **X + Instagram + TikTok** | [social-media](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Fadguard-access-redirector%2Fmain%2Ffilters%2Fsocial-media.txt&title=Access%20Redirector%20-%20social-media) | [social-media-fastside](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Fadguard-access-redirector%2Fmain%2Ffilters%2Fsocial-media-fastside.txt&title=Access%20Redirector%20-%20social-media-fastside) |

The **main list** sends you to one fixed provider. The **fallback list** sends you through [Fastside](https://github.com/cofob/fastside), which health-checks every public instance of that frontend every few minutes and forwards you to one that is up. Use it when the main provider is down, rate-limited or blocked on your network.

### Articles

Pick **at most one** reader.

| Reader | Best for | Subscribe |
|---|---|---|
| <img src="https://www.google.com/s2/favicons?domain=archive.is&sz=32" width="16" height="16" alt=""> **archive.today (.is)** | Latest snapshot, best coverage of hard paywalls | [archive](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Fadguard-access-redirector%2Fmain%2Ffilters%2Farchive.txt&title=Access%20Redirector%20-%20archive) |
| <img src="https://www.google.com/s2/favicons?domain=archive.ph&sz=32" width="16" height="16" alt=""> **archive.today (.ph)** | Same archive on a mirror domain, for when .is does not resolve | [archive-ph](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Fadguard-access-redirector%2Fmain%2Ffilters%2Farchive-ph.txt&title=Access%20Redirector%20-%20archive-ph) |
| <img src="https://www.google.com/s2/favicons?domain=smry.ai&sz=32" width="16" height="16" alt=""> **SMRY** | Reader view with summary | [smry](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Fadguard-access-redirector%2Fmain%2Ffilters%2Fsmry.txt&title=Access%20Redirector%20-%20smry) |
| <img src="https://www.google.com/s2/favicons?domain=unwall.app&sz=32" width="16" height="16" alt=""> **UnWall** | Reader view | [unwall](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Fadguard-access-redirector%2Fmain%2Ffilters%2Funwall.txt&title=Access%20Redirector%20-%20unwall) |

> [!IMPORTANT]
> `$urltransform` only runs in **trusted** filters. Without **Trusted** the list loads but does nothing. You need AdGuard for Windows / Mac / Android with CoreLibs 1.17 or newer, or the AdGuard Browser Extension 5.5 or newer.

<details>
<summary><b>Add by URL</b> (manual install)</summary>

<br>

Open **AdGuard → Settings → Filters → Custom filters → Add custom filter**, paste a URL, turn on **Trusted**, and save.

```text
https://raw.githubusercontent.com/lucasvhol/adguard-access-redirector/main/filters/twitter.txt
https://raw.githubusercontent.com/lucasvhol/adguard-access-redirector/main/filters/twitter-fastside.txt
https://raw.githubusercontent.com/lucasvhol/adguard-access-redirector/main/filters/instagram.txt
https://raw.githubusercontent.com/lucasvhol/adguard-access-redirector/main/filters/instagram-fastside.txt
https://raw.githubusercontent.com/lucasvhol/adguard-access-redirector/main/filters/tiktok.txt
https://raw.githubusercontent.com/lucasvhol/adguard-access-redirector/main/filters/tiktok-fastside.txt
https://raw.githubusercontent.com/lucasvhol/adguard-access-redirector/main/filters/reddit.txt
https://raw.githubusercontent.com/lucasvhol/adguard-access-redirector/main/filters/reddit-redlib.txt
https://raw.githubusercontent.com/lucasvhol/adguard-access-redirector/main/filters/social-media.txt
https://raw.githubusercontent.com/lucasvhol/adguard-access-redirector/main/filters/social-media-fastside.txt
https://raw.githubusercontent.com/lucasvhol/adguard-access-redirector/main/filters/archive.txt
https://raw.githubusercontent.com/lucasvhol/adguard-access-redirector/main/filters/archive-ph.txt
https://raw.githubusercontent.com/lucasvhol/adguard-access-redirector/main/filters/smry.txt
https://raw.githubusercontent.com/lucasvhol/adguard-access-redirector/main/filters/unwall.txt
```

</details>

## When a provider goes down

AdGuard cannot test whether a website is up, so a single list cannot fail over on its own. This project gives you two ways out.

| Situation | What to do |
|---|---|
| A main provider is slow or offline | Disable its list and enable the matching **fallback** list. Fastside routes you to a live instance. |
| Fastside itself is unreachable | Switch back to the main list. Main lists never go through Fastside. |
| archive.is does not open (DNS, ISP or Cloudflare resolver issue) | Use **archive-ph**. It is the same archive.today service on another domain. |
| You want a specific instance | Edit its replacement in [`config/redirector.toml`](config/redirector.toml), run the generator, and subscribe to your fork. |

### Alternatives that were evaluated

Sourced from [FMHY](https://fmhy.net/social-media-tools), [Fastside's service list](https://github.com/cofob/fastside/blob/master/services.json) and the [Nitter status page](https://status.d420.de/). A provider is only wired in when its URLs map one to one from the original site, so a redirect never lands on a search page.

| Platform | Wired in | Not wired in, and why |
|---|---|---|
| <img src="https://www.google.com/s2/favicons?domain=x.com&sz=32" width="16" height="16" alt=""> X | Xitter, Nitter via Fastside | Sotwe, TwStalker, Twitee and xTwitterViewer are closed scraper sites with no failover. Single Nitter instances come and go, which is exactly what Fastside covers. |
| <img src="https://www.google.com/s2/favicons?domain=instagram.com&sz=32" width="16" height="16" alt=""> Instagram | Imginn, KittyGram via Fastside | Dumpor and AnonyIG were not verified to mirror Instagram's paths. Proxigram has no live public instances. |
| <img src="https://www.google.com/s2/favicons?domain=tiktok.com&sz=32" width="16" height="16" alt=""> TikTok | ExportTok, ProxiTok via Fastside | Urlebird URLs need a title slug that the TikTok URL does not contain. Tikvib was not verified. |
| <img src="https://www.google.com/s2/favicons?domain=reddit.com&sz=32" width="16" height="16" alt=""> Reddit | Old Reddit, Redlib via Fastside | Photon and Eddrit run as single instances with no failover. |
| 📰 Articles | archive.today (.is, .ph), SMRY, UnWall | Bypass Paywalls Clean is an extension, not a URL service. 12ft.io is gone. Wayback rarely has paywalled text. |

## What is redirected

| Platform | Redirected | Left alone |
|---|---|---|
| **X / Twitter** | Profiles, posts (including `/photo/N`, `/video/N`, `/analytics`), `/i/web/status/ID` | Home, search, settings, messages, notifications, login, Grok, communities, lists, hashtags |
| **Instagram** | Profiles, posts, reels, `/reels/CODE`, `/tv/CODE`, username-scoped `/user/p/CODE` and `/user/reel/CODE` | Home, explore, direct, stories, share links, login and account pages |
| **TikTok** | Profiles, videos, photo posts | Short links (`vm.`, `vt.`, `/t/`), which resolve first and are then rewritten, live pages, search |
| **Reddit** | Every page on `www`, `new`, `np`, `m`, `amp`, `i` and `sh` hosts. Galleries open as their thread. | Login, settings, chat, mod tools, media, polls, notifications, compose, answers, share links (`/r/x/s/...`) |
| **Articles** | Article URLs on 14 publishers, with tracking parameters (`utm_*`, `fbclid`, `gclid`, `igsh`, `ttclid`, `source`) removed | Section and home pages, and any article URL with a parameter not on that list |

Supported publishers are Folha, O Globo, Valor, The New York Times, Bloomberg, Financial Times, The Economist, Wired, The Atlantic, Scientific American, Harvard Business Review, The Washington Post, The Telegraph and Fortune.

To stay on new Reddit for one page, add `?new_reddit=true` to the address.

## Compatibility

| Platform | Support |
|---|---|
| AdGuard for Windows, Mac, Android (CoreLibs 1.17+) | ✅ |
| AdGuard Browser Extension 5.5+ (MV2 and MV3) | ✅ Rules stay RE2-compatible for MV3 |
| AdGuard for iOS, Safari, AdGuard DNS, AdGuard Home | ❌ No `$urltransform` |
| uBlock Origin, Brave, other blockers | ❌ `$urltransform` is AdGuard-only |

## Known limitations

- **Privacy.** Redirects send the page URL to the provider you chose. Fallback lists also send it to Fastside. Review their privacy practices before subscribing.
- **No uptime detection.** A filter cannot see whether a provider is up. That is why every platform has a fallback list.
- **Instagram.** Imginn shows every post type under `/p/`, so reels open there too. Stories and highlights are not redirected.
- **TikTok.** ProxiTok needs a username, so `tiktok.com/@/video/ID` links stay on TikTok in the fallback list.
- **Articles.** Patterns are conservative per publisher and are not live-verified one by one. archive.today shows its newest snapshot, so a breaking story may not be archived yet. Only use content you are entitled to read.
- **Tests.** The test suite simulates AdGuard's documented matching rules against the generated lists. It does not run the AdGuard engine, so a quick check in a real browser after changes is still worthwhile.

## Troubleshooting

<details>
<summary><b>Nothing is redirected</b></summary>

<br>

Check that the list is marked **Trusted**, that AdGuard is up to date (see [Compatibility](#compatibility)), and reload the tab. `$urltransform` rules only apply to page loads, not to links already open.

</details>

<details>
<summary><b>The alternative site shows an error</b></summary>

<br>

The provider is down or rate-limited. Switch that platform to its fallback list, see [When a provider goes down](#when-a-provider-goes-down).

</details>

<details>
<summary><b>I need the original site for one page</b></summary>

<br>

Pause AdGuard protection for that site, or add `@@||example.com^$urltransform` to your user rules. For Reddit, add `?new_reddit=true` to the address.

</details>

## Development

Everything is generated from one file, [`config/redirector.toml`](config/redirector.toml). It holds the version, every platform's routes and reserved paths, every provider's replacement URLs and the list of published filters. Patterns are written with plain `/`; the generator adds AdGuard escaping.

```bash
uv run python scripts/generate_filters.py           # regenerate filters/*.txt
uv run python scripts/generate_filters.py --check   # fail if filters/ is stale (CI)
uv run pytest -q                                     # simulate every filter against real URLs
uv run ruff check .
```

| Path | Purpose |
|---|---|
| `config/redirector.toml` | Version, routes, reserved paths, providers and filter definitions |
| `scripts/generate_filters.py` | Builds `filters/*.txt`, with `--check` for CI |
| `tests/test_rules.py` | Parses the generated lists and simulates AdGuard matching, exceptions and redirect loops |
| `filters/` | Generated subscriptions (committed, never edit by hand) |
| `assets/` | Project icon |

To add a provider, add a `[platforms.<id>.providers.<name>]` table with one replacement per route, add a `[[filters]]` entry, regenerate, and add test cases. Existing filter file names must never change, because they are subscription URLs.

## Credits

- [AdGuard `$urltransform` documentation](https://adguard.com/kb/general/ad-filtering/create-own-filters/#urltransform-modifier)
- [Fastside](https://github.com/cofob/fastside), [Nitter](https://github.com/zedeus/nitter), [KittyGram](https://codeberg.org/irelephant/kittygram), [ProxiTok](https://github.com/pablouser1/ProxiTok), [Redlib](https://github.com/redlib-org/redlib)
- [Old Reddit Redirect](https://github.com/tom-james-watson/old-reddit-redirect) for the list of Reddit pages old Reddit cannot show
- [FMHY](https://fmhy.net/) for the provider survey

## License

[MIT](LICENSE) © 2026 lucasvhol
