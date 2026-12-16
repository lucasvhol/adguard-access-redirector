<div align="center">

<img src="assets/icon.svg" alt="Reroute Web icon" width="112" height="112">

# Reroute Web

**Open X, Instagram, TikTok, Reddit and paywalled articles in lighter, login-free alternatives, with automatic backups when one is offline.**

[![Validate filters](https://github.com/lucasvhol/reroute-web/actions/workflows/validate.yml/badge.svg?branch=main)](https://github.com/lucasvhol/reroute-web/actions/workflows/validate.yml)
[![Version](https://img.shields.io/badge/dynamic/toml?url=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Fpyproject.toml&query=%24.project.version&label=version&color=7c3aed)](https://github.com/lucasvhol/reroute-web/commits/main)
[![License: MIT](https://img.shields.io/github/license/lucasvhol/reroute-web?color=0ea5e9)](LICENSE)
[![Userscript](https://img.shields.io/badge/userscript-Tampermonkey%20%7C%20Violentmonkey-f7b500)](#userscripts)
[![AdGuard filter](https://img.shields.io/badge/AdGuard-%24urltransform-68bc71)](#quick-install)
[![uBlock Origin](https://img.shields.io/badge/uBlock%20Origin-list-800000)](#ublock-origin)

[Install](#quick-install) · [Userscripts](#userscripts) · [uBlock Origin](#ublock-origin) · [Backups](#when-a-provider-goes-down) · [Experimental](#experimental-lists) · [What is redirected](#what-is-redirected) · [Limitations](#known-limitations) · [Development](#development)

</div>

---

Reroute Web sends posts, profiles and articles to alternative frontends and readers, such as Nitter, Imginn, Old Reddit and archive.today. Every redirect is generated from one set of rules and ships in three formats, so it works with the blocker you already use:

- **AdGuard** lists built only from native `$urltransform` rules. AdGuard rewrites the address before the request leaves the browser, so you land on the alternative directly.
- **Userscripts** for Tampermonkey and Violentmonkey, in any browser.
- **uBlock Origin** lists, through a small scriptlet.

Userscripts and uBO lists also have [automatic backups](#when-a-provider-goes-down): when a provider is offline they send you to the next one.

> [!NOTE]
> This project used to be called **Access Redirector for AdGuard** (`adguard-access-redirector`). GitHub redirects the old links, so existing subscriptions keep updating, but new installs should use the links below. File names did not change.

| You use | Install | Backup when a provider is offline |
|---|---|---|
| AdGuard (apps or browser extension) | [AdGuard lists](#quick-install) | Switch to the fallback list by hand, or run the userscript in AdGuard instead |
| Tampermonkey, Violentmonkey | [Userscripts](#userscripts) | ✅ Automatic |
| uBlock Origin (Firefox) | [uBO lists](#ublock-origin) + one advanced setting | ✅ Automatic |
| uBlock Origin Lite, Brave | [Userscripts](#userscripts) through Tampermonkey | ✅ Automatic |

## Quick install

### AdGuard

Click a link, turn on **Trusted** in AdGuard's dialog, and save. Pick **one column per platform**, never both.

| Platform | Main list | Fallback list (auto-failover) |
|---|---|---|
| <img src="https://www.google.com/s2/favicons?domain=x.com&sz=32" width="16" height="16" alt=""> **X / Twitter** | <img src="https://www.google.com/s2/favicons?domain=xitter.cf&sz=32" width="16" height="16" alt=""> [Xitter](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Ffilters%2Ftwitter.txt&title=Access%20Redirector%20-%20twitter) | <img src="https://www.google.com/s2/favicons?domain=fastsi.de&sz=32" width="16" height="16" alt=""> [Nitter via Fastside](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Ffilters%2Ftwitter-fastside.txt&title=Access%20Redirector%20-%20twitter-fastside) |
| <img src="https://www.google.com/s2/favicons?domain=instagram.com&sz=32" width="16" height="16" alt=""> **Instagram** | <img src="https://www.google.com/s2/favicons?domain=imginn.com&sz=32" width="16" height="16" alt=""> [Imginn](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Ffilters%2Finstagram.txt&title=Access%20Redirector%20-%20instagram) | <img src="https://www.google.com/s2/favicons?domain=fastsi.de&sz=32" width="16" height="16" alt=""> [KittyGram via Fastside](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Ffilters%2Finstagram-fastside.txt&title=Access%20Redirector%20-%20instagram-fastside) |
| <img src="https://www.google.com/s2/favicons?domain=tiktok.com&sz=32" width="16" height="16" alt=""> **TikTok** | <img src="https://www.google.com/s2/favicons?domain=exporttok.com&sz=32" width="16" height="16" alt=""> [ExportTok](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Ffilters%2Ftiktok.txt&title=Access%20Redirector%20-%20tiktok) | <img src="https://www.google.com/s2/favicons?domain=fastsi.de&sz=32" width="16" height="16" alt=""> [ProxiTok via Fastside](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Ffilters%2Ftiktok-fastside.txt&title=Access%20Redirector%20-%20tiktok-fastside) |
| <img src="https://www.google.com/s2/favicons?domain=reddit.com&sz=32" width="16" height="16" alt=""> **Reddit** | <img src="https://www.google.com/s2/favicons?domain=old.reddit.com&sz=32" width="16" height="16" alt=""> [Old Reddit](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Ffilters%2Freddit.txt&title=Access%20Redirector%20-%20reddit) | <img src="https://www.google.com/s2/favicons?domain=fastsi.de&sz=32" width="16" height="16" alt=""> [Redlib via Fastside](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Ffilters%2Freddit-redlib.txt&title=Access%20Redirector%20-%20reddit-redlib) |
| 📦 **X + Instagram + TikTok** | [social-media](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Ffilters%2Fsocial-media.txt&title=Access%20Redirector%20-%20social-media) | [social-media-fastside](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Ffilters%2Fsocial-media-fastside.txt&title=Access%20Redirector%20-%20social-media-fastside) |

The **main list** sends you to one fixed provider. The **fallback list** sends you through [Fastside](https://github.com/cofob/fastside), which health-checks every public instance of that frontend every few minutes and forwards you to one that is up. Use it when the main provider is down, rate-limited or blocked on your network.

#### Articles

Pick **at most one** reader.

| Reader | Best for | Subscribe |
|---|---|---|
| <img src="https://www.google.com/s2/favicons?domain=archive.is&sz=32" width="16" height="16" alt=""> **archive.today (.is)** | Latest snapshot, best coverage of hard paywalls | [archive](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Ffilters%2Farchive.txt&title=Access%20Redirector%20-%20archive) |
| <img src="https://www.google.com/s2/favicons?domain=archive.ph&sz=32" width="16" height="16" alt=""> **archive.today (.ph)** | Same archive on a mirror domain, for when .is does not resolve | [archive-ph](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Ffilters%2Farchive-ph.txt&title=Access%20Redirector%20-%20archive-ph) |
| <img src="https://www.google.com/s2/favicons?domain=smry.ai&sz=32" width="16" height="16" alt=""> **SMRY** | Reader view with summary | [smry](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Ffilters%2Fsmry.txt&title=Access%20Redirector%20-%20smry) |
| <img src="https://www.google.com/s2/favicons?domain=unwall.app&sz=32" width="16" height="16" alt=""> **UnWall** | Reader view | [unwall](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Ffilters%2Funwall.txt&title=Access%20Redirector%20-%20unwall) |

> [!IMPORTANT]
> `$urltransform` only runs in **trusted** filters. Without **Trusted** the list loads but does nothing. You need AdGuard for Windows / Mac / Android with CoreLibs 1.17 or newer, or the AdGuard Browser Extension 5.5 or newer.

<details>
<summary><b>Add by URL</b> (manual install)</summary>

<br>

Open **AdGuard → Settings → Filters → Custom filters → Add custom filter**, paste a URL, turn on **Trusted**, and save.

```text
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/twitter.txt
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/twitter-fastside.txt
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/instagram.txt
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/instagram-fastside.txt
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/tiktok.txt
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/tiktok-fastside.txt
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/reddit.txt
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/reddit-redlib.txt
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/social-media.txt
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/social-media-fastside.txt
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/archive.txt
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/archive-ph.txt
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/smry.txt
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/unwall.txt
```

</details>

## Userscripts

For uBlock Origin, Brave or any browser without AdGuard, install a userscript manager and open the userscript with the same name as the list you would have picked. The manager shows an install page and keeps it updated. The same rule applies: **one script per platform**, never a main and a fallback together, and never alongside the AdGuard list.

| Manager | Support |
|---|---|
| [Tampermonkey](https://www.tampermonkey.net/) (Chrome, Edge, Firefox, Safari) | ✅ On Chrome 138+ turn on **Allow user scripts** in the extension's details |
| [Violentmonkey](https://violentmonkey.github.io/) (Firefox) | ✅ |
| Violentmonkey (Chrome, Brave, Edge) | ❌ Still Manifest V2, which current Chromium browsers no longer run. Use Tampermonkey |
| Greasemonkey 4 | ⚠️ Page loads are redirected; in-app navigation only on browsers with the Navigation API |

```text
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/twitter.user.js
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/twitter-fastside.user.js
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/instagram.user.js
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/instagram-fastside.user.js
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/tiktok.user.js
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/tiktok-fastside.user.js
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/reddit.user.js
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/reddit-redlib.user.js
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/social-media.user.js
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/social-media-fastside.user.js
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/archive.user.js
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/archive-ph.user.js
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/smry.user.js
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/unwall.user.js
```

How it differs from the AdGuard lists:

- **Automatic backups.** Before leaving, the script checks that the provider answers and moves on to its [backups](#when-a-provider-goes-down) if it does not. The manager shows the backup hosts (`@connect`) on the install page, which the check needs.
- **It runs after the request.** A userscript cannot rewrite a request, so the original site starts loading and is replaced at `document-start`, before it renders. You may see the original address for a moment.
- **It also catches in-app navigation.** X, Instagram, TikTok and Reddit change pages without reloading. AdGuard only sees real page loads, but the userscript also redirects these, using the Navigation API, or `history.pushState` where that API is missing.
- **Same rules, same exceptions.** Each script carries the exact patterns, replacements, reserved paths and `?new_reddit=true` escape hatch of its list, and the test suite runs every filter test case against the generated scripts.
- **Opting out for one page.** Disable the script for that site in your manager.

## uBlock Origin

uBlock Origin cannot send a page to another site with a filter: its `$uritransform` only changes the path and query, and `$urlskip` only extracts an address already inside the URL. So the uBO lists use a small scriptlet, the same engine as the userscripts, which uBO loads from this repository once you point an advanced setting at it. Backups work the same way as in the userscripts.

1. In the uBO dashboard, open **Settings**, tick **I am an advanced user**, and click the cogs next to it.
2. Set `userResourcesLocation` to the URL below. If it already holds a URL, add this one after a space. Click **Apply changes**.

   ```text
   https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/reroute-web.resources.js
   ```

3. Open **Filter lists**, tick **Import** at the bottom, paste one list URL per platform, and click **Apply changes**. The same rule applies: **one list per platform**, and not together with the userscript.

```text
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/twitter.txt
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/twitter-fastside.txt
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/instagram.txt
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/instagram-fastside.txt
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/tiktok.txt
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/tiktok-fastside.txt
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/reddit.txt
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/reddit-redlib.txt
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/social-media.txt
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/social-media-fastside.txt
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/archive.txt
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/archive-ph.txt
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/smry.txt
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/unwall.txt
```

| Blocker | Support |
|---|---|
| uBlock Origin (Firefox, and MV2 builds elsewhere) | ✅ |
| uBlock Origin Lite (Chrome, Edge, Brave and other Manifest V3 browsers) | ❌ No custom scriptlets. Use the [userscripts](#userscripts) with Tampermonkey |
| Brave Shields | ❌ Use the [userscripts](#userscripts) |

If nothing happens, open **Filter lists**, click **Purge all caches**, then **Update now**, so uBO downloads the scriptlet file. Like the userscripts, the scriptlet runs once the page starts loading, so the original address may show for a moment.

## When a provider goes down

Every provider has an ordered list of backups in [`config/redirector.toml`](config/redirector.toml).

| Provider | Backups, in order |
|---|---|
| Xitter | XCancel, nitter.net, Nitter via Fastside |
| Nitter via Fastside | XCancel, nitter.net, Xitter |
| Imginn | KittyGram via Fastside |
| KittyGram via Fastside | Imginn |
| ExportTok | ProxiTok via Fastside (not for `@/video/ID` links, which ProxiTok cannot open) |
| ProxiTok via Fastside | ExportTok |
| Old Reddit | None, it is Reddit itself |
| Redlib via Fastside | Old Reddit |
| archive.today (.is) | archive.ph, archive.li, archive.md |
| archive.today (.ph) | archive.is, archive.li, archive.md |
| SMRY | UnWall, archive.is, archive.ph |
| UnWall | SMRY, archive.is, archive.ph |

**Userscripts and uBO lists switch on their own.** Before leaving the page, they send a `HEAD` request to the provider's home page (never the address you are opening). A provider that does not answer within 4 seconds, or answers with a server error or 429, is skipped and the next backup is tried. Results are remembered for each site in its `localStorage`: a working provider for 30 minutes, a failed one for 10, so most redirects need no check at all. If every provider is down you stay on the original page. Userscripts read the status code through the manager; the uBO scriptlet can only tell whether the server answered at all.

**AdGuard lists cannot switch on their own.** `$urltransform` rewrites the request before it is sent and cannot test whether a site is up. You have three ways out:

| Situation | What to do |
|---|---|
| You want automatic backups in AdGuard | Use the userscript instead of the list. AdGuard for Windows, Mac and Android can install it under **Extensions**, or use Tampermonkey next to the AdGuard browser extension. |
| A main provider is slow or offline | Disable its list and enable the matching **fallback** list. Fastside routes you to a live instance. |
| Fastside itself is unreachable | Switch back to the main list. Main lists never go through Fastside. |
| archive.is does not open (DNS, ISP or Cloudflare resolver issue) | Use **archive-ph**. It is the same archive.today service on another domain. |
| You want a specific instance | Edit its replacement in [`config/redirector.toml`](config/redirector.toml), run the generator, and subscribe to your fork. |

### Alternatives that were evaluated

Sourced from [FMHY](https://fmhy.net/social-media-tools), [Fastside's service list](https://github.com/cofob/fastside/blob/master/services.json) and the [Nitter status page](https://status.d420.de/). A provider is only wired in when its URLs map one to one from the original site, so a redirect never lands on a search page.

| Platform | Wired in | Not wired in, and why |
|---|---|---|
| <img src="https://www.google.com/s2/favicons?domain=x.com&sz=32" width="16" height="16" alt=""> X | Xitter, Nitter via Fastside; XCancel and nitter.net as backups | Sotwe, TwStalker, Twitee and xTwitterViewer are closed scraper sites with no failover. Other single Nitter instances come and go, which is exactly what Fastside covers. |
| <img src="https://www.google.com/s2/favicons?domain=instagram.com&sz=32" width="16" height="16" alt=""> Instagram | Imginn, KittyGram via Fastside | Dumpor and AnonyIG were not verified to mirror Instagram's paths. Proxigram has no live public instances. |
| <img src="https://www.google.com/s2/favicons?domain=tiktok.com&sz=32" width="16" height="16" alt=""> TikTok | ExportTok, ProxiTok via Fastside | Urlebird URLs need a title slug that the TikTok URL does not contain. Tikvib was not verified. |
| <img src="https://www.google.com/s2/favicons?domain=reddit.com&sz=32" width="16" height="16" alt=""> Reddit | Old Reddit, Redlib via Fastside | Photon and Eddrit run as single instances with no failover. |
| 📰 Articles | archive.today (.is, .ph; .li and .md as backups), SMRY, UnWall | Bypass Paywalls Clean is an extension, not a URL service. 12ft.io is gone. Wayback rarely has paywalled text. |

## Experimental lists

> [!WARNING]
> Experimental lists send you to closed scraper sites and single-instance frontends found on [FMHY's social media tools](https://fmhy.net/social-media-tools). Their URL mappings were checked against each site's own links or source code, but not every provider was opened in a real browser, and some may stop working without notice. They are published separately so the stable lists above never change because of them. Do not combine an experimental list with the stable list for the same platform.

| List | Sends you to | How | Backups | AdGuard |
|---|---|---|---|---|
| `twitter-twstalker` | TwStalker | Same paths (`/user`, `/user/status/ID`) | XCancel, nitter.net | ✅ |
| `twitter-sotwe` | Sotwe | Profiles only; Sotwe has no post pages | TwStalker | ✅ |
| `instagram-dumpor` | Dumpor | Profiles at `/v/user/`; posts stay on Instagram | Imginn | ✅ |
| `instagram-anonyig` | AnonyIG | [Search box handoff](#search-box-handoff), profiles | Imginn | ✅ |
| `tiktok-einzz` | EinzzTools | [Search box handoff](#search-box-handoff), profiles and videos | ExportTok | ✅ |
| `tiktok-tikvib` | TikVib | [Search box handoff](#search-box-handoff), profiles and videos | ExportTok | ✅ |
| `tiktok-peekprofile` | PeekProfile | [Search box handoff](#search-box-handoff), profiles | ExportTok | ✅ |
| `facebook` | PeekVoya | [Search box handoff](#search-box-handoff), public profiles and pages (`/name`, `profile.php?id=N`) | None | ✅ |
| `pinterest` | [Pinless](https://github.com/bunk-im/pinless) | Pins, profiles and boards on pinterest.com and 10 country domains | Other Pinless instances | ✅ |
| `tumblr` | [PriviBlur](https://github.com/syeopite/priviblur) via Fastside | Blogs and posts on `www.tumblr.com/blog` and `blog.tumblr.com` | pb.bloat.cat | ✅ |
| `youtube` | [Invidious](https://invidious.io/) via Fastside | Videos, Shorts, `youtu.be`, `@handle` and `/channel/` pages, playlists. Embeds and YouTube Music are left alone | Piped via Fastside | ✅ |
| `twitch` | [SafeTwitch](https://codeberg.org/dragongoose/safetwitch) via Fastside | Channels, VODs, clips | Twineo | ✅ |
| `bluesky` | [WitchSky](https://witchsky.app/) | Profiles and posts, same paths | Skyview (posts) | ✅ |
| `telegram` | `t.me/s/` web preview | Public channels and their posts; invite links are left alone | None | ❌ Needs the loop guard below |
| `new-platforms` | All of the above for Facebook, Pinterest, Tumblr, Twitch, Bluesky and Telegram | | | ✅ (without Telegram) |

**uBlock Origin** uses its own scriptlet file for experimental lists. Add this URL to `userResourcesLocation` next to the stable one (separated by a space):

```text
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/experimental/reroute-web-experimental.resources.js
```

<details>
<summary><b>AdGuard list URLs</b> (turn on <b>Trusted</b>)</summary>

```text
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/experimental/twitter-twstalker.txt
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/experimental/twitter-sotwe.txt
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/experimental/instagram-dumpor.txt
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/experimental/instagram-anonyig.txt
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/experimental/tiktok-einzz.txt
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/experimental/tiktok-tikvib.txt
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/experimental/tiktok-peekprofile.txt
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/experimental/facebook.txt
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/experimental/pinterest.txt
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/experimental/tumblr.txt
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/experimental/youtube.txt
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/experimental/twitch.txt
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/experimental/bluesky.txt
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/experimental/new-platforms.txt
```

</details>

<details>
<summary><b>Userscript URLs</b></summary>

```text
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/twitter-twstalker.user.js
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/twitter-sotwe.user.js
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/instagram-dumpor.user.js
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/instagram-anonyig.user.js
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/tiktok-einzz.user.js
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/tiktok-tikvib.user.js
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/tiktok-peekprofile.user.js
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/facebook.user.js
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/pinterest.user.js
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/tumblr.user.js
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/youtube.user.js
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/twitch.user.js
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/bluesky.user.js
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/telegram.user.js
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/new-platforms.user.js
```

</details>

<details>
<summary><b>uBlock Origin list URLs</b></summary>

```text
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/experimental/twitter-twstalker.txt
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/experimental/twitter-sotwe.txt
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/experimental/instagram-dumpor.txt
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/experimental/instagram-anonyig.txt
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/experimental/tiktok-einzz.txt
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/experimental/tiktok-tikvib.txt
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/experimental/tiktok-peekprofile.txt
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/experimental/facebook.txt
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/experimental/pinterest.txt
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/experimental/tumblr.txt
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/experimental/youtube.txt
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/experimental/twitch.txt
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/experimental/bluesky.txt
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/experimental/telegram.txt
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/experimental/new-platforms.txt
```

</details>

### Search box handoff

EinzzTools, TikVib, PeekProfile, AnonyIG and PeekVoya have **no address for a profile or video**. They only have a search box. A redirect alone would land you on their home page, so these lists do two things:

1. The redirect rule sends you to `https://viewer/#reroute=VALUE`, where `VALUE` is a cleaned TikTok, Instagram or Facebook address or username (tracking parameters removed). The fragment after `#` is never sent to the viewer's server.
2. A small script on the viewer's page removes the fragment, types `VALUE` into the search box and presses its button. It ships inside the same userscript, uBO list and AdGuard list (as a trusted `#%#` JavaScript rule), so one subscription covers both steps.

The script only fills the search box. It never reads cookies, never touches EinzzTools' optional **TikTok session ID** field, and sends nothing anywhere itself. Its selectors were written from each site's public description, not from a live page, so if a viewer redesigns its form the handoff simply stops at the viewer's home page. Selectors live in `handoff` in [`config/experimental.toml`](config/experimental.toml).

### Loop guard

Telegram's `t.me/s/name` preview only exists for public channels; for users, bots and groups Telegram sends you straight back to `t.me/name`. The userscripts and uBO scriptlet remember their last redirect in the tab's `sessionStorage` for 15 seconds and keep a page they were just sent back to. AdGuard lists cannot do this, so Telegram is userscript and uBO only.

### Not wired in

| Provider (FMHY) | Why |
|---|---|
| Twitee, xTwitterViewer | No public URL format found for profiles or posts |
| Urlebird | Video URLs need a title slug the TikTok URL does not contain |
| Tumgik, Tumlook | Blog pages only and could not be verified (Tumgik disallows automated access) |
| Binternet, PinLite | Pinless covers the same pages with an open-source, multi-instance backend |
| Materialious, TypeType, Pigeonduck, FocusTube | Single instances; Invidious via Fastside covers YouTube with failover |
| TwitchUnblock | A player for Twitch itself, not a URL frontend |
| BskyViewer | Search box only, and Bluesky already shows most profiles without an account |
| MikuInvidious (Bilibili) | No live public instances in Fastside |
| FB Login Wall Remover, Bilibili scripts | Userscripts of their own; install them directly |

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
| uBlock Origin (Firefox) | ✅ Through the [uBO lists](#ublock-origin) and their scriptlet |
| uBlock Origin Lite, Brave, other blockers | ❌ Use the [userscripts](#userscripts) |
| Tampermonkey, Violentmonkey (Firefox) | ✅ Through the [userscripts](#userscripts) |

## Known limitations

- **Privacy.** Redirects send the page URL to the provider you chose. Fallback lists also send it to Fastside. The backup check in userscripts and uBO lists contacts each provider's home page without the URL, which still tells the provider your IP address. Review their privacy practices before subscribing.
- **No uptime detection in AdGuard lists.** A `$urltransform` filter cannot see whether a provider is up. That is why every platform has a fallback list, and why the userscripts and uBO lists check providers themselves.
- **Backup checks.** The first visit after the cache expires waits for the check, up to 4 seconds per offline provider. A provider that answers but shows its own error page (for example a Nitter instance that is rate-limited by X) counts as up.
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

Everything, AdGuard lists, userscripts and uBO lists, is generated from one file, [`config/redirector.toml`](config/redirector.toml). It holds the version, every platform's routes and reserved paths, every provider's replacement URLs and backups, and the list of published filters. Patterns are written with plain `/`; the generator adds AdGuard escaping.

```bash
uv run python scripts/generate_filters.py           # regenerate filters/, userscripts/ and ubo/
uv run python scripts/generate_filters.py --check   # fail if anything is stale (CI)
uv run pytest -q                                     # simulate every filter, run every userscript and the uBO scriptlet in Node
uv run ruff check .
```

| Path | Purpose |
|---|---|
| `config/redirector.toml` | Version, routes, reserved paths, providers and filter definitions |
| `config/experimental.toml` | Experimental providers and platforms, published under `experimental/` with their own version |
| `scripts/handoff.js` | Search box handoff for viewers without deep links (experimental lists) |
| `tests/test_experimental.py` | Experimental lists in all three formats, the loop guard and the handoff script |
| `scripts/generate_filters.py` | Builds `filters/`, `userscripts/` and `ubo/`, with `--check` for CI |
| `scripts/redirect_engine.js` | Runtime shared by the userscripts and the uBO scriptlet: rules, backups and provider checks |
| `tests/test_rules.py` | Parses the generated lists and simulates AdGuard matching, exceptions and redirect loops |
| `tests/test_userscripts.py` | Runs the generated userscripts in Node against the same cases and the backup scenarios (needs Node.js) |
| `tests/test_ubo.py` | Parses the scriptlet like uBO does and runs it in Node against the same cases |
| `filters/` | Generated subscriptions (committed, never edit by hand) |
| `userscripts/` | Generated userscripts (committed, never edit by hand) |
| `ubo/` | Generated uBO lists and the scriptlet resource file (committed, never edit by hand) |
| `assets/` | Project icon |

Experimental providers go in [`config/experimental.toml`](config/experimental.toml) instead, with cases in `tests/test_experimental.py`; promoting one means moving its table and `[[filters]]` entry to `redirector.toml`. To add a provider, add a `[platforms.<id>.providers.<name>]` table with one replacement per route, add a `[[filters]]` entry, regenerate, and add test cases. To add a backup only, add the provider table and name it in another provider's `fallbacks`. Existing filter and userscript file names must never change, because they are subscription and update URLs.

## Credits

- [AdGuard `$urltransform` documentation](https://adguard.com/kb/general/ad-filtering/create-own-filters/#urltransform-modifier)
- [Fastside](https://github.com/cofob/fastside), [Nitter](https://github.com/zedeus/nitter), [KittyGram](https://codeberg.org/irelephant/kittygram), [ProxiTok](https://github.com/pablouser1/ProxiTok), [Redlib](https://github.com/redlib-org/redlib)
- [Old Reddit Redirect](https://github.com/tom-james-watson/old-reddit-redirect) for the list of Reddit pages old Reddit cannot show
- [FMHY](https://fmhy.net/) for the provider survey

## License

[MIT](LICENSE) © 2026 lucasvhol
