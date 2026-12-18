<div align="center">

<img src="assets/icon.svg" alt="Reroute Web" width="112" height="112">

# Reroute Web

**Browse public content through alternative frontends and readers.**

Redirect social media links and supported articles with AdGuard, a userscript manager, or uBlock Origin — without installing a dedicated redirect extension.

[![Validation](https://github.com/lucasvhol/reroute-web/actions/workflows/validate.yml/badge.svg?branch=main)](https://github.com/lucasvhol/reroute-web/actions/workflows/validate.yml)
[![Version](https://img.shields.io/badge/dynamic/toml?url=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Fpyproject.toml&query=%24.project.version&label=version&color=7c3aed)](pyproject.toml)
[![License: MIT](https://img.shields.io/github/license/lucasvhol/reroute-web?color=0ea5e9)](LICENSE)

[![AdGuard](https://img.shields.io/badge/AdGuard-filters-68bc71)](#adguard)
[![Userscripts](https://img.shields.io/badge/Userscripts-MV2%20%26%20MV3-f7b500)](#userscripts)
[![uBlock Origin](https://img.shields.io/badge/uBlock%20Origin-scriptlets-800000)](#ublock-origin)

[Get started](#get-started) · [Stable catalog](#stable-catalog) · [Experimental catalog](#experimental-catalog) · [Compatibility](#compatibility) · [FAQ](#faq) · [Contributing](#contributing)

</div>

## Overview

Reroute Web automatically opens supported public posts, profiles, videos and articles in alternative frontends such as Nitter, Imginn, Old Reddit and archive.today. It is designed for reading and browsing when the original website is inconvenient, login-gated or unnecessarily heavy.

- **Three installation formats:** native AdGuard filters, standard userscripts and custom uBlock Origin scriptlets.
- **Modular subscriptions:** choose individual platforms, alternative providers or a bundle.
- **Automatic provider fallback:** userscripts and uBlock Origin can try another configured provider when the preferred one is unreachable.
- **Conservative routing:** supported paths are explicitly matched; account pages, settings and other unsupported routes are generally left alone.
- **Separate experimental channel:** try additional viewers and platforms without replacing the stable catalog.
- **Open-source and reproducible:** shared routing configuration, generated distributions and automated validation.

> [!NOTE]
> Formerly **Access Redirector for AdGuard** (`adguard-access-redirector`). Existing subscription paths are retained for compatibility. New installations should use the Reroute Web links in this README.

## Get started

Choose **one installation method** for each platform. For a single install that covers every stable platform, use the [all-in-one](#stable-catalog) subscription.

| Method | Recommended for | Automatic backups | Redirect timing |
| :--- | :--- | :---: | :--- |
| [AdGuard](#adguard) | Users already running a compatible AdGuard app or extension | No¹ | Before the outgoing request |
| [Userscripts](#userscripts) | Chrome, Edge, Brave, Firefox and other browsers with a compatible script manager | Yes | At document start / in-app navigation |
| [uBlock Origin](#ublock-origin) | Full uBlock Origin with custom resources, especially on Firefox | Yes² | At page load / in-app navigation |

¹ Fastside subscriptions delegate instance selection to Fastside; AdGuard itself does not test or switch providers.  
² uBlock Origin checks reachability, not reliable HTTP status codes.

> [!IMPORTANT]
> Do not install overlapping subscriptions. For example, choose either the individual X / Twitter list, the social bundle or the all-in-one list, not several. Never enable stable and experimental redirects for the same platform simultaneously. Use one article reader at a time.

### AdGuard

1. Find a provider in the [stable catalog](#stable-catalog) or [experimental catalog](#experimental-catalog).
2. Click **Subscribe** in the AdGuard column. If your browser does not open the subscription dialog, copy the **Raw** link instead.
3. In AdGuard, open **Settings → Filters → Custom filters → Add custom filter**, paste the URL if needed, enable **Trusted**, and save.
4. Open a supported URL in a new tab to test the redirect.

Requires AdGuard CoreLibs 1.17+ (Windows, macOS, Android) or AdGuard Browser Extension 5.5+ with compatible `$urltransform` support. On Manifest V3, rule conversion and JavaScript injection have additional restrictions; see the [official filtering documentation](https://adguard.com/kb/general/ad-filtering/create-own-filters/#urltransform-modifier).

### Userscripts

1. Install a compatible userscript manager from the [compatibility matrix](#compatibility).
2. Choose a provider and click **Install** in the Userscript column.
3. Review the script metadata and permissions, then confirm installation in the manager.
4. Open a supported URL. The manager uses the script's update metadata to check for future versions.

On Chromium, enable **Allow user scripts** in the extension's details where required (on older versions, the manager may instead require Developer mode). See your manager's official setup guide. Grant the required site access and provider connections so automatic fallback can work.

Userscripts are also an option in the AdGuard desktop/mobile apps that support userscript extensions. Disable overlapping AdGuard filters first.

### uBlock Origin

Requires **full uBlock Origin**, not uBlock Origin Lite or Brave Shields. The lists use a custom scriptlet rather than a cross-origin network redirect.

1. Open the uBlock Origin dashboard → **Settings** → enable **I am an advanced user**.
2. Open the advanced settings using the cog icon and set `userResourcesLocation` to:

   ```text
   https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/reroute-web.resources.js
   ```

   If other resource URLs are configured, append this one separated by a space.
3. Apply changes, then open **Filter lists → Import**.
4. Copy the **Raw** URL from the uBlock Origin column of the catalog and apply changes.
5. If using experimental lists, append the [experimental resource URL](#experimental-catalog) as well.

See the upstream [advanced settings reference](https://github.com/gorhill/uBlock/wiki/Advanced-settings#userresourceslocation). If a resource update is not picked up, refresh the relevant filter caches and lists.

## Stable catalog

The stable channel is the default choice. It contains established routing configurations, not a guarantee that external providers are online. For each platform, the first row is the primary option and the second is an alternative.

| Platform | Destination | AdGuard | Userscript | uBlock Origin |
| :--- | :--- | :--- | :---: | :---: |
| X / Twitter | Xitter | [Subscribe](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Ffilters%2Ftwitter.txt&title=Reroute%20Web%20-%20twitter) · [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/twitter.txt) | [Install](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/twitter.user.js) | [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/twitter.txt) |
| X / Twitter | Nitter via Fastside | [Subscribe](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Ffilters%2Ftwitter-fastside.txt&title=Reroute%20Web%20-%20twitter-fastside) · [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/twitter-fastside.txt) | [Install](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/twitter-fastside.user.js) | [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/twitter-fastside.txt) |
| Instagram | Imginn | [Subscribe](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Ffilters%2Finstagram.txt&title=Reroute%20Web%20-%20instagram) · [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/instagram.txt) | [Install](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/instagram.user.js) | [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/instagram.txt) |
| Instagram | KittyGram via Fastside | [Subscribe](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Ffilters%2Finstagram-fastside.txt&title=Reroute%20Web%20-%20instagram-fastside) · [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/instagram-fastside.txt) | [Install](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/instagram-fastside.user.js) | [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/instagram-fastside.txt) |
| TikTok | ExportTok | [Subscribe](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Ffilters%2Ftiktok.txt&title=Reroute%20Web%20-%20tiktok) · [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/tiktok.txt) | [Install](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/tiktok.user.js) | [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/tiktok.txt) |
| TikTok | ProxiTok via Fastside | [Subscribe](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Ffilters%2Ftiktok-fastside.txt&title=Reroute%20Web%20-%20tiktok-fastside) · [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/tiktok-fastside.txt) | [Install](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/tiktok-fastside.user.js) | [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/tiktok-fastside.txt) |
| Reddit | Old Reddit | [Subscribe](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Ffilters%2Freddit.txt&title=Reroute%20Web%20-%20reddit) · [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/reddit.txt) | [Install](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/reddit.user.js) | [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/reddit.txt) |
| Reddit | Redlib via Fastside | [Subscribe](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Ffilters%2Freddit-redlib.txt&title=Reroute%20Web%20-%20reddit-redlib) · [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/reddit-redlib.txt) | [Install](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/reddit-redlib.user.js) | [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/reddit-redlib.txt) |
| Social bundle | Xitter + Imginn + ExportTok | [Subscribe](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Ffilters%2Fsocial-media.txt&title=Reroute%20Web%20-%20social-media) · [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/social-media.txt) | [Install](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/social-media.user.js) | [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/social-media.txt) |
| Social bundle | Nitter + KittyGram + ProxiTok via Fastside | [Subscribe](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Ffilters%2Fsocial-media-fastside.txt&title=Reroute%20Web%20-%20social-media-fastside) · [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/social-media-fastside.txt) | [Install](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/social-media-fastside.user.js) | [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/social-media-fastside.txt) |
| Articles | archive.today (.is) | [Subscribe](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Ffilters%2Farchive.txt&title=Reroute%20Web%20-%20archive) · [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/archive.txt) | [Install](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/archive.user.js) | [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/archive.txt) |
| Articles | archive.today (.ph) | [Subscribe](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Ffilters%2Farchive-ph.txt&title=Reroute%20Web%20-%20archive-ph) · [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/archive-ph.txt) | [Install](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/archive-ph.user.js) | [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/archive-ph.txt) |
| Articles | SMRY | [Subscribe](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Ffilters%2Fsmry.txt&title=Reroute%20Web%20-%20smry) · [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/smry.txt) | [Install](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/smry.user.js) | [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/smry.txt) |
| Articles | UnWall | [Subscribe](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Ffilters%2Funwall.txt&title=Reroute%20Web%20-%20unwall) · [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/unwall.txt) | [Install](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/unwall.user.js) | [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/unwall.txt) |
| **All-in-one** | Xitter + Imginn + ExportTok + Old Reddit + archive.today (.is) | [Subscribe](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Ffilters%2Fall-in-one.txt&title=Reroute%20Web%20-%20all-in-one) · [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/all-in-one.txt) | [Install](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/all-in-one.user.js) | [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/all-in-one.txt) |

**Social bundles** cover X / Twitter, Instagram and TikTok only. Reddit and article readers are separate. The Fastside bundles use Fastside for all three social networks.

**All-in-one** bundles every stable platform with its primary provider (and the same automatic backups as the individual lists): X / Twitter, Instagram, TikTok, Reddit and news articles. It replaces every other stable subscription, so install it alone.

The **all-in-one userscript** also carries every experimental viewer from the [experimental catalog](#experimental-catalog), all off by default. Its userscript manager menu has a single **⚙ Reroute Web settings** entry, available on supported sites, on pages that are not redirected (such as the X home page) and on a provider's page where a redirect lands you (such as Xitter or archive.today). It opens a small panel with one drop-down per platform: **Off**, the stable provider, or an experimental viewer (marked ⚠). Picking an experimental viewer shows a warning first; it replaces the stable provider of its platform (for example, X / Twitter to Sotwe instead of Xitter), so only one provider per platform is ever active. Experimental-only platforms (YouTube, Bluesky and so on) are listed separately and start off. Switch a stable platform to **Off** if, for example, another Reddit extension or script prefers new Reddit. **Defaults** restores the stable setup, and **Save & reload** applies the choices, which are kept in the manager's storage and apply on every site. Choices made with the earlier per-option menu carry over. The AdGuard and uBlock Origin editions of all-in-one are stable-only; use the experimental lists alongside them instead. With the userscript, do not also install experimental userscripts for the platforms you enable.

**Article readers:** archive.is and archive.ph are mirrors of the same archive.today service; SMRY and UnWall offer reader-style views. Availability depends on the publisher and the reader. Only access content you are entitled to read.

## Experimental catalog

> [!WARNING]
> Experimental subscriptions are opt-in. Some rely on closed-source viewers, single instances or search-form automation. URL patterns and selectors have not all been verified in a live browser. Providers may change or stop working without notice.

| Platform | Destination | Coverage | AdGuard | Userscript | uBlock Origin |
| :--- | :--- | :--- | :--- | :---: | :---: |
| X / Twitter | TwStalker | Profiles and posts | [Subscribe](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Ffilters%2Fexperimental%2Ftwitter-twstalker.txt&title=Reroute%20Web%20-%20twitter-twstalker) · [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/experimental/twitter-twstalker.txt) | [Install](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/twitter-twstalker.user.js) | [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/experimental/twitter-twstalker.txt) |
| X / Twitter | Sotwe | Profiles only | [Subscribe](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Ffilters%2Fexperimental%2Ftwitter-sotwe.txt&title=Reroute%20Web%20-%20twitter-sotwe) · [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/experimental/twitter-sotwe.txt) | [Install](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/twitter-sotwe.user.js) | [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/experimental/twitter-sotwe.txt) |
| Instagram | Dumpor | Profiles only | [Subscribe](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Ffilters%2Fexperimental%2Finstagram-dumpor.txt&title=Reroute%20Web%20-%20instagram-dumpor) · [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/experimental/instagram-dumpor.txt) | [Install](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/instagram-dumpor.user.js) | [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/experimental/instagram-dumpor.txt) |
| Instagram | AnonyIG | Profiles · search handoff | [Subscribe](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Ffilters%2Fexperimental%2Finstagram-anonyig.txt&title=Reroute%20Web%20-%20instagram-anonyig) · [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/experimental/instagram-anonyig.txt) | [Install](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/instagram-anonyig.user.js) | [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/experimental/instagram-anonyig.txt) |
| Instagram | KittyGram (kg.meowing.de) | Profiles and posts · single instance | [Subscribe](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Ffilters%2Fexperimental%2Finstagram-kittygram.txt&title=Reroute%20Web%20-%20instagram-kittygram) · [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/experimental/instagram-kittygram.txt) | [Install](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/instagram-kittygram.user.js) | [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/experimental/instagram-kittygram.txt) |
| TikTok | EinzzTools | Profiles and videos · search handoff | [Subscribe](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Ffilters%2Fexperimental%2Ftiktok-einzz.txt&title=Reroute%20Web%20-%20tiktok-einzz) · [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/experimental/tiktok-einzz.txt) | [Install](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/tiktok-einzz.user.js) | [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/experimental/tiktok-einzz.txt) |
| TikTok | TikVib | Profiles · videos via search handoff | [Subscribe](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Ffilters%2Fexperimental%2Ftiktok-tikvib.txt&title=Reroute%20Web%20-%20tiktok-tikvib) · [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/experimental/tiktok-tikvib.txt) | [Install](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/tiktok-tikvib.user.js) | [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/experimental/tiktok-tikvib.txt) |
| TikTok | Urlebird | Profiles and videos | [Subscribe](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Ffilters%2Fexperimental%2Ftiktok-urlebird.txt&title=Reroute%20Web%20-%20tiktok-urlebird) · [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/experimental/tiktok-urlebird.txt) | [Install](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/tiktok-urlebird.user.js) | [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/experimental/tiktok-urlebird.txt) |
| TikTok | PeekProfile | Profiles · search handoff | [Subscribe](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Ffilters%2Fexperimental%2Ftiktok-peekprofile.txt&title=Reroute%20Web%20-%20tiktok-peekprofile) · [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/experimental/tiktok-peekprofile.txt) | [Install](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/tiktok-peekprofile.user.js) | [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/experimental/tiktok-peekprofile.txt) |
| Reddit | Redlib (direct instances) | Same pages as Redlib via Fastside · 10 public instances, tried in order | [Subscribe](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Ffilters%2Fexperimental%2Freddit-redlib.txt&title=Reroute%20Web%20-%20reddit-redlib) · [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/experimental/reddit-redlib.txt) | [Install](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/reddit-redlib.user.js) | [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/experimental/reddit-redlib.txt) |
| Facebook | PeekVoya | Public profiles and pages · search handoff | [Subscribe](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Ffilters%2Fexperimental%2Ffacebook.txt&title=Reroute%20Web%20-%20facebook) · [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/experimental/facebook.txt) | [Install](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/facebook.user.js) | [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/experimental/facebook.txt) |
| Pinterest | Pinless | Pins, profiles and boards | [Subscribe](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Ffilters%2Fexperimental%2Fpinterest.txt&title=Reroute%20Web%20-%20pinterest) · [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/experimental/pinterest.txt) | [Install](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/pinterest.user.js) | [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/experimental/pinterest.txt) |
| Tumblr | PriviBlur via Fastside | Blogs and posts | [Subscribe](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Ffilters%2Fexperimental%2Ftumblr.txt&title=Reroute%20Web%20-%20tumblr) · [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/experimental/tumblr.txt) | [Install](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/tumblr.user.js) | [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/experimental/tumblr.txt) |
| YouTube | Invidious via Fastside | Videos, Shorts, channels and playlists | [Subscribe](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Ffilters%2Fexperimental%2Fyoutube.txt&title=Reroute%20Web%20-%20youtube) · [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/experimental/youtube.txt) | [Install](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/youtube.user.js) | [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/experimental/youtube.txt) |
| Twitch | SafeTwitch via Fastside | Channels, VODs and clips | [Subscribe](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Ffilters%2Fexperimental%2Ftwitch.txt&title=Reroute%20Web%20-%20twitch) · [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/experimental/twitch.txt) | [Install](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/twitch.user.js) | [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/experimental/twitch.txt) |
| Bluesky | WitchSky | Profiles and posts | [Subscribe](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Ffilters%2Fexperimental%2Fbluesky.txt&title=Reroute%20Web%20-%20bluesky) · [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/experimental/bluesky.txt) | [Install](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/bluesky.user.js) | [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/experimental/bluesky.txt) |
| Telegram | Telegram web preview | Public channels and posts · loop guard | — | [Install](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/telegram.user.js) | [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/experimental/telegram.txt) |
| Imgur | Rimgo via Fastside | Posts, albums, galleries, tags, users and direct images | [Subscribe](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Ffilters%2Fexperimental%2Fimgur.txt&title=Reroute%20Web%20-%20imgur) · [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/experimental/imgur.txt) | [Install](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/imgur.user.js) | [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/experimental/imgur.txt) |
| Quora | Quetre via Fastside | Questions, profiles and topics, including language sites | [Subscribe](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Ffilters%2Fexperimental%2Fquora.txt&title=Reroute%20Web%20-%20quora) · [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/experimental/quora.txt) | [Install](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/quora.user.js) | [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/experimental/quora.txt) |
| Medium | Scribe via Fastside | Posts on medium.com and its subdomains | [Subscribe](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Ffilters%2Fexperimental%2Fmedium.txt&title=Reroute%20Web%20-%20medium) · [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/experimental/medium.txt) | [Install](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/medium.user.js) | [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/experimental/medium.txt) |
| Fandom | BreezeWiki via Fastside | Wiki pages (English wikis) | [Subscribe](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Ffilters%2Fexperimental%2Ffandom.txt&title=Reroute%20Web%20-%20fandom) · [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/experimental/fandom.txt) | [Install](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/fandom.user.js) | [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/experimental/fandom.txt) |
| Genius | Dumb via Fastside | Lyrics pages | [Subscribe](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Ffilters%2Fexperimental%2Fgenius.txt&title=Reroute%20Web%20-%20genius) · [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/experimental/genius.txt) | [Install](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/genius.user.js) | [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/experimental/genius.txt) |
| Goodreads | BiblioReads via Fastside | Books, authors, series, lists, quotes and genres | [Subscribe](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Ffilters%2Fexperimental%2Fgoodreads.txt&title=Reroute%20Web%20-%20goodreads) · [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/experimental/goodreads.txt) | [Install](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/goodreads.user.js) | [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/experimental/goodreads.txt) |
| Pixiv | PixivFE via Fastside | Artworks and users | [Subscribe](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Ffilters%2Fexperimental%2Fpixiv.txt&title=Reroute%20Web%20-%20pixiv) · [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/experimental/pixiv.txt) | [Install](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/pixiv.user.js) | [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/experimental/pixiv.txt) |
| Tenor | Soprano via Fastside | GIF pages | [Subscribe](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Ffilters%2Fexperimental%2Ftenor.txt&title=Reroute%20Web%20-%20tenor) · [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/experimental/tenor.txt) | [Install](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/tenor.user.js) | [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/experimental/tenor.txt) |
| New platforms bundle | Multiple | Facebook, Pinterest, Tumblr, Twitch, Bluesky and Telegram¹ | [Subscribe](https://subscribe.adblockplus.org/?location=https%3A%2F%2Fraw.githubusercontent.com%2Flucasvhol%2Freroute-web%2Fmain%2Ffilters%2Fexperimental%2Fnew-platforms.txt&title=Reroute%20Web%20-%20new-platforms) · [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/filters/experimental/new-platforms.txt) | [Install](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/new-platforms.user.js) | [Raw](https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/experimental/new-platforms.txt) |

¹ The new-platforms bundle excludes YouTube and the platforms from Imgur to Tenor, which are published as their own lists; its AdGuard edition also excludes Telegram, which requires a loop guard.

For experimental uBlock Origin lists, add this resource URL to `userResourcesLocation` (keep the stable resource if you use stable lists):

```text
https://raw.githubusercontent.com/lucasvhol/reroute-web/main/ubo/experimental/reroute-web-experimental.resources.js
```

<details>
<summary><b>How experimental search handoff and loop protection work</b></summary>

### Search box handoff

EinzzTools, TikVib, PeekProfile, AnonyIG and PeekVoya do not provide a direct URL for every supported item. Reroute Web passes a cleaned address or username in a `#reroute=VALUE` fragment, then a small script removes the fragment, fills the viewer's search field and submits the form. The fragment is not sent in the initial HTTP request, but the viewer receives the value when its form is submitted.

The handoff is included in each distribution; AdGuard uses a trusted JavaScript rule, which also requires an environment that supports custom JavaScript injection. Prefer userscripts if injection is restricted. The script does not read cookies or fill the optional TikTok session ID field. Selectors live in [config/experimental.toml](config/experimental.toml) and can break when the viewer changes its interface.

### Loop guard

Telegram may send non-channel previews back to the original address. Userscripts and uBlock Origin remember the last redirect in tab-local `sessionStorage` for 15 seconds. AdGuard cannot implement that protection using URL transforms, so the Telegram filter is not published for it.

</details>

<details>
<summary><b>Evaluated alternatives that are not integrated</b></summary>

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
| Shoelace (Threads) | Discontinued; no frontend for Threads exists |
| SkunkyArt (DeviantArt), Proxigram (Instagram) | Every instance is down in Fastside |
| Intellectual (Genius) | One live instance, onion only; Dumb covers the same pages |
| FB Login Wall Remover, Bilibili scripts | Userscripts of their own; install them directly |

Additional alternatives considered for the stable channel include Photon and Eddrit (single-instance Reddit frontends), Proxigram (no verified live instances), and the Wayback Machine (inconsistent article coverage). See [FMHY's social media tools](https://fmhy.net/social-media-tools) for the broader survey.

</details>

## Supported URLs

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

### Userscript managers

| Manager | Chromium (Chrome / Edge / Brave) | Firefox | Notes |
| :--- | :---: | :---: | :--- |
| [Tampermonkey](https://www.tampermonkey.net/) | MV3 | Available | Standard GM APIs; also available for Safari |
| [Violentmonkey](https://violentmonkey.github.io/get-it/) | **MV3** | MV2 | Official stable Chromium builds now support MV3; legacy MV2 builds are also available where supported |
| [ScriptCat](https://docs.scriptcat.org/en/docs/use/use/) | **MV3** | MV2 stable / MV3 beta | Tampermonkey-compatible API; supports the required cross-origin request API |
| [Greasemonkey](https://www.greasespot.net/) 4+ | — | Available | Page-load routing; in-app navigation depends on browser API / injection context |

The generated scripts use `@run-at document-start`, `@connect`, `GM.xmlHttpRequest` and `GM_xmlhttpRequest`. Compatibility above describes upstream availability and API expectations, **not** a completed real-browser test matrix. ScriptCat's [API documentation](https://docs.scriptcat.org/en/docs/dev/api/) describes its GM APIs. Manager-specific permissions and injection behavior can affect results.

### Content blockers

| Product | Reroute Web filters | Notes |
| :--- | :---: | :--- |
| AdGuard for Windows / macOS / Android | Supported | CoreLibs 1.17+; mark lists Trusted |
| AdGuard Browser Extension (MV2 / MV3) | Supported with restrictions | v5.5+; MV3 URL-transform and injection limitations apply |
| AdGuard for iOS / Safari, AdGuard DNS / Home | Not supported | No compatible `$urltransform` engine |
| Full uBlock Origin (Firefox / supported MV2 environments) | Supported | Requires custom scriptlet resources |
| uBlock Origin Lite | Not supported by this distribution | Use a compatible userscript manager instead |
| Brave Shields and other blockers | Not supported by this distribution | Use a compatible userscript manager instead |

Manifest V3 is not itself a reason a userscript manager is incompatible. Full uBlock Origin and uBlock Origin Lite are distinct products.

## How it works

The [stable configuration](config/redirector.toml) defines URL patterns, reserved routes, provider transformations, backups and published subscriptions. [Experimental configuration](config/experimental.toml) adds opt-in routes and providers.

```mermaid
flowchart TD
    A["Stable and experimental TOML configuration"] --> B["Python generator"]
    B --> C["AdGuard filters"]
    B --> D["Userscripts"]
    B --> E["uBlock Origin lists and resources"]
    F["Shared redirect engine and handoff script"] --> B
    C --> G["URL transformation"]
    D --> H["Runtime routing and fallback"]
    E --> H
```

AdGuard uses native `$urltransform` rules for URL rewriting (with trusted JavaScript only where an experimental handoff needs it). Userscripts and uBlock Origin share a JavaScript runtime for URL matching, backups, and in-app navigation. Userscripts run after the original request begins, so they are not equivalent to pre-request blocking.

### Provider fallback

Userscripts and uBlock Origin check every applicable provider's home page at the same time (the visited URL is not sent) and go to the first one in order that answers, without waiting for slower ones further down the list. Answers are cached for a while, so repeat visits leave at once. If none is available, the original page is retained.

Userscripts with backups also run on the providers' pages. When the page you land on shows a server error, a rate limit or a missing page (an HTTP 5xx, 429, 404 or 410 status, or a short page that says so, such as Imginn's "Server error, please try again later"), the script moves on to the next provider, and after the last one goes back to the original page and leaves it alone. This needs the manager's shared storage, so it is not available in uBlock Origin.

In the all-in-one userscript, **⚙ Reroute Web settings → When an alternative is down** changes this for every site:

| Option | Choices |
|---|---|
| Fallback | **Try all alternatives**, then the original page (default) · **Main alternative only**, then the original page · **No checks**: redirect straight to the main alternative (fastest, like AdGuard) |
| Wait for an answer | Fast (1.5 s) · Normal (2.5 s, default) · Patient (5 s) |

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

<details>
<summary><b>Health checks, caching and timing</b></summary>

- A `HEAD` request targets the provider's homepage, not the content URL.
- Each probe can take up to four seconds. Successful results are cached for 30 minutes; failures for 10 minutes, per original site in local storage.
- Userscript managers can report HTTP status: network failures, HTTP 429 and 5xx responses are treated as unavailable. uBlock Origin uses a no-CORS reachability probe, so it cannot reliably distinguish error statuses.
- A reachable provider may still be rate-limited upstream or display an error page; the probe does not verify content availability.
- AdGuard filters do not perform these runtime probes. Switch subscriptions manually or use the corresponding userscript.

</details>

## Privacy and limitations

Reroute Web is a routing tool, not an anonymity service.

- Redirects disclose the requested URL or identifier to the selected provider. Fastside receives URLs routed through it.
- Health checks contact provider homepages and may expose your IP address. They do not include the content URL.
- The userscript and scriptlet use local browser storage for provider status and loop protection. External providers have their own privacy policies.
- AdGuard stable rules can redirect before a request reaches the original site; userscripts and uBlock Origin cannot guarantee that the original site receives no request.
- The project cannot guarantee third-party uptime, archive availability, accuracy or support for private/authenticated content.
- Instagram stories and highlights are excluded; ProxiTok requires a username for TikTok videos; short share URLs may need to resolve on the original website first.
- Article patterns are intentionally conservative and are not individually verified against every live publisher.
- Automated tests simulate the filtering engine and browser runtime; they do not replace testing in actual browsers or checking external provider availability.

## FAQ

<details>
<summary><b>Nothing is redirected. What should I check?</b></summary>

Verify that your URL is covered in [Supported URLs](#supported-urls), and that exactly one matching subscription is enabled. In AdGuard, enable Trusted and check the engine version. In a userscript manager, enable user scripts, grant site access and confirm the script runs on the site. In uBlock Origin, verify the resource URL and refresh the filter caches. Open a new tab or reload the page.

</details>

<details>
<summary><b>The alternative site is down or displays an error.</b></summary>

Switch to a matching alternate subscription in the catalog, especially when using AdGuard. If Fastside itself is unavailable, switch to a direct provider. Try archive.ph when archive.is is unreachable. Userscripts move on to the next provider when a page shows an error; uBlock Origin only checks that a provider answers.

</details>

<details>
<summary><b>How can I open the original website?</b></summary>

Disable the matching subscription or script temporarily, or pause AdGuard for the site. With AdGuard, a domain-specific exception such as `@@||example.com^$urltransform` can exclude a website. For Reddit, append `?new_reddit=true` (or `&new_reddit=true` when the URL already has a query).

</details>

<details>
<summary><b>Can I choose my own instance?</b></summary>

Fork the repository, change the provider replacement and homepage in the appropriate TOML file, regenerate the distributions and subscribe to your fork's raw URLs.

</details>

<details>
<summary><b>Why is a provider or platform missing?</b></summary>

A useful redirect requires predictable URLs or a reliable handoff. Providers with unclear routes, no working instances or unsupported interactions may be excluded or kept experimental. You can [suggest a provider](https://github.com/lucasvhol/reroute-web/issues/new) with sample source and destination URLs.

</details>

## Development

Requirements: Python 3.11+, [uv](https://docs.astral.sh/uv/) and Node.js (CI uses Node 22).

```bash
git clone https://github.com/lucasvhol/reroute-web.git
cd reroute-web
uv sync --dev

uv run python scripts/generate_filters.py
uv run python scripts/generate_filters.py --check
uv run ruff check .
uv run pytest -q
```

The generator writes all published distributions. CI runs linting, verifies that generated files are up to date, and executes the rule and JavaScript tests.

| Path | Purpose |
| :--- | :--- |
| [config/redirector.toml](config/redirector.toml) | Stable route definitions, providers, backups and subscriptions |
| [config/experimental.toml](config/experimental.toml) | Experimental providers, handoff selectors and subscriptions |
| [scripts/generate_filters.py](scripts/generate_filters.py) | Generates all three distribution formats |
| [scripts/redirect_engine.js](scripts/redirect_engine.js) | Shared JavaScript routing and fallback runtime |
| [scripts/handoff.js](scripts/handoff.js) | Search-form handoff |
| [tests/](tests/) | Filter simulation, generated userscript and uBO tests, experimental regressions |
| [filters/](filters/) | Generated AdGuard subscriptions |
| [userscripts/](userscripts/) | Generated userscripts |
| [ubo/](ubo/) | Generated uBlock Origin lists and resources |
| [assets/](assets/) | Project artwork |

> [!IMPORTANT]
> Do not edit generated files directly or rename published subscription paths. Existing installations depend on their URLs and userscript metadata.

## Contributing

Contributions, provider suggestions and reproducible bug reports are welcome.

1. Check [existing issues](https://github.com/lucasvhol/reroute-web/issues) and the relevant configuration.
2. For a new provider, add its home, routes and optional backups to the appropriate TOML file. Use the experimental configuration for unverified or unstable providers.
3. Add a filter entry if it should be published separately, regenerate outputs and add regression tests.
4. Run the validation commands above and submit a [pull request](https://github.com/lucasvhol/reroute-web/pulls).

When reporting a problem, include your browser, blocker or userscript manager and version, the subscription name, an example source URL, expected and observed destinations, and whether the provider works directly. Remove private tokens or personal information.

## Credits

- [AdGuard filtering syntax](https://adguard.com/kb/general/ad-filtering/create-own-filters/) and [uBlock Origin](https://github.com/gorhill/uBlock)
- [Tampermonkey](https://www.tampermonkey.net/), [Violentmonkey](https://violentmonkey.github.io/), and [ScriptCat](https://github.com/scriptscat/scriptcat)
- [Fastside](https://github.com/cofob/fastside), [Nitter](https://github.com/zedeus/nitter), [KittyGram](https://codeberg.org/irelephant/kittygram), [ProxiTok](https://github.com/pablouser1/ProxiTok), [Redlib](https://github.com/redlib-org/redlib), and other frontend maintainers
- [Old Reddit Redirect](https://github.com/tom-james-watson/old-reddit-redirect) for Reddit route exclusions
- [FMHY](https://fmhy.net/) for provider discovery

## License

[MIT](LICENSE) © 2026 lucasvhol
