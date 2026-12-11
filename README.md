# AdGuard Access Redirector

Native AdGuard URL transformations for alternative public social-media frontends and article readers. No userscripts or runtime dependencies.

## Install

In AdGuard for Windows, open Settings > Ad Blocker > Filters > Custom filters, add a filter URL, and mark it as trusted. Requires CoreLibs 1.17+ or AdGuard Browser Extension 5.5+ supporting full-origin URL transformations. See [AdGuard documentation](https://adguard.com/kb/general/ad-filtering/create-own-filters/#urltransform-modifier).

| Filter | Provider | Subscription |
|---|---|---|
| twitter | Xitter | [Raw filter](https://raw.githubusercontent.com/lucasvhol/adguard-access-redirector/main/filters/twitter.txt) |
| instagram | Imginn | [Raw filter](https://raw.githubusercontent.com/lucasvhol/adguard-access-redirector/main/filters/instagram.txt) |
| tiktok | ExportTok | [Raw filter](https://raw.githubusercontent.com/lucasvhol/adguard-access-redirector/main/filters/tiktok.txt) |
| reddit | Old Reddit | [Raw filter](https://raw.githubusercontent.com/lucasvhol/adguard-access-redirector/main/filters/reddit.txt) |
| archive | Archive.is | [Raw filter](https://raw.githubusercontent.com/lucasvhol/adguard-access-redirector/main/filters/archive.txt) |
| smry | SMRY | [Raw filter](https://raw.githubusercontent.com/lucasvhol/adguard-access-redirector/main/filters/smry.txt) |
| unwall | UnWall | [Raw filter](https://raw.githubusercontent.com/lucasvhol/adguard-access-redirector/main/filters/unwall.txt) |
| social-media | X + Instagram + TikTok | [Raw filter](https://raw.githubusercontent.com/lucasvhol/adguard-access-redirector/main/filters/social-media.txt) |

Enable either the combined social filter or individual social filters. Reddit is optional and excluded from the combined filter. Enable at most one article reader. Redirects send the page URL to a third-party provider; review its privacy practices. Archive availability varies; use legitimately accessible content. Filters cannot detect paywalls or provider failures. Article patterns are conservative candidates for 14 publishers and are not individually live-verified. Article URLs containing unknown query parameters are left untouched. Social media query parameters are dropped on supported content routes; TikTok videos and photos (including canonical URLs with an empty username) and profiles are supported. Short links are intentionally left for TikTok to resolve; their subsequent canonical navigation should be rewritten, subject to live AdGuard testing. Instagram reels require further manual validation. Version 1.0.3 uses full-origin transformations for article readers and distinct TikTok route selectors for Chromium compatibility. Reddit authentication, API, media, poll and short-share routes are excluded; share URLs are left to resolve naturally. Twitter remains at version 1.0.1. Tests parse the serialized filter rules and simulate transformations; they do not execute the AdGuard engine.

## Development

Run `uv run python scripts/generate_filters.py`, `uv run pytest`, and `uv run ruff check .`. Edit config/rules.json and regenerate filters. Actual AdGuard integration testing is still required.
