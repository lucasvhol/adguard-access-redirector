// ==UserScript==
// @name         Reroute Web - all-in-one
// @namespace    https://github.com/lucasvhol/adguard-access-redirector
// @author       lucasvhol
// @version      1.6.0.10600
// @description  Redirects X / Twitter to Xitter; Instagram to Imginn; TikTok to ExportTok; Reddit to Old Reddit; News articles to archive.today (.is). Backups: XCancel, nitter.net, Nitter via Fastside, KittyGram via Fastside, ProxiTok via Fastside, archive.today (.ph), archive.today (.li), archive.today (.md). Choose providers and experimental viewers in Reroute Web settings (userscript menu).
// @homepageURL  https://github.com/lucasvhol/reroute-web
// @supportURL   https://github.com/lucasvhol/reroute-web/issues
// @updateURL    https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/all-in-one.user.js
// @downloadURL  https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/all-in-one.user.js
// @icon         https://raw.githubusercontent.com/lucasvhol/reroute-web/main/assets/icon.svg
// @license      MIT
// @run-at       document-start
// @noframes
// @grant        GM.xmlHttpRequest
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @inject-into  auto
// @match        *://*.twitter.com/*
// @match        *://*.x.com/*
// @match        *://*.instagram.com/*
// @match        *://*.tiktok.com/*
// @match        *://*.reddit.com/*
// @match        *://*.folha.uol.com.br/*
// @match        *://*.oglobo.globo.com/*
// @match        *://*.valor.globo.com/*
// @match        *://*.nytimes.com/*
// @match        *://*.bloomberg.com/*
// @match        *://*.ft.com/*
// @match        *://*.economist.com/*
// @match        *://*.wired.com/*
// @match        *://*.theatlantic.com/*
// @match        *://*.scientificamerican.com/*
// @match        *://*.hbr.org/*
// @match        *://*.washingtonpost.com/*
// @match        *://*.telegraph.co.uk/*
// @match        *://*.fortune.com/*
// @match        *://*.facebook.com/*
// @match        *://*.pinterest.com/*
// @match        *://*.pinterest.co.uk/*
// @match        *://*.pinterest.ca/*
// @match        *://*.pinterest.com.au/*
// @match        *://*.pinterest.de/*
// @match        *://*.pinterest.fr/*
// @match        *://*.pinterest.es/*
// @match        *://*.pinterest.it/*
// @match        *://*.pinterest.pt/*
// @match        *://*.pinterest.com.mx/*
// @match        *://*.pinterest.jp/*
// @match        *://*.tumblr.com/*
// @match        *://*.youtube.com/*
// @match        *://*.youtu.be/*
// @match        *://*.twitch.tv/*
// @match        *://*.bsky.app/*
// @match        *://*.t.me/*
// @match        *://*.telegram.me/*
// @match        *://*.imgur.com/*
// @match        *://*.quora.com/*
// @match        *://*.medium.com/*
// @match        *://*.fandom.com/*
// @match        *://*.genius.com/*
// @match        *://*.goodreads.com/*
// @match        *://*.pixiv.net/*
// @match        *://*.tenor.com/*
// @match        *://*.anonyig.com/*
// @match        *://*.einzzcookie.org/*
// @match        *://*.peekprofile.com/*
// @match        *://*.peekvoya.com/*
// @match        *://*.tikvib.com/*
// @match        *://*.redlib.catsarch.com/*
// @match        *://*.redlib.reallyaweso.me/*
// @match        *://*.redlib.r4fo.com/*
// @match        *://*.redlib.cow.rip/*
// @match        *://*.redlib.nadeko.net/*
// @match        *://*.redlib.privadency.com/*
// @match        *://*.redlib.tiekoetter.com/*
// @match        *://*.redlib.hbubli.cc/*
// @match        *://*.redlib.utilibre.org/*
// @match        *://*.reddit.jeremyh.xyz/*
// @match        *://*.fastsi.de/*
// @match        *://*.antifandom.com/*
// @match        *://*.md.vern.cc/*
// @match        *://*.pb.bloat.cat/*
// @match        *://*.qr.vern.cc/*
// @match        *://*.pinterest.bunk.im/*
// @match        *://*.pinterest.fsky.io/*
// @match        *://*.pinless.nadeko.net/*
// @match        *://*.pinless.pussthecat.org/*
// @match        *://*.witchsky.app/*
// @match        *://*.skyview.social/*
// @match        *://*.dumb.artemislena.eu/*
// @match        *://*.pixivfe.exozy.me/*
// @match        *://*.sp.vern.cc/*
// @match        *://*.biblioreads.eu.org/*
// @match        *://*.imgur.artemislena.eu/*
// @match        *://*.imginn.com/*
// @match        *://*.dumpor.io/*
// @match        *://*.kg.meowing.de/*
// @match        *://*.exporttok.com/*
// @match        *://*.urlebird.com/*
// @match        *://*.twineo.drgns.space/*
// @match        *://*.twstalker.com/*
// @match        *://*.xcancel.com/*
// @match        *://*.nitter.net/*
// @match        *://*.sotwe.com/*
// @match        *://*.xitter.cf/*
// @match        *://*.archive.is/*
// @match        *://*.archive.ph/*
// @match        *://*.archive.li/*
// @match        *://*.archive.md/*
// @connect      old.reddit.com
// @connect      redlib.catsarch.com
// @connect      redlib.reallyaweso.me
// @connect      redlib.r4fo.com
// @connect      redlib.cow.rip
// @connect      redlib.nadeko.net
// @connect      redlib.privadency.com
// @connect      redlib.tiekoetter.com
// @connect      redlib.hbubli.cc
// @connect      redlib.utilibre.org
// @connect      reddit.jeremyh.xyz
// @connect      fastsi.de
// @connect      antifandom.com
// @connect      md.vern.cc
// @connect      pb.bloat.cat
// @connect      qr.vern.cc
// @connect      pinterest.bunk.im
// @connect      pinterest.fsky.io
// @connect      pinless.nadeko.net
// @connect      pinless.pussthecat.org
// @connect      witchsky.app
// @connect      skyview.social
// @connect      dumb.artemislena.eu
// @connect      pixivfe.exozy.me
// @connect      t.me
// @connect      sp.vern.cc
// @connect      biblioreads.eu.org
// @connect      imgur.artemislena.eu
// @connect      anonyig.com
// @connect      imginn.com
// @connect      dumpor.io
// @connect      kg.meowing.de
// @connect      einzzcookie.org
// @connect      exporttok.com
// @connect      urlebird.com
// @connect      www.tikvib.com
// @connect      peekprofile.com
// @connect      twineo.drgns.space
// @connect      peekvoya.com
// @connect      twstalker.com
// @connect      xcancel.com
// @connect      nitter.net
// @connect      www.sotwe.com
// @connect      xitter.cf
// @connect      archive.is
// @connect      archive.ph
// @connect      archive.li
// @connect      archive.md
// ==/UserScript==

// Generated by scripts/generate_filters.py from config/redirector.toml (all-in-one) and config/experimental.toml. Do not edit.
// Script port of the AdGuard $urltransform rules generated from config/redirector.toml, shared by the
// userscripts and the uBlock Origin scriptlet. It mirrors AdGuard's documented behaviour, which
// tests/test_rules.py also simulates: a rule is skipped when one of its value-specific exceptions
// matches the original URL, selected rules are chained in lexicographic order, and the result is
// re-matched until it stops changing.
//
// Each rule carries its provider's replacement followed by the provider's fallbacks, which give an
// ordered list of alternatives for the visited page. Before leaving, the script checks every
// alternative's home page at once (the visited URL is not sent) and goes to the first one in order
// that answers, without waiting for slower ones further down the list. Results are cached for a
// while. When every alternative is down, the original page is kept.
//
// Where the userscript manager shares storage across sites (GM_getValue/GM_setValue), the script
// also runs on the alternatives' pages and checks the page it lands on. A server error, a rate limit
// or a missing page there sends the user on to the next alternative, and after the last one back to
// the original page, which is then kept.
//
// The all-in-one userscript's settings panel stores the fallback mode under "fallback":
//   all      try every alternative in turn, then the original page (default)
//   primary  only the main alternative, then the original page
//   direct   go to the main alternative without any check (fastest, like the AdGuard lists)
// and how long a check may take (`timeout`, milliseconds).
//
// A page that the browser comes back to within a few seconds of being redirected away is kept, so a
// provider that sends the user straight back (as Telegram does for non-channel previews) cannot
// cause a loop. A page opened from one of its own providers (its referrer) is kept for the same reason.
(() => {
  'use strict';
  const RULES = (() => {
  // Settings of the all-in-one userscript. Every rule carries its "platform:provider" group, and each
  // platform redirects to at most one group: its stable provider (on by default), an experimental
  // viewer (off by default, enabled after a warning) or nothing. One userscript menu entry opens a
  // small in-page panel with one drop-down per platform. Choices are kept in the manager's storage,
  // so they apply on every site after the page reloads.
  //
  // Storage keys are unchanged from the earlier per-option menu, so existing choices carry over:
  //   "experimental"  ids of enabled experimental viewers (the first one of a platform wins)
  //   "disabled"      ids of stable platforms switched off
  //   "fallback"      { mode, timeout }: what the redirect engine does when an alternative is down
  const RULES = [
 {
  "select": "^https?://((www|new|np|m|amp|i|sh)\\.)?reddit\\.com/(.*)$",
  "except": [
   "^https?://([^/]+\\.)?reddit\\.com/account([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/answers([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/api([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/appeal([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/appeals([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/auth([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/avatar([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/chat([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/coins([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/community\\-points([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/gallery([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/login([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/logout([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/mail([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/media([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/message/compose([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/mod([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/notifications([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/poll([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/premium([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/register([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/rpan([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/settings([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/talk([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/topics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/v1([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/vault([^\\w.%-]|$)",
   "^https?://((www|new|np|m|amp|i|sh)\\.)?reddit\\.com/(r|u|user)/[A-Za-z0-9_-]+/s/[^/?#]+/?([?#].*)?$",
   "^https?://((www|new|np|m|amp|i|sh)\\.)?reddit\\.com/[^#]*[?&]new_reddit=true([&#].*)?$"
  ],
  "pattern": "^https?://((www|new|np|m|amp|i|sh)\\.)?reddit\\.com/(.*)$",
  "replace": [
   "https://old.reddit.com/$3"
  ],
  "group": "reddit:old"
 },
 {
  "select": "^https?://((www|new|np|m|amp|i|sh)\\.)?reddit\\.com/(.*)$",
  "except": [
   "^https?://([^/]+\\.)?reddit\\.com/account([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/answers([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/api([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/appeal([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/appeals([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/auth([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/avatar([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/chat([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/coins([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/community\\-points([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/gallery([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/login([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/logout([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/mail([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/media([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/message/compose([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/mod([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/notifications([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/poll([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/premium([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/register([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/rpan([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/settings([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/talk([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/topics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/v1([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/vault([^\\w.%-]|$)",
   "^https?://((www|new|np|m|amp|i|sh)\\.)?reddit\\.com/(r|u|user)/[A-Za-z0-9_-]+/s/[^/?#]+/?([?#].*)?$",
   "^https?://((www|new|np|m|amp|i|sh)\\.)?reddit\\.com/[^#]*[?&]new_reddit=true([&#].*)?$"
  ],
  "pattern": "^https?://((www|new|np|m|amp|i|sh)\\.)?reddit\\.com/(.*)$",
  "replace": [
   "https://redlib.catsarch.com/$3",
   "https://redlib.reallyaweso.me/$3",
   "https://redlib.r4fo.com/$3",
   "https://redlib.cow.rip/$3",
   "https://redlib.nadeko.net/$3",
   "https://redlib.privadency.com/$3",
   "https://redlib.tiekoetter.com/$3",
   "https://redlib.hbubli.cc/$3",
   "https://redlib.utilibre.org/$3",
   "https://reddit.jeremyh.xyz/$3"
  ],
  "group": "reddit:redlib-catsarch"
 },
 {
  "select": "^https?://((www|new|np|m|amp|i|sh)\\.)?reddit\\.com/gallery/([A-Za-z0-9]+)/?([?#].*)?$",
  "except": [
   "^https?://((www|new|np|m|amp|i|sh)\\.)?reddit\\.com/[^#]*[?&]new_reddit=true([&#].*)?$"
  ],
  "pattern": "^https?://((www|new|np|m|amp|i|sh)\\.)?reddit\\.com/gallery/([A-Za-z0-9]+)/?([?#].*)?$",
  "replace": [
   "https://old.reddit.com/comments/$3"
  ],
  "group": "reddit:old"
 },
 {
  "select": "^https?://((www|new|np|m|amp|i|sh)\\.)?reddit\\.com/gallery/([A-Za-z0-9]+)/?([?#].*)?$",
  "except": [
   "^https?://((www|new|np|m|amp|i|sh)\\.)?reddit\\.com/[^#]*[?&]new_reddit=true([&#].*)?$"
  ],
  "pattern": "^https?://((www|new|np|m|amp|i|sh)\\.)?reddit\\.com/gallery/([A-Za-z0-9]+)/?([?#].*)?$",
  "replace": [
   "https://redlib.catsarch.com/comments/$3",
   "https://redlib.reallyaweso.me/comments/$3",
   "https://redlib.r4fo.com/comments/$3",
   "https://redlib.cow.rip/comments/$3",
   "https://redlib.nadeko.net/comments/$3",
   "https://redlib.privadency.com/comments/$3",
   "https://redlib.tiekoetter.com/comments/$3",
   "https://redlib.hbubli.cc/comments/$3",
   "https://redlib.utilibre.org/comments/$3",
   "https://reddit.jeremyh.xyz/comments/$3"
  ],
  "group": "reddit:redlib-catsarch"
 },
 {
  "select": "^https?://([a-z0-9-]+)\\.fandom\\.com/wiki/([^?#]+)([?#].*)?$",
  "except": [
   "^https?://(www|community|auth|about|services|static|vignette|support)\\.fandom\\.com/"
  ],
  "pattern": "^https?://([a-z0-9-]+)\\.fandom\\.com/wiki/([^?#]+)([?#].*)?$",
  "replace": [
   "https://fastsi.de/breezewiki/$1/wiki/$2",
   "https://antifandom.com/$1/wiki/$2"
  ],
  "group": "fandom:fastside"
 },
 {
  "select": "^https?://([a-z0-9-]+)\\.medium\\.com/([A-Za-z0-9-]*-)?([0-9a-f]{10,16})/?([?#].*)?$",
  "except": [
   "^https?://(www|link|api|help|policy|glyph|miro|cdn-images-[0-9]+|cdn-static-[0-9]+)\\.medium\\.com/"
  ],
  "pattern": "^https?://([a-z0-9-]+)\\.medium\\.com/([A-Za-z0-9-]*-)?([0-9a-f]{10,16})/?([?#].*)?$",
  "replace": [
   "https://fastsi.de/scribe/@$1/$2$3",
   "https://md.vern.cc/@$1/$2$3"
  ],
  "group": "medium:fastside"
 },
 {
  "select": "^https?://([a-z0-9-]+)\\.tumblr\\.com/(post/([0-9]+(/[A-Za-z0-9-]*)?))?/?([?#].*)?$",
  "except": [
   "^https?://(www|api|assets|static|media|help|embed|safe|px|href|platform)\\.tumblr\\.com/"
  ],
  "pattern": "^https?://([a-z0-9-]+)\\.tumblr\\.com/(post/([0-9]+(/[A-Za-z0-9-]*)?))?/?([?#].*)?$",
  "replace": [
   "https://fastsi.de/priviblur/$1/$3",
   "https://pb.bloat.cat/$1/$3"
  ],
  "group": "tumblr:fastside"
 },
 {
  "select": "^https?://([a-z]{2})\\.quora\\.com/([A-Za-z0-9%]+(-[A-Za-z0-9%]+)+)(/answers?/[^?#]*)?/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://([a-z]{2})\\.quora\\.com/([A-Za-z0-9%]+(-[A-Za-z0-9%]+)+)(/answers?/[^?#]*)?/?([?#].*)?$",
  "replace": [
   "https://fastsi.de/quetre/$2?lang=$1",
   "https://qr.vern.cc/$2?lang=$1"
  ],
  "group": "quora:fastside"
 },
 {
  "select": "^https?://([a-z]{2})\\.quora\\.com/(profile|topic|unanswered)/([^/?#]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://([a-z]{2})\\.quora\\.com/(profile|topic|unanswered)/([^/?#]+)/?([?#].*)?$",
  "replace": [
   "https://fastsi.de/quetre/$2/$3?lang=$1",
   "https://qr.vern.cc/$2/$3?lang=$1"
  ],
  "group": "quora:fastside"
 },
 {
  "select": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.ca/([A-Za-z0-9_]{3,30})(/([A-Za-z0-9_-]+))?/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?pinterest\\.ca/_([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/about([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/ads([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/analytics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/business([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/categories([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/convert([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/discover([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/edit([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/explore([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/help([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/homefeed([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/ideas([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/idea\\-pin\\-builder([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/inbox([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/invite([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/login([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/logout([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/messages([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/news_hub([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/notifications([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/oauth([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/offsite([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/password([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/pin([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/pin\\-builder([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/policy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/privacy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/resource([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/search([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/secure([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/settings([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/shopping([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/signup([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/terms([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/today([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/topics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/videos([^\\w.%-]|$)"
  ],
  "pattern": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.ca/([A-Za-z0-9_]{3,30})(/([A-Za-z0-9_-]+))?/?([?#].*)?$",
  "replace": [
   "https://pinterest.bunk.im/$2/$4",
   "https://pinterest.fsky.io/$2/$4",
   "https://pinless.nadeko.net/$2/$4",
   "https://pinless.pussthecat.org/$2/$4"
  ],
  "group": "pinterest:pinless"
 },
 {
  "select": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.ca/pin/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.ca/pin/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "replace": [
   "https://pinterest.bunk.im/pin/$2",
   "https://pinterest.fsky.io/pin/$2",
   "https://pinless.nadeko.net/pin/$2",
   "https://pinless.pussthecat.org/pin/$2"
  ],
  "group": "pinterest:pinless"
 },
 {
  "select": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.co\\.uk/([A-Za-z0-9_]{3,30})(/([A-Za-z0-9_-]+))?/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/_([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/about([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/ads([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/analytics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/business([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/categories([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/convert([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/discover([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/edit([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/explore([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/help([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/homefeed([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/ideas([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/idea\\-pin\\-builder([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/inbox([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/invite([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/login([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/logout([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/messages([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/news_hub([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/notifications([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/oauth([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/offsite([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/password([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/pin([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/pin\\-builder([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/policy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/privacy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/resource([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/search([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/secure([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/settings([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/shopping([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/signup([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/terms([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/today([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/topics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/videos([^\\w.%-]|$)"
  ],
  "pattern": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.co\\.uk/([A-Za-z0-9_]{3,30})(/([A-Za-z0-9_-]+))?/?([?#].*)?$",
  "replace": [
   "https://pinterest.bunk.im/$2/$4",
   "https://pinterest.fsky.io/$2/$4",
   "https://pinless.nadeko.net/$2/$4",
   "https://pinless.pussthecat.org/$2/$4"
  ],
  "group": "pinterest:pinless"
 },
 {
  "select": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.co\\.uk/pin/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.co\\.uk/pin/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "replace": [
   "https://pinterest.bunk.im/pin/$2",
   "https://pinterest.fsky.io/pin/$2",
   "https://pinless.nadeko.net/pin/$2",
   "https://pinless.pussthecat.org/pin/$2"
  ],
  "group": "pinterest:pinless"
 },
 {
  "select": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.com\\.au/([A-Za-z0-9_]{3,30})(/([A-Za-z0-9_-]+))?/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/_([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/about([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/ads([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/analytics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/business([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/categories([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/convert([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/discover([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/edit([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/explore([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/help([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/homefeed([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/ideas([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/idea\\-pin\\-builder([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/inbox([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/invite([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/login([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/logout([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/messages([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/news_hub([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/notifications([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/oauth([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/offsite([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/password([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/pin([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/pin\\-builder([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/policy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/privacy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/resource([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/search([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/secure([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/settings([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/shopping([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/signup([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/terms([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/today([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/topics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/videos([^\\w.%-]|$)"
  ],
  "pattern": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.com\\.au/([A-Za-z0-9_]{3,30})(/([A-Za-z0-9_-]+))?/?([?#].*)?$",
  "replace": [
   "https://pinterest.bunk.im/$2/$4",
   "https://pinterest.fsky.io/$2/$4",
   "https://pinless.nadeko.net/$2/$4",
   "https://pinless.pussthecat.org/$2/$4"
  ],
  "group": "pinterest:pinless"
 },
 {
  "select": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.com\\.au/pin/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.com\\.au/pin/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "replace": [
   "https://pinterest.bunk.im/pin/$2",
   "https://pinterest.fsky.io/pin/$2",
   "https://pinless.nadeko.net/pin/$2",
   "https://pinless.pussthecat.org/pin/$2"
  ],
  "group": "pinterest:pinless"
 },
 {
  "select": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.com\\.mx/([A-Za-z0-9_]{3,30})(/([A-Za-z0-9_-]+))?/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/_([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/about([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/ads([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/analytics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/business([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/categories([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/convert([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/discover([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/edit([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/explore([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/help([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/homefeed([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/ideas([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/idea\\-pin\\-builder([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/inbox([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/invite([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/login([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/logout([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/messages([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/news_hub([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/notifications([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/oauth([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/offsite([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/password([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/pin([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/pin\\-builder([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/policy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/privacy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/resource([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/search([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/secure([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/settings([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/shopping([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/signup([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/terms([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/today([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/topics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/videos([^\\w.%-]|$)"
  ],
  "pattern": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.com\\.mx/([A-Za-z0-9_]{3,30})(/([A-Za-z0-9_-]+))?/?([?#].*)?$",
  "replace": [
   "https://pinterest.bunk.im/$2/$4",
   "https://pinterest.fsky.io/$2/$4",
   "https://pinless.nadeko.net/$2/$4",
   "https://pinless.pussthecat.org/$2/$4"
  ],
  "group": "pinterest:pinless"
 },
 {
  "select": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.com\\.mx/pin/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.com\\.mx/pin/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "replace": [
   "https://pinterest.bunk.im/pin/$2",
   "https://pinterest.fsky.io/pin/$2",
   "https://pinless.nadeko.net/pin/$2",
   "https://pinless.pussthecat.org/pin/$2"
  ],
  "group": "pinterest:pinless"
 },
 {
  "select": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.com/([A-Za-z0-9_]{3,30})(/([A-Za-z0-9_-]+))?/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?pinterest\\.com/_([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/about([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/ads([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/analytics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/business([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/categories([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/convert([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/discover([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/edit([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/explore([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/help([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/homefeed([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/ideas([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/idea\\-pin\\-builder([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/inbox([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/invite([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/login([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/logout([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/messages([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/news_hub([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/notifications([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/oauth([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/offsite([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/password([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/pin([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/pin\\-builder([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/policy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/privacy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/resource([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/search([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/secure([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/settings([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/shopping([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/signup([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/terms([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/today([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/topics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/videos([^\\w.%-]|$)"
  ],
  "pattern": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.com/([A-Za-z0-9_]{3,30})(/([A-Za-z0-9_-]+))?/?([?#].*)?$",
  "replace": [
   "https://pinterest.bunk.im/$2/$4",
   "https://pinterest.fsky.io/$2/$4",
   "https://pinless.nadeko.net/$2/$4",
   "https://pinless.pussthecat.org/$2/$4"
  ],
  "group": "pinterest:pinless"
 },
 {
  "select": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.com/pin/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.com/pin/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "replace": [
   "https://pinterest.bunk.im/pin/$2",
   "https://pinterest.fsky.io/pin/$2",
   "https://pinless.nadeko.net/pin/$2",
   "https://pinless.pussthecat.org/pin/$2"
  ],
  "group": "pinterest:pinless"
 },
 {
  "select": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.de/([A-Za-z0-9_]{3,30})(/([A-Za-z0-9_-]+))?/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?pinterest\\.de/_([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/about([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/ads([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/analytics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/business([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/categories([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/convert([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/discover([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/edit([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/explore([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/help([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/homefeed([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/ideas([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/idea\\-pin\\-builder([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/inbox([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/invite([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/login([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/logout([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/messages([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/news_hub([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/notifications([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/oauth([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/offsite([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/password([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/pin([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/pin\\-builder([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/policy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/privacy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/resource([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/search([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/secure([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/settings([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/shopping([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/signup([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/terms([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/today([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/topics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/videos([^\\w.%-]|$)"
  ],
  "pattern": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.de/([A-Za-z0-9_]{3,30})(/([A-Za-z0-9_-]+))?/?([?#].*)?$",
  "replace": [
   "https://pinterest.bunk.im/$2/$4",
   "https://pinterest.fsky.io/$2/$4",
   "https://pinless.nadeko.net/$2/$4",
   "https://pinless.pussthecat.org/$2/$4"
  ],
  "group": "pinterest:pinless"
 },
 {
  "select": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.de/pin/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.de/pin/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "replace": [
   "https://pinterest.bunk.im/pin/$2",
   "https://pinterest.fsky.io/pin/$2",
   "https://pinless.nadeko.net/pin/$2",
   "https://pinless.pussthecat.org/pin/$2"
  ],
  "group": "pinterest:pinless"
 },
 {
  "select": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.es/([A-Za-z0-9_]{3,30})(/([A-Za-z0-9_-]+))?/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?pinterest\\.es/_([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/about([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/ads([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/analytics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/business([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/categories([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/convert([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/discover([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/edit([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/explore([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/help([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/homefeed([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/ideas([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/idea\\-pin\\-builder([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/inbox([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/invite([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/login([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/logout([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/messages([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/news_hub([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/notifications([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/oauth([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/offsite([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/password([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/pin([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/pin\\-builder([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/policy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/privacy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/resource([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/search([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/secure([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/settings([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/shopping([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/signup([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/terms([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/today([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/topics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/videos([^\\w.%-]|$)"
  ],
  "pattern": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.es/([A-Za-z0-9_]{3,30})(/([A-Za-z0-9_-]+))?/?([?#].*)?$",
  "replace": [
   "https://pinterest.bunk.im/$2/$4",
   "https://pinterest.fsky.io/$2/$4",
   "https://pinless.nadeko.net/$2/$4",
   "https://pinless.pussthecat.org/$2/$4"
  ],
  "group": "pinterest:pinless"
 },
 {
  "select": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.es/pin/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.es/pin/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "replace": [
   "https://pinterest.bunk.im/pin/$2",
   "https://pinterest.fsky.io/pin/$2",
   "https://pinless.nadeko.net/pin/$2",
   "https://pinless.pussthecat.org/pin/$2"
  ],
  "group": "pinterest:pinless"
 },
 {
  "select": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.fr/([A-Za-z0-9_]{3,30})(/([A-Za-z0-9_-]+))?/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?pinterest\\.fr/_([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/about([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/ads([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/analytics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/business([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/categories([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/convert([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/discover([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/edit([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/explore([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/help([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/homefeed([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/ideas([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/idea\\-pin\\-builder([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/inbox([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/invite([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/login([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/logout([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/messages([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/news_hub([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/notifications([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/oauth([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/offsite([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/password([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/pin([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/pin\\-builder([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/policy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/privacy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/resource([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/search([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/secure([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/settings([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/shopping([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/signup([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/terms([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/today([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/topics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/videos([^\\w.%-]|$)"
  ],
  "pattern": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.fr/([A-Za-z0-9_]{3,30})(/([A-Za-z0-9_-]+))?/?([?#].*)?$",
  "replace": [
   "https://pinterest.bunk.im/$2/$4",
   "https://pinterest.fsky.io/$2/$4",
   "https://pinless.nadeko.net/$2/$4",
   "https://pinless.pussthecat.org/$2/$4"
  ],
  "group": "pinterest:pinless"
 },
 {
  "select": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.fr/pin/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.fr/pin/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "replace": [
   "https://pinterest.bunk.im/pin/$2",
   "https://pinterest.fsky.io/pin/$2",
   "https://pinless.nadeko.net/pin/$2",
   "https://pinless.pussthecat.org/pin/$2"
  ],
  "group": "pinterest:pinless"
 },
 {
  "select": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.it/([A-Za-z0-9_]{3,30})(/([A-Za-z0-9_-]+))?/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?pinterest\\.it/_([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/about([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/ads([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/analytics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/business([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/categories([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/convert([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/discover([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/edit([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/explore([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/help([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/homefeed([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/ideas([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/idea\\-pin\\-builder([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/inbox([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/invite([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/login([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/logout([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/messages([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/news_hub([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/notifications([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/oauth([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/offsite([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/password([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/pin([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/pin\\-builder([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/policy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/privacy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/resource([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/search([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/secure([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/settings([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/shopping([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/signup([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/terms([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/today([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/topics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/videos([^\\w.%-]|$)"
  ],
  "pattern": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.it/([A-Za-z0-9_]{3,30})(/([A-Za-z0-9_-]+))?/?([?#].*)?$",
  "replace": [
   "https://pinterest.bunk.im/$2/$4",
   "https://pinterest.fsky.io/$2/$4",
   "https://pinless.nadeko.net/$2/$4",
   "https://pinless.pussthecat.org/$2/$4"
  ],
  "group": "pinterest:pinless"
 },
 {
  "select": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.it/pin/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.it/pin/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "replace": [
   "https://pinterest.bunk.im/pin/$2",
   "https://pinterest.fsky.io/pin/$2",
   "https://pinless.nadeko.net/pin/$2",
   "https://pinless.pussthecat.org/pin/$2"
  ],
  "group": "pinterest:pinless"
 },
 {
  "select": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.jp/([A-Za-z0-9_]{3,30})(/([A-Za-z0-9_-]+))?/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?pinterest\\.jp/_([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/about([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/ads([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/analytics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/business([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/categories([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/convert([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/discover([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/edit([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/explore([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/help([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/homefeed([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/ideas([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/idea\\-pin\\-builder([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/inbox([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/invite([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/login([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/logout([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/messages([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/news_hub([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/notifications([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/oauth([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/offsite([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/password([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/pin([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/pin\\-builder([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/policy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/privacy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/resource([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/search([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/secure([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/settings([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/shopping([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/signup([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/terms([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/today([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/topics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/videos([^\\w.%-]|$)"
  ],
  "pattern": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.jp/([A-Za-z0-9_]{3,30})(/([A-Za-z0-9_-]+))?/?([?#].*)?$",
  "replace": [
   "https://pinterest.bunk.im/$2/$4",
   "https://pinterest.fsky.io/$2/$4",
   "https://pinless.nadeko.net/$2/$4",
   "https://pinless.pussthecat.org/$2/$4"
  ],
  "group": "pinterest:pinless"
 },
 {
  "select": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.jp/pin/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.jp/pin/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "replace": [
   "https://pinterest.bunk.im/pin/$2",
   "https://pinterest.fsky.io/pin/$2",
   "https://pinless.nadeko.net/pin/$2",
   "https://pinless.pussthecat.org/pin/$2"
  ],
  "group": "pinterest:pinless"
 },
 {
  "select": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.pt/([A-Za-z0-9_]{3,30})(/([A-Za-z0-9_-]+))?/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?pinterest\\.pt/_([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/about([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/ads([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/analytics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/business([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/categories([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/convert([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/discover([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/edit([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/explore([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/help([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/homefeed([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/ideas([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/idea\\-pin\\-builder([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/inbox([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/invite([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/login([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/logout([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/messages([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/news_hub([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/notifications([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/oauth([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/offsite([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/password([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/pin([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/pin\\-builder([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/policy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/privacy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/resource([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/search([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/secure([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/settings([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/shopping([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/signup([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/terms([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/today([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/topics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/videos([^\\w.%-]|$)"
  ],
  "pattern": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.pt/([A-Za-z0-9_]{3,30})(/([A-Za-z0-9_-]+))?/?([?#].*)?$",
  "replace": [
   "https://pinterest.bunk.im/$2/$4",
   "https://pinterest.fsky.io/$2/$4",
   "https://pinless.nadeko.net/$2/$4",
   "https://pinless.pussthecat.org/$2/$4"
  ],
  "group": "pinterest:pinless"
 },
 {
  "select": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.pt/pin/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.pt/pin/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "replace": [
   "https://pinterest.bunk.im/pin/$2",
   "https://pinterest.fsky.io/pin/$2",
   "https://pinless.nadeko.net/pin/$2",
   "https://pinless.pussthecat.org/pin/$2"
  ],
  "group": "pinterest:pinless"
 },
 {
  "select": "^https?://(www\\.)?bsky\\.app/profile/([A-Za-z0-9.:_-]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.)?bsky\\.app/profile/([A-Za-z0-9.:_-]+)/?([?#].*)?$",
  "replace": [
   "https://witchsky.app/profile/$2"
  ],
  "group": "bluesky:witchsky"
 },
 {
  "select": "^https?://(www\\.)?bsky\\.app/profile/([A-Za-z0-9.:_-]+)/post/([A-Za-z0-9]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.)?bsky\\.app/profile/([A-Za-z0-9.:_-]+)/post/([A-Za-z0-9]+)/?([?#].*)?$",
  "replace": [
   "https://witchsky.app/profile/$2/post/$3",
   "https://skyview.social/?url=https://bsky.app/profile/$2/post/$3"
  ],
  "group": "bluesky:witchsky"
 },
 {
  "select": "^https?://(www\\.)?genius\\.com/([A-Za-z0-9%-]+-lyrics)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.)?genius\\.com/([A-Za-z0-9%-]+-lyrics)/?([?#].*)?$",
  "replace": [
   "https://fastsi.de/dumb/$2",
   "https://dumb.artemislena.eu/$2"
  ],
  "group": "genius:fastside"
 },
 {
  "select": "^https?://(www\\.)?medium\\.com/(@[A-Za-z0-9._-]+|[a-z0-9-]+)/([A-Za-z0-9-]*-)?([0-9a-f]{10,16})/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.)?medium\\.com/(@[A-Za-z0-9._-]+|[a-z0-9-]+)/([A-Za-z0-9-]*-)?([0-9a-f]{10,16})/?([?#].*)?$",
  "replace": [
   "https://fastsi.de/scribe/$2/$3$4",
   "https://md.vern.cc/$2/$3$4"
  ],
  "group": "medium:fastside"
 },
 {
  "select": "^https?://(www\\.)?pixiv\\.net/([a-z]{2}/)?(artworks|users)/([0-9]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.)?pixiv\\.net/([a-z]{2}/)?(artworks|users)/([0-9]+)/?([?#].*)?$",
  "replace": [
   "https://fastsi.de/pixivfe/$3/$4",
   "https://pixivfe.exozy.me/$3/$4"
  ],
  "group": "pixiv:fastside"
 },
 {
  "select": "^https?://(www\\.)?quora\\.com/([A-Za-z0-9%]+(-[A-Za-z0-9%]+)+)(/answers?/[^?#]*)?/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.)?quora\\.com/([A-Za-z0-9%]+(-[A-Za-z0-9%]+)+)(/answers?/[^?#]*)?/?([?#].*)?$",
  "replace": [
   "https://fastsi.de/quetre/$2",
   "https://qr.vern.cc/$2"
  ],
  "group": "quora:fastside"
 },
 {
  "select": "^https?://(www\\.)?quora\\.com/(profile|topic|unanswered)/([^/?#]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.)?quora\\.com/(profile|topic|unanswered)/([^/?#]+)/?([?#].*)?$",
  "replace": [
   "https://fastsi.de/quetre/$2/$3",
   "https://qr.vern.cc/$2/$3"
  ],
  "group": "quora:fastside"
 },
 {
  "select": "^https?://(www\\.)?t\\.me/([A-Za-z][A-Za-z0-9_]{3,31})(/[0-9]+)?/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?t\\.me/addemoji([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?t\\.me/addlist([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?t\\.me/addstickers([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?t\\.me/addtheme([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?t\\.me/boost([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?t\\.me/confirmphone([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?t\\.me/contact([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?t\\.me/giftcode([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?t\\.me/invoice([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?t\\.me/joinchat([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?t\\.me/login([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?t\\.me/proxy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?t\\.me/setlanguage([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?t\\.me/share([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?t\\.me/socks([^\\w.%-]|$)"
  ],
  "pattern": "^https?://(www\\.)?t\\.me/([A-Za-z][A-Za-z0-9_]{3,31})(/[0-9]+)?/?([?#].*)?$",
  "replace": [
   "https://t.me/s/$2$3"
  ],
  "group": "telegram:preview"
 },
 {
  "select": "^https?://(www\\.)?telegram\\.me/([A-Za-z][A-Za-z0-9_]{3,31})(/[0-9]+)?/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?telegram\\.me/addemoji([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?telegram\\.me/addlist([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?telegram\\.me/addstickers([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?telegram\\.me/addtheme([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?telegram\\.me/boost([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?telegram\\.me/confirmphone([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?telegram\\.me/contact([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?telegram\\.me/giftcode([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?telegram\\.me/invoice([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?telegram\\.me/joinchat([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?telegram\\.me/login([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?telegram\\.me/proxy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?telegram\\.me/setlanguage([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?telegram\\.me/share([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?telegram\\.me/socks([^\\w.%-]|$)"
  ],
  "pattern": "^https?://(www\\.)?telegram\\.me/([A-Za-z][A-Za-z0-9_]{3,31})(/[0-9]+)?/?([?#].*)?$",
  "replace": [
   "https://t.me/s/$2$3"
  ],
  "group": "telegram:preview"
 },
 {
  "select": "^https?://(www\\.)?tenor\\.com/([a-z]{2}(-[A-Za-z]{2})?/)?view/([A-Za-z0-9%-]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.)?tenor\\.com/([a-z]{2}(-[A-Za-z]{2})?/)?view/([A-Za-z0-9%-]+)/?([?#].*)?$",
  "replace": [
   "https://fastsi.de/soprano/view/$4",
   "https://sp.vern.cc/view/$4"
  ],
  "group": "tenor:fastside"
 },
 {
  "select": "^https?://(www\\.)?tumblr\\.com/([A-Za-z0-9-]+)(/[0-9]+(/[A-Za-z0-9-]*)?)?/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?tumblr\\.com/about([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/abuse([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/account([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/activity([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/apps([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/blog([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/business([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/communities([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/dashboard([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/developers([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/docs([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/explore([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/following([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/help([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/inbox([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/jobs([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/likes([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/live([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/login([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/logout([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/mega\\-editor([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/new([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/oauth([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/policy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/premium([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/press([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/privacy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/reblog([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/register([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/search([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/settings([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/support([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/tagged([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/tips([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/tumblr\\-mart([^\\w.%-]|$)"
  ],
  "pattern": "^https?://(www\\.)?tumblr\\.com/([A-Za-z0-9-]+)(/[0-9]+(/[A-Za-z0-9-]*)?)?/?([?#].*)?$",
  "replace": [
   "https://fastsi.de/priviblur/$2$3",
   "https://pb.bloat.cat/$2$3"
  ],
  "group": "tumblr:fastside"
 },
 {
  "select": "^https?://(www\\.)?youtu\\.be/([A-Za-z0-9_-]{11})/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.)?youtu\\.be/([A-Za-z0-9_-]{11})/?([?#].*)?$",
  "replace": [
   "https://fastsi.de/invidious/watch?v=$2",
   "https://fastsi.de/piped/watch?v=$2"
  ],
  "group": "youtube:fastside"
 },
 {
  "select": "^https?://(www\\.|m\\.)?goodreads\\.com/((book|author|list|shelf)/show|author/list|series|work/(editions|quotes|questions)|genres|quotes)/([^/?#]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.)?goodreads\\.com/((book|author|list|shelf)/show|author/list|series|work/(editions|quotes|questions)|genres|quotes)/([^/?#]+)/?([?#].*)?$",
  "replace": [
   "https://fastsi.de/biblioreads/$2/$5",
   "https://biblioreads.eu.org/$2/$5"
  ],
  "group": "goodreads:fastside"
 },
 {
  "select": "^https?://(www\\.|m\\.)?imgur\\.com/((a|gallery|t|user)/[A-Za-z0-9_-]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.)?imgur\\.com/((a|gallery|t|user)/[A-Za-z0-9_-]+)/?([?#].*)?$",
  "replace": [
   "https://fastsi.de/rimgo/$2",
   "https://imgur.artemislena.eu/$2"
  ],
  "group": "imgur:fastside"
 },
 {
  "select": "^https?://(www\\.|m\\.)?imgur\\.com/([A-Za-z0-9]{5,8})/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?imgur\\.com/about([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?imgur\\.com/account([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?imgur\\.com/apps([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?imgur\\.com/emerald([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?imgur\\.com/logout([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?imgur\\.com/memegen([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?imgur\\.com/privacy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?imgur\\.com/random([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?imgur\\.com/register([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?imgur\\.com/removal([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?imgur\\.com/rules([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?imgur\\.com/search([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?imgur\\.com/signin([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?imgur\\.com/stats([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?imgur\\.com/upload([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?imgur\\.com/vidgif([^\\w.%-]|$)"
  ],
  "pattern": "^https?://(www\\.|m\\.)?imgur\\.com/([A-Za-z0-9]{5,8})/?([?#].*)?$",
  "replace": [
   "https://fastsi.de/rimgo/$2",
   "https://imgur.artemislena.eu/$2"
  ],
  "group": "imgur:fastside"
 },
 {
  "select": "^https?://(www\\.|m\\.)?instagram\\.com/([A-Za-z0-9_.]+)/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?instagram\\.com/about([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/accounts([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/api([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/challenge([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/checkpoint([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/developer([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/direct([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/download([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/emails([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/explore([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/graphql([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/legal([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/oauth([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/p([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/privacy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/reel([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/reels([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/session([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/share([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/stories([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/tv([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/web([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/your_activity([^\\w.%-]|$)"
  ],
  "pattern": "^https?://(www\\.|m\\.)?instagram\\.com/([A-Za-z0-9_.]+)/?([?#].*)?$",
  "replace": [
   "https://anonyig.com/#reroute=$2",
   "https://imginn.com/$2/"
  ],
  "group": "instagram:anonyig"
 },
 {
  "select": "^https?://(www\\.|m\\.)?instagram\\.com/([A-Za-z0-9_.]+)/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?instagram\\.com/about([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/accounts([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/api([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/challenge([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/checkpoint([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/developer([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/direct([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/download([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/emails([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/explore([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/graphql([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/legal([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/oauth([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/p([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/privacy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/reel([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/reels([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/session([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/share([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/stories([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/tv([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/web([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/your_activity([^\\w.%-]|$)"
  ],
  "pattern": "^https?://(www\\.|m\\.)?instagram\\.com/([A-Za-z0-9_.]+)/?([?#].*)?$",
  "replace": [
   "https://dumpor.io/v/$2/",
   "https://imginn.com/$2/"
  ],
  "group": "instagram:dumpor"
 },
 {
  "select": "^https?://(www\\.|m\\.)?instagram\\.com/([A-Za-z0-9_.]+)/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?instagram\\.com/about([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/accounts([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/api([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/challenge([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/checkpoint([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/developer([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/direct([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/download([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/emails([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/explore([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/graphql([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/legal([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/oauth([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/p([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/privacy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/reel([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/reels([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/session([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/share([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/stories([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/tv([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/web([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/your_activity([^\\w.%-]|$)"
  ],
  "pattern": "^https?://(www\\.|m\\.)?instagram\\.com/([A-Za-z0-9_.]+)/?([?#].*)?$",
  "replace": [
   "https://imginn.com/$2/",
   "https://fastsi.de/kittygram/$2"
  ],
  "group": "instagram:imginn"
 },
 {
  "select": "^https?://(www\\.|m\\.)?instagram\\.com/([A-Za-z0-9_.]+)/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?instagram\\.com/about([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/accounts([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/api([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/challenge([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/checkpoint([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/developer([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/direct([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/download([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/emails([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/explore([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/graphql([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/legal([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/oauth([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/p([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/privacy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/reel([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/reels([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/session([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/share([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/stories([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/tv([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/web([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/your_activity([^\\w.%-]|$)"
  ],
  "pattern": "^https?://(www\\.|m\\.)?instagram\\.com/([A-Za-z0-9_.]+)/?([?#].*)?$",
  "replace": [
   "https://kg.meowing.de/$2",
   "https://fastsi.de/kittygram/$2",
   "https://imginn.com/$2/"
  ],
  "group": "instagram:kittygram"
 },
 {
  "select": "^https?://(www\\.|m\\.)?instagram\\.com/([A-Za-z0-9_.]+/)?(p|reels?|tv)/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?instagram\\.com/share([^\\w.%-]|$)"
  ],
  "pattern": "^https?://(www\\.|m\\.)?instagram\\.com/([A-Za-z0-9_.]+/)?(p|reels?|tv)/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "replace": [
   "https://imginn.com/p/$4/",
   "https://fastsi.de/kittygram/p/$4"
  ],
  "group": "instagram:imginn"
 },
 {
  "select": "^https?://(www\\.|m\\.)?instagram\\.com/([A-Za-z0-9_.]+/)?(p|reels?|tv)/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?instagram\\.com/share([^\\w.%-]|$)"
  ],
  "pattern": "^https?://(www\\.|m\\.)?instagram\\.com/([A-Za-z0-9_.]+/)?(p|reels?|tv)/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "replace": [
   "https://kg.meowing.de/p/$4",
   "https://fastsi.de/kittygram/p/$4",
   "https://imginn.com/p/$4/"
  ],
  "group": "instagram:kittygram"
 },
 {
  "select": "^https?://(www\\.|m\\.)?tiktok\\.com/@([\\w.-]+)/(video|photo)/([0-9]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.)?tiktok\\.com/@([\\w.-]+)/(video|photo)/([0-9]+)/?([?#].*)?$",
  "replace": [
   "https://einzzcookie.org/#reroute=https://www.tiktok.com/@$2/$3/$4",
   "https://exporttok.com/tiktok/viewer/@$2/$4"
  ],
  "group": "tiktok:einzz"
 },
 {
  "select": "^https?://(www\\.|m\\.)?tiktok\\.com/@([\\w.-]+)/(video|photo)/([0-9]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.)?tiktok\\.com/@([\\w.-]+)/(video|photo)/([0-9]+)/?([?#].*)?$",
  "replace": [
   "https://exporttok.com/tiktok/viewer/@$2/$4",
   "https://fastsi.de/proxitok/@$2/video/$4"
  ],
  "group": "tiktok:exporttok"
 },
 {
  "select": "^https?://(www\\.|m\\.)?tiktok\\.com/@([\\w.-]+)/(video|photo)/([0-9]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.)?tiktok\\.com/@([\\w.-]+)/(video|photo)/([0-9]+)/?([?#].*)?$",
  "replace": [
   "https://urlebird.com/video/$4/",
   "https://exporttok.com/tiktok/viewer/@$2/$4"
  ],
  "group": "tiktok:urlebird"
 },
 {
  "select": "^https?://(www\\.|m\\.)?tiktok\\.com/@([\\w.-]+)/(video|photo)/([0-9]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.)?tiktok\\.com/@([\\w.-]+)/(video|photo)/([0-9]+)/?([?#].*)?$",
  "replace": [
   "https://www.tikvib.com/#reroute=https://www.tiktok.com/@$2/$3/$4",
   "https://exporttok.com/tiktok/viewer/@$2/$4"
  ],
  "group": "tiktok:tikvib"
 },
 {
  "select": "^https?://(www\\.|m\\.)?tiktok\\.com/@([\\w.-]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.)?tiktok\\.com/@([\\w.-]+)/?([?#].*)?$",
  "replace": [
   "https://einzzcookie.org/#reroute=@$2",
   "https://exporttok.com/tiktok/account/$2"
  ],
  "group": "tiktok:einzz"
 },
 {
  "select": "^https?://(www\\.|m\\.)?tiktok\\.com/@([\\w.-]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.)?tiktok\\.com/@([\\w.-]+)/?([?#].*)?$",
  "replace": [
   "https://exporttok.com/tiktok/account/$2",
   "https://fastsi.de/proxitok/@$2"
  ],
  "group": "tiktok:exporttok"
 },
 {
  "select": "^https?://(www\\.|m\\.)?tiktok\\.com/@([\\w.-]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.)?tiktok\\.com/@([\\w.-]+)/?([?#].*)?$",
  "replace": [
   "https://peekprofile.com/#reroute=$2",
   "https://exporttok.com/tiktok/account/$2"
  ],
  "group": "tiktok:peekprofile"
 },
 {
  "select": "^https?://(www\\.|m\\.)?tiktok\\.com/@([\\w.-]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.)?tiktok\\.com/@([\\w.-]+)/?([?#].*)?$",
  "replace": [
   "https://urlebird.com/user/$2/",
   "https://exporttok.com/tiktok/account/$2"
  ],
  "group": "tiktok:urlebird"
 },
 {
  "select": "^https?://(www\\.|m\\.)?tiktok\\.com/@([\\w.-]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.)?tiktok\\.com/@([\\w.-]+)/?([?#].*)?$",
  "replace": [
   "https://www.tikvib.com/profile/$2",
   "https://exporttok.com/tiktok/account/$2"
  ],
  "group": "tiktok:tikvib"
 },
 {
  "select": "^https?://(www\\.|m\\.)?tiktok\\.com/@/(video|photo)/([0-9]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.)?tiktok\\.com/@/(video|photo)/([0-9]+)/?([?#].*)?$",
  "replace": [
   "https://einzzcookie.org/#reroute=https://www.tiktok.com/@/$2/$3",
   "https://exporttok.com/tiktok/viewer/@/$3"
  ],
  "group": "tiktok:einzz"
 },
 {
  "select": "^https?://(www\\.|m\\.)?tiktok\\.com/@/(video|photo)/([0-9]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.)?tiktok\\.com/@/(video|photo)/([0-9]+)/?([?#].*)?$",
  "replace": [
   "https://exporttok.com/tiktok/viewer/@/$3"
  ],
  "group": "tiktok:exporttok"
 },
 {
  "select": "^https?://(www\\.|m\\.)?tiktok\\.com/@/(video|photo)/([0-9]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.)?tiktok\\.com/@/(video|photo)/([0-9]+)/?([?#].*)?$",
  "replace": [
   "https://urlebird.com/video/$3/",
   "https://exporttok.com/tiktok/viewer/@/$3"
  ],
  "group": "tiktok:urlebird"
 },
 {
  "select": "^https?://(www\\.|m\\.)?twitch\\.tv/([A-Za-z0-9_]{3,25})/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?twitch\\.tv/bits([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitch\\.tv/broadcast([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitch\\.tv/creatorcamp([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitch\\.tv/directory([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitch\\.tv/downloads([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitch\\.tv/drops([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitch\\.tv/friends([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitch\\.tv/inventory([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitch\\.tv/jobs([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitch\\.tv/login([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitch\\.tv/logout([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitch\\.tv/messages([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitch\\.tv/moderator([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitch\\.tv/p([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitch\\.tv/payments([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitch\\.tv/popout([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitch\\.tv/prime([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitch\\.tv/privacy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitch\\.tv/search([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitch\\.tv/settings([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitch\\.tv/signup([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitch\\.tv/store([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitch\\.tv/subscriptions([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitch\\.tv/turbo([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitch\\.tv/videos([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitch\\.tv/wallet([^\\w.%-]|$)"
  ],
  "pattern": "^https?://(www\\.|m\\.)?twitch\\.tv/([A-Za-z0-9_]{3,25})/?([?#].*)?$",
  "replace": [
   "https://fastsi.de/safetwitch/$2",
   "https://twineo.drgns.space/$2"
  ],
  "group": "twitch:fastside"
 },
 {
  "select": "^https?://(www\\.|m\\.)?twitch\\.tv/[A-Za-z0-9_]{3,25}/clip/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.)?twitch\\.tv/[A-Za-z0-9_]{3,25}/clip/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "replace": [
   "https://fastsi.de/safetwitch/clip/$2",
   "https://twineo.drgns.space/clip/$2"
  ],
  "group": "twitch:fastside"
 },
 {
  "select": "^https?://(www\\.|m\\.)?twitch\\.tv/videos/([0-9]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.)?twitch\\.tv/videos/([0-9]+)/?([?#].*)?$",
  "replace": [
   "https://fastsi.de/safetwitch/videos/$2",
   "https://twineo.drgns.space/videos/$2"
  ],
  "group": "twitch:fastside"
 },
 {
  "select": "^https?://(www\\.|m\\.)?youtube\\.com/(@[A-Za-z0-9_.-]+|channel/UC[A-Za-z0-9_-]{22})/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.)?youtube\\.com/(@[A-Za-z0-9_.-]+|channel/UC[A-Za-z0-9_-]{22})/?([?#].*)?$",
  "replace": [
   "https://fastsi.de/invidious/$2"
  ],
  "group": "youtube:fastside"
 },
 {
  "select": "^https?://(www\\.|m\\.)?youtube\\.com/(shorts|live)/([A-Za-z0-9_-]{11})/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.)?youtube\\.com/(shorts|live)/([A-Za-z0-9_-]{11})/?([?#].*)?$",
  "replace": [
   "https://fastsi.de/invidious/watch?v=$3",
   "https://fastsi.de/piped/watch?v=$3"
  ],
  "group": "youtube:fastside"
 },
 {
  "select": "^https?://(www\\.|m\\.)?youtube\\.com/playlist\\?(.*&)?list=([A-Za-z0-9_-]+)([&#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.)?youtube\\.com/playlist\\?(.*&)?list=([A-Za-z0-9_-]+)([&#].*)?$",
  "replace": [
   "https://fastsi.de/invidious/playlist?list=$3",
   "https://fastsi.de/piped/playlist?list=$3"
  ],
  "group": "youtube:fastside"
 },
 {
  "select": "^https?://(www\\.|m\\.)?youtube\\.com/watch\\?(.*&)?v=([A-Za-z0-9_-]{11})([&#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.)?youtube\\.com/watch\\?(.*&)?v=([A-Za-z0-9_-]{11})([&#].*)?$",
  "replace": [
   "https://fastsi.de/invidious/watch?v=$3",
   "https://fastsi.de/piped/watch?v=$3"
  ],
  "group": "youtube:fastside"
 },
 {
  "select": "^https?://(www\\.|m\\.|web\\.|mbasic\\.)?facebook\\.com/([A-Za-z0-9.]{5,50})/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?facebook\\.com/about([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/ads([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/bookmarks([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/business([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/checkpoint([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/dialog([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/events([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/friends([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/fundraisers([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/gaming([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/groups([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/hashtag([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/help([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/home\\.php([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/legal([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/login([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/login\\.php([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/logout([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/marketplace([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/media([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/memories([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/messages([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/notifications([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/pages([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/people([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/permalink\\.php([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/photo\\.php([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/places([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/plugins([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/policies([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/policy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/privacy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/profile\\.php([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/recover([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/reels([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/saved([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/search([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/settings([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/sharer([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/sharer\\.php([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/signup([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/stories([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/story\\.php([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/terms([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/video([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/videos([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/watch([^\\w.%-]|$)"
  ],
  "pattern": "^https?://(www\\.|m\\.|web\\.|mbasic\\.)?facebook\\.com/([A-Za-z0-9.]{5,50})/?([?#].*)?$",
  "replace": [
   "https://peekvoya.com/#reroute=https://www.facebook.com/$2"
  ],
  "group": "facebook:peekvoya"
 },
 {
  "select": "^https?://(www\\.|m\\.|web\\.|mbasic\\.)?facebook\\.com/profile\\.php\\?(.*&)?id=([0-9]+)([&#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.|web\\.|mbasic\\.)?facebook\\.com/profile\\.php\\?(.*&)?id=([0-9]+)([&#].*)?$",
  "replace": [
   "https://peekvoya.com/#reroute=$3"
  ],
  "group": "facebook:peekvoya"
 },
 {
  "select": "^https?://(www\\.|mobile\\.)?twitter\\.com/([A-Za-z0-9_]+)/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?twitter\\.com/about([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/account([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/bookmarks([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/communities([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/compose([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/download([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/explore([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/grok([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/hashtag([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/home([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/i([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/intent([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/jobs([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/lists([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/login([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/logout([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/messages([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/notifications([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/premium([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/privacy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/search([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/settings([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/share([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/signup([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/topics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/tos([^\\w.%-]|$)"
  ],
  "pattern": "^https?://(www\\.|mobile\\.)?twitter\\.com/([A-Za-z0-9_]+)/?([?#].*)?$",
  "replace": [
   "https://twstalker.com/$2",
   "https://xcancel.com/$2",
   "https://nitter.net/$2"
  ],
  "group": "twitter:twstalker"
 },
 {
  "select": "^https?://(www\\.|mobile\\.)?twitter\\.com/([A-Za-z0-9_]+)/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?twitter\\.com/about([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/account([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/bookmarks([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/communities([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/compose([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/download([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/explore([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/grok([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/hashtag([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/home([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/i([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/intent([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/jobs([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/lists([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/login([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/logout([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/messages([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/notifications([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/premium([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/privacy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/search([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/settings([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/share([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/signup([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/topics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/tos([^\\w.%-]|$)"
  ],
  "pattern": "^https?://(www\\.|mobile\\.)?twitter\\.com/([A-Za-z0-9_]+)/?([?#].*)?$",
  "replace": [
   "https://www.sotwe.com/$2",
   "https://twstalker.com/$2"
  ],
  "group": "twitter:sotwe"
 },
 {
  "select": "^https?://(www\\.|mobile\\.)?twitter\\.com/([A-Za-z0-9_]+)/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?twitter\\.com/about([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/account([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/bookmarks([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/communities([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/compose([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/download([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/explore([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/grok([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/hashtag([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/home([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/i([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/intent([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/jobs([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/lists([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/login([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/logout([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/messages([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/notifications([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/premium([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/privacy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/search([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/settings([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/share([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/signup([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/topics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/tos([^\\w.%-]|$)"
  ],
  "pattern": "^https?://(www\\.|mobile\\.)?twitter\\.com/([A-Za-z0-9_]+)/?([?#].*)?$",
  "replace": [
   "https://xitter.cf/$2",
   "https://xcancel.com/$2",
   "https://nitter.net/$2",
   "https://fastsi.de/shitter/$2"
  ],
  "group": "twitter:xitter"
 },
 {
  "select": "^https?://(www\\.|mobile\\.)?twitter\\.com/([A-Za-z0-9_]+/status/[0-9]+)(/[a-z]+(/[0-9]+)?)?/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|mobile\\.)?twitter\\.com/([A-Za-z0-9_]+/status/[0-9]+)(/[a-z]+(/[0-9]+)?)?/?([?#].*)?$",
  "replace": [
   "https://twstalker.com/$2",
   "https://xcancel.com/$2",
   "https://nitter.net/$2"
  ],
  "group": "twitter:twstalker"
 },
 {
  "select": "^https?://(www\\.|mobile\\.)?twitter\\.com/([A-Za-z0-9_]+/status/[0-9]+)(/[a-z]+(/[0-9]+)?)?/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|mobile\\.)?twitter\\.com/([A-Za-z0-9_]+/status/[0-9]+)(/[a-z]+(/[0-9]+)?)?/?([?#].*)?$",
  "replace": [
   "https://xitter.cf/$2",
   "https://xcancel.com/$2",
   "https://nitter.net/$2",
   "https://fastsi.de/shitter/$2"
  ],
  "group": "twitter:xitter"
 },
 {
  "select": "^https?://(www\\.|mobile\\.)?twitter\\.com/i/web/status/([0-9]+)(/[a-z]+(/[0-9]+)?)?/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|mobile\\.)?twitter\\.com/i/web/status/([0-9]+)(/[a-z]+(/[0-9]+)?)?/?([?#].*)?$",
  "replace": [
   "https://xitter.cf/i/status/$2",
   "https://xcancel.com/i/status/$2",
   "https://nitter.net/i/status/$2",
   "https://fastsi.de/shitter/i/status/$2"
  ],
  "group": "twitter:xitter"
 },
 {
  "select": "^https?://(www\\.|mobile\\.)?x\\.com/([A-Za-z0-9_]+)/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?x\\.com/about([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/account([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/bookmarks([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/communities([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/compose([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/download([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/explore([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/grok([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/hashtag([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/home([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/i([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/intent([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/jobs([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/lists([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/login([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/logout([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/messages([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/notifications([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/premium([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/privacy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/search([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/settings([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/share([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/signup([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/topics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/tos([^\\w.%-]|$)"
  ],
  "pattern": "^https?://(www\\.|mobile\\.)?x\\.com/([A-Za-z0-9_]+)/?([?#].*)?$",
  "replace": [
   "https://twstalker.com/$2",
   "https://xcancel.com/$2",
   "https://nitter.net/$2"
  ],
  "group": "twitter:twstalker"
 },
 {
  "select": "^https?://(www\\.|mobile\\.)?x\\.com/([A-Za-z0-9_]+)/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?x\\.com/about([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/account([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/bookmarks([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/communities([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/compose([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/download([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/explore([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/grok([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/hashtag([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/home([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/i([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/intent([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/jobs([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/lists([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/login([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/logout([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/messages([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/notifications([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/premium([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/privacy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/search([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/settings([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/share([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/signup([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/topics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/tos([^\\w.%-]|$)"
  ],
  "pattern": "^https?://(www\\.|mobile\\.)?x\\.com/([A-Za-z0-9_]+)/?([?#].*)?$",
  "replace": [
   "https://www.sotwe.com/$2",
   "https://twstalker.com/$2"
  ],
  "group": "twitter:sotwe"
 },
 {
  "select": "^https?://(www\\.|mobile\\.)?x\\.com/([A-Za-z0-9_]+)/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?x\\.com/about([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/account([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/bookmarks([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/communities([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/compose([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/download([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/explore([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/grok([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/hashtag([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/home([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/i([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/intent([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/jobs([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/lists([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/login([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/logout([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/messages([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/notifications([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/premium([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/privacy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/search([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/settings([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/share([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/signup([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/topics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/tos([^\\w.%-]|$)"
  ],
  "pattern": "^https?://(www\\.|mobile\\.)?x\\.com/([A-Za-z0-9_]+)/?([?#].*)?$",
  "replace": [
   "https://xitter.cf/$2",
   "https://xcancel.com/$2",
   "https://nitter.net/$2",
   "https://fastsi.de/shitter/$2"
  ],
  "group": "twitter:xitter"
 },
 {
  "select": "^https?://(www\\.|mobile\\.)?x\\.com/([A-Za-z0-9_]+/status/[0-9]+)(/[a-z]+(/[0-9]+)?)?/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|mobile\\.)?x\\.com/([A-Za-z0-9_]+/status/[0-9]+)(/[a-z]+(/[0-9]+)?)?/?([?#].*)?$",
  "replace": [
   "https://twstalker.com/$2",
   "https://xcancel.com/$2",
   "https://nitter.net/$2"
  ],
  "group": "twitter:twstalker"
 },
 {
  "select": "^https?://(www\\.|mobile\\.)?x\\.com/([A-Za-z0-9_]+/status/[0-9]+)(/[a-z]+(/[0-9]+)?)?/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|mobile\\.)?x\\.com/([A-Za-z0-9_]+/status/[0-9]+)(/[a-z]+(/[0-9]+)?)?/?([?#].*)?$",
  "replace": [
   "https://xitter.cf/$2",
   "https://xcancel.com/$2",
   "https://nitter.net/$2",
   "https://fastsi.de/shitter/$2"
  ],
  "group": "twitter:xitter"
 },
 {
  "select": "^https?://(www\\.|mobile\\.)?x\\.com/i/web/status/([0-9]+)(/[a-z]+(/[0-9]+)?)?/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|mobile\\.)?x\\.com/i/web/status/([0-9]+)(/[a-z]+(/[0-9]+)?)?/?([?#].*)?$",
  "replace": [
   "https://xitter.cf/i/status/$2",
   "https://xcancel.com/i/status/$2",
   "https://nitter.net/i/status/$2",
   "https://fastsi.de/shitter/i/status/$2"
  ],
  "group": "twitter:xitter"
 },
 {
  "select": "^https?://clips\\.twitch\\.tv/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://clips\\.twitch\\.tv/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "replace": [
   "https://fastsi.de/safetwitch/clip/$1",
   "https://twineo.drgns.space/clip/$1"
  ],
  "group": "twitch:fastside"
 },
 {
  "select": "^https?://i\\.imgur\\.com/([A-Za-z0-9]{5,8})\\.([A-Za-z0-9]{3,4})([?#].*)?$",
  "except": [],
  "pattern": "^https?://i\\.imgur\\.com/([A-Za-z0-9]{5,8})\\.([A-Za-z0-9]{3,4})([?#].*)?$",
  "replace": [
   "https://fastsi.de/rimgo/$1.$2",
   "https://imgur.artemislena.eu/$1.$2"
  ],
  "group": "imgur:fastside"
 },
 {
  "select": "^https?://([^/]+\\.)?bloomberg\\.com([^\\w.%-]|$)",
  "except": [],
  "pattern": "^http(s?://((www\\.)?bloomberg\\.com/news/articles/[0-9]{4}-[0-9]{2}-[0-9]{2}/[^/?#]+/?))(\\?(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*(&(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*)*)?(#.*)?$",
  "replace": [
   "https://archive.is/timegate/http$1",
   "https://archive.ph/timegate/http$1",
   "https://archive.li/timegate/http$1",
   "https://archive.md/timegate/http$1"
  ],
  "group": "articles:archive"
 },
 {
  "select": "^https?://([^/]+\\.)?economist\\.com([^\\w.%-]|$)",
  "except": [],
  "pattern": "^http(s?://((www\\.)?economist\\.com/[^/?#]+/[0-9]{4}/[0-9]{2}/[0-9]{2}/[^/?#]+/?))(\\?(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*(&(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*)*)?(#.*)?$",
  "replace": [
   "https://archive.is/timegate/http$1",
   "https://archive.ph/timegate/http$1",
   "https://archive.li/timegate/http$1",
   "https://archive.md/timegate/http$1"
  ],
  "group": "articles:archive"
 },
 {
  "select": "^https?://([^/]+\\.)?folha\\.uol\\.com\\.br([^\\w.%-]|$)",
  "except": [],
  "pattern": "^http(s?://((www\\.|www1\\.)?folha\\.uol\\.com\\.br/[^/?#]+/[0-9]{4}/[0-9]{2}/[^/?#]+\\.shtml/?))(\\?(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*(&(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*)*)?(#.*)?$",
  "replace": [
   "https://archive.is/timegate/http$1",
   "https://archive.ph/timegate/http$1",
   "https://archive.li/timegate/http$1",
   "https://archive.md/timegate/http$1"
  ],
  "group": "articles:archive"
 },
 {
  "select": "^https?://([^/]+\\.)?fortune\\.com([^\\w.%-]|$)",
  "except": [],
  "pattern": "^http(s?://((www\\.)?fortune\\.com/[0-9]{4}/[0-9]{2}/[0-9]{2}/[^/?#]+/?))(\\?(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*(&(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*)*)?(#.*)?$",
  "replace": [
   "https://archive.is/timegate/http$1",
   "https://archive.ph/timegate/http$1",
   "https://archive.li/timegate/http$1",
   "https://archive.md/timegate/http$1"
  ],
  "group": "articles:archive"
 },
 {
  "select": "^https?://([^/]+\\.)?ft\\.com([^\\w.%-]|$)",
  "except": [],
  "pattern": "^http(s?://((www\\.)?ft\\.com/content/[a-fA-F0-9-]{36}/?))(\\?(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*(&(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*)*)?(#.*)?$",
  "replace": [
   "https://archive.is/timegate/http$1",
   "https://archive.ph/timegate/http$1",
   "https://archive.li/timegate/http$1",
   "https://archive.md/timegate/http$1"
  ],
  "group": "articles:archive"
 },
 {
  "select": "^https?://([^/]+\\.)?hbr\\.org([^\\w.%-]|$)",
  "except": [],
  "pattern": "^http(s?://((www\\.)?hbr\\.org/[0-9]{4}/[0-9]{2}/[^/?#]+/?))(\\?(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*(&(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*)*)?(#.*)?$",
  "replace": [
   "https://archive.is/timegate/http$1",
   "https://archive.ph/timegate/http$1",
   "https://archive.li/timegate/http$1",
   "https://archive.md/timegate/http$1"
  ],
  "group": "articles:archive"
 },
 {
  "select": "^https?://([^/]+\\.)?nytimes\\.com([^\\w.%-]|$)",
  "except": [],
  "pattern": "^http(s?://((www\\.)?nytimes\\.com/[0-9]{4}/[0-9]{2}/[0-9]{2}/[^?#]+\\.html/?))(\\?(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*(&(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*)*)?(#.*)?$",
  "replace": [
   "https://archive.is/timegate/http$1",
   "https://archive.ph/timegate/http$1",
   "https://archive.li/timegate/http$1",
   "https://archive.md/timegate/http$1"
  ],
  "group": "articles:archive"
 },
 {
  "select": "^https?://([^/]+\\.)?oglobo\\.globo\\.com([^\\w.%-]|$)",
  "except": [],
  "pattern": "^http(s?://((www\\.)?oglobo\\.globo\\.com/[^?#]+/noticia/[0-9]{4}/[0-9]{2}/[0-9]{2}/[^?#]+\\.ghtml/?))(\\?(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*(&(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*)*)?(#.*)?$",
  "replace": [
   "https://archive.is/timegate/http$1",
   "https://archive.ph/timegate/http$1",
   "https://archive.li/timegate/http$1",
   "https://archive.md/timegate/http$1"
  ],
  "group": "articles:archive"
 },
 {
  "select": "^https?://([^/]+\\.)?scientificamerican\\.com([^\\w.%-]|$)",
  "except": [],
  "pattern": "^http(s?://((www\\.)?scientificamerican\\.com/article/[^/?#]+/?))(\\?(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*(&(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*)*)?(#.*)?$",
  "replace": [
   "https://archive.is/timegate/http$1",
   "https://archive.ph/timegate/http$1",
   "https://archive.li/timegate/http$1",
   "https://archive.md/timegate/http$1"
  ],
  "group": "articles:archive"
 },
 {
  "select": "^https?://([^/]+\\.)?telegraph\\.co\\.uk([^\\w.%-]|$)",
  "except": [],
  "pattern": "^http(s?://((www\\.)?telegraph\\.co\\.uk/[^?#]+/[0-9]{4}/[0-9]{2}/[0-9]{2}/[^/?#]+/?))(\\?(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*(&(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*)*)?(#.*)?$",
  "replace": [
   "https://archive.is/timegate/http$1",
   "https://archive.ph/timegate/http$1",
   "https://archive.li/timegate/http$1",
   "https://archive.md/timegate/http$1"
  ],
  "group": "articles:archive"
 },
 {
  "select": "^https?://([^/]+\\.)?theatlantic\\.com([^\\w.%-]|$)",
  "except": [],
  "pattern": "^http(s?://((www\\.)?theatlantic\\.com/[^?#]+/archive/[0-9]{4}/[0-9]{2}/[^?#]+/[0-9]+/?))(\\?(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*(&(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*)*)?(#.*)?$",
  "replace": [
   "https://archive.is/timegate/http$1",
   "https://archive.ph/timegate/http$1",
   "https://archive.li/timegate/http$1",
   "https://archive.md/timegate/http$1"
  ],
  "group": "articles:archive"
 },
 {
  "select": "^https?://([^/]+\\.)?valor\\.globo\\.com([^\\w.%-]|$)",
  "except": [],
  "pattern": "^http(s?://((www\\.)?valor\\.globo\\.com/[^?#]+/noticia/[0-9]{4}/[0-9]{2}/[0-9]{2}/[^?#]+\\.ghtml/?))(\\?(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*(&(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*)*)?(#.*)?$",
  "replace": [
   "https://archive.is/timegate/http$1",
   "https://archive.ph/timegate/http$1",
   "https://archive.li/timegate/http$1",
   "https://archive.md/timegate/http$1"
  ],
  "group": "articles:archive"
 },
 {
  "select": "^https?://([^/]+\\.)?washingtonpost\\.com([^\\w.%-]|$)",
  "except": [],
  "pattern": "^http(s?://((www\\.)?washingtonpost\\.com/[^?#]+/[0-9]{4}/[0-9]{2}/[0-9]{2}/[^/?#]+/?))(\\?(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*(&(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*)*)?(#.*)?$",
  "replace": [
   "https://archive.is/timegate/http$1",
   "https://archive.ph/timegate/http$1",
   "https://archive.li/timegate/http$1",
   "https://archive.md/timegate/http$1"
  ],
  "group": "articles:archive"
 },
 {
  "select": "^https?://([^/]+\\.)?wired\\.com([^\\w.%-]|$)",
  "except": [],
  "pattern": "^http(s?://((www\\.)?wired\\.com/story/[^/?#]+/?))(\\?(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*(&(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*)*)?(#.*)?$",
  "replace": [
   "https://archive.is/timegate/http$1",
   "https://archive.ph/timegate/http$1",
   "https://archive.li/timegate/http$1",
   "https://archive.md/timegate/http$1"
  ],
  "group": "articles:archive"
 }
];
  const PLATFORMS = [
 {
  "id": "twitter",
  "title": "X / Twitter",
  "stable": {
   "group": "twitter:xitter",
   "name": "Xitter"
  },
  "experimental": [
   {
    "id": "twitter-twstalker",
    "group": "twitter:twstalker",
    "name": "TwStalker"
   },
   {
    "id": "twitter-sotwe",
    "group": "twitter:sotwe",
    "name": "Sotwe"
   }
  ]
 },
 {
  "id": "instagram",
  "title": "Instagram",
  "stable": {
   "group": "instagram:imginn",
   "name": "Imginn"
  },
  "experimental": [
   {
    "id": "instagram-dumpor",
    "group": "instagram:dumpor",
    "name": "Dumpor"
   },
   {
    "id": "instagram-anonyig",
    "group": "instagram:anonyig",
    "name": "AnonyIG"
   },
   {
    "id": "instagram-kittygram",
    "group": "instagram:kittygram",
    "name": "KittyGram (kg.meowing.de)"
   }
  ]
 },
 {
  "id": "tiktok",
  "title": "TikTok",
  "stable": {
   "group": "tiktok:exporttok",
   "name": "ExportTok"
  },
  "experimental": [
   {
    "id": "tiktok-einzz",
    "group": "tiktok:einzz",
    "name": "EinzzTools"
   },
   {
    "id": "tiktok-tikvib",
    "group": "tiktok:tikvib",
    "name": "TikVib"
   },
   {
    "id": "tiktok-urlebird",
    "group": "tiktok:urlebird",
    "name": "Urlebird"
   },
   {
    "id": "tiktok-peekprofile",
    "group": "tiktok:peekprofile",
    "name": "PeekProfile"
   }
  ]
 },
 {
  "id": "reddit",
  "title": "Reddit",
  "stable": {
   "group": "reddit:old",
   "name": "Old Reddit"
  },
  "experimental": [
   {
    "id": "reddit-redlib",
    "group": "reddit:redlib-catsarch",
    "name": "Redlib (direct instances)"
   }
  ]
 },
 {
  "id": "articles",
  "title": "News articles",
  "stable": {
   "group": "articles:archive",
   "name": "archive.today (.is)"
  },
  "experimental": []
 },
 {
  "id": "facebook",
  "title": "Facebook",
  "stable": null,
  "experimental": [
   {
    "id": "facebook",
    "group": "facebook:peekvoya",
    "name": "PeekVoya"
   }
  ]
 },
 {
  "id": "pinterest",
  "title": "Pinterest",
  "stable": null,
  "experimental": [
   {
    "id": "pinterest",
    "group": "pinterest:pinless",
    "name": "Pinless"
   }
  ]
 },
 {
  "id": "tumblr",
  "title": "Tumblr",
  "stable": null,
  "experimental": [
   {
    "id": "tumblr",
    "group": "tumblr:fastside",
    "name": "PriviBlur via Fastside"
   }
  ]
 },
 {
  "id": "youtube",
  "title": "YouTube",
  "stable": null,
  "experimental": [
   {
    "id": "youtube",
    "group": "youtube:fastside",
    "name": "Invidious via Fastside"
   }
  ]
 },
 {
  "id": "twitch",
  "title": "Twitch",
  "stable": null,
  "experimental": [
   {
    "id": "twitch",
    "group": "twitch:fastside",
    "name": "SafeTwitch via Fastside"
   }
  ]
 },
 {
  "id": "bluesky",
  "title": "Bluesky",
  "stable": null,
  "experimental": [
   {
    "id": "bluesky",
    "group": "bluesky:witchsky",
    "name": "WitchSky"
   }
  ]
 },
 {
  "id": "telegram",
  "title": "Telegram",
  "stable": null,
  "experimental": [
   {
    "id": "telegram",
    "group": "telegram:preview",
    "name": "Telegram web preview"
   }
  ]
 },
 {
  "id": "imgur",
  "title": "Imgur",
  "stable": null,
  "experimental": [
   {
    "id": "imgur",
    "group": "imgur:fastside",
    "name": "Rimgo via Fastside"
   }
  ]
 },
 {
  "id": "quora",
  "title": "Quora",
  "stable": null,
  "experimental": [
   {
    "id": "quora",
    "group": "quora:fastside",
    "name": "Quetre via Fastside"
   }
  ]
 },
 {
  "id": "medium",
  "title": "Medium",
  "stable": null,
  "experimental": [
   {
    "id": "medium",
    "group": "medium:fastside",
    "name": "Scribe via Fastside"
   }
  ]
 },
 {
  "id": "fandom",
  "title": "Fandom",
  "stable": null,
  "experimental": [
   {
    "id": "fandom",
    "group": "fandom:fastside",
    "name": "BreezeWiki via Fastside"
   }
  ]
 },
 {
  "id": "genius",
  "title": "Genius",
  "stable": null,
  "experimental": [
   {
    "id": "genius",
    "group": "genius:fastside",
    "name": "Dumb via Fastside"
   }
  ]
 },
 {
  "id": "goodreads",
  "title": "Goodreads",
  "stable": null,
  "experimental": [
   {
    "id": "goodreads",
    "group": "goodreads:fastside",
    "name": "BiblioReads via Fastside"
   }
  ]
 },
 {
  "id": "pixiv",
  "title": "Pixiv",
  "stable": null,
  "experimental": [
   {
    "id": "pixiv",
    "group": "pixiv:fastside",
    "name": "PixivFE via Fastside"
   }
  ]
 },
 {
  "id": "tenor",
  "title": "Tenor",
  "stable": null,
  "experimental": [
   {
    "id": "tenor",
    "group": "tenor:fastside",
    "name": "Soprano via Fastside"
   }
  ]
 }
];
  const KEY = 'experimental';
  const OFF = 'disabled';
  const read = key => {
    try {
      const value = typeof GM_getValue === 'function' ? GM_getValue(key, []) : [];
      return Array.isArray(value) ? value : [];
    } catch {
      return [];
    }
  };
  const viewers = platform => platform.experimental.map(viewer => viewer.group);
  // The group a platform redirects to, or '' when it is off.
  const choiceOf = (platform, enabled, off) => {
    const viewer = platform.experimental.find(candidate => enabled.includes(candidate.id));
    if (viewer) return viewer.group;
    return platform.stable && !off.has(platform.id) ? platform.stable.group : '';
  };
  const defaultOf = platform => (platform.stable ? platform.stable.group : '');
  const stored = read(KEY);
  const disabled = new Set(read(OFF));
  const choices = new Map(PLATFORMS.map(platform => [platform.id, choiceOf(platform, stored, disabled)]));
  const groups = new Set(choices.values());
  // Fallback options. The redirect engine reads the same key and applies the same defaults.
  const MODES = [
    ['all', 'Try all alternatives'],
    ['primary', 'Main alternative only'],
    ['direct', 'No checks (fastest)'],
  ];
  const TIMEOUTS = [['1500', 'Fast (1.5 s)'], ['2500', 'Normal (2.5 s)'], ['5000', 'Patient (5 s)']];
  const FALLBACK_DEFAULTS = { mode: 'all', timeout: '2500' };
  const fallback = (() => {
    let saved = {};
    try {
      saved = (typeof GM_getValue === 'function' && GM_getValue('fallback', {})) || {};
    } catch {
      // Defaults below.
    }
    return {
      mode: MODES.some(([value]) => value === saved.mode) ? saved.mode : FALLBACK_DEFAULTS.mode,
      timeout: TIMEOUTS.some(([value]) => value === String(saved.timeout)) ? String(saved.timeout) : FALLBACK_DEFAULTS.timeout,
    };
  })();

  const save = (picked, options) => {
    const experimental = [];
    const off = [];
    for (const platform of PLATFORMS) {
      const group = picked.get(platform.id) ?? choices.get(platform.id);
      const viewer = platform.experimental.find(candidate => candidate.group === group);
      if (viewer) experimental.push(viewer.id);
      else if (platform.stable && group === '') off.push(platform.id);
    }
    GM_setValue(KEY, experimental);
    GM_setValue(OFF, off);
    GM_setValue('fallback', { mode: options.mode, timeout: Number(options.timeout) });
    location.reload();
  };

  const warning = (platform, viewer) => `Enable the experimental ${platform.title} to ${viewer.name} redirect?\n\n`
    + 'Experimental viewers may be closed-source, run on a single instance or fill in a search box '
    + 'for you. Their URL patterns are not all verified in a live browser, and they can break or '
    + 'disappear without notice.'
    + (platform.stable ? `\n\nIt replaces the stable ${platform.stable.name} redirect.` : '');

  const CSS = `
    :host { all: initial; }
    .backdrop { position: fixed; inset: 0; z-index: 2147483647; background: rgba(0, 0, 0, .35);
      display: flex; align-items: flex-start; justify-content: flex-end; padding: 16px; box-sizing: border-box;
      font: 13px/1.4 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; color-scheme: light dark; }
    .panel { --bg: #fff; --fg: #1f2328; --muted: #656d76; --line: #d0d7de; --accent: #0969da; --warn: #9a6700;
      background: var(--bg); color: var(--fg); border: 1px solid var(--line); border-radius: 10px;
      box-shadow: 0 8px 28px rgba(0, 0, 0, .3); width: 370px; max-width: 100%; max-height: calc(100vh - 32px);
      display: flex; flex-direction: column; overflow: hidden; }
    @media (prefers-color-scheme: dark) {
      .panel { --bg: #1c2128; --fg: #e6edf3; --muted: #9198a1; --line: #3d444d; --accent: #4493f8; --warn: #d29922; }
    }
    header, footer { display: flex; align-items: center; gap: 8px; padding: 10px 14px; }
    header { border-bottom: 1px solid var(--line); }
    header strong { flex: 1; font-size: 14px; }
    footer { border-top: 1px solid var(--line); justify-content: flex-end; }
    footer .reset { margin-right: auto; }
    .body { overflow-y: auto; padding: 6px 14px 10px; }
    h2 { font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: .04em; color: var(--muted);
      margin: 10px 0 4px; }
    label { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 4px 0; }
    select { font: inherit; color: inherit; background: var(--bg); border: 1px solid var(--line); border-radius: 6px;
      padding: 3px 6px; width: 200px; }
    select.experimental { border-color: var(--warn); }
    p { margin: 10px 0 0; color: var(--muted); font-size: 12px; }
    button { font: inherit; color: inherit; background: transparent; border: 1px solid var(--line); border-radius: 6px;
      padding: 4px 10px; cursor: pointer; }
    button.primary { background: var(--accent); border-color: var(--accent); color: #fff; }
    button.close, button.reset { border: 0; padding: 2px 6px; color: var(--muted); }
    button:focus-visible, select:focus-visible { outline: 2px solid var(--accent); outline-offset: 1px; }
  `;

  // Built with DOM calls only: pages such as X and YouTube enforce Trusted Types, which reject innerHTML.
  const h = (tag, props = {}, ...children) => {
    const element = document.createElement(tag);
    for (const [name, value] of Object.entries(props)) {
      if (name.startsWith('on')) element.addEventListener(name.slice(2), value);
      else if (name === 'role' || name.startsWith('aria-')) element.setAttribute(name, value);
      else element[name] = value;
    }
    element.append(...children);
    return element;
  };

  const style = root => {
    // A constructed stylesheet is not blocked by a page's style-src CSP; a <style> element is the fallback.
    try {
      const sheet = new CSSStyleSheet();
      sheet.replaceSync(CSS);
      root.adoptedStyleSheets = [sheet];
    } catch {
      root.append(h('style', { textContent: CSS }));
    }
  };

  let host = null;
  const close = () => {
    if (host) host.remove();
    host = null;
  };

  const open = () => {
    if (host) return;
    const picked = new Map(choices);
    const selects = [];
    const row = platform => {
      const select = h('select', { name: platform.id, title: `${platform.title} redirect` },
        h('option', { value: '', textContent: 'Off' }),
        ...(platform.stable ? [h('option', { value: platform.stable.group, textContent: platform.stable.name })] : []),
        ...platform.experimental.map(viewer => h('option', { value: viewer.group, textContent: `${viewer.name} \u26a0` })));
      const show = () => {
        select.value = picked.get(platform.id);
        select.className = viewers(platform).includes(select.value) ? 'experimental' : '';
      };
      select.addEventListener('change', () => {
        const viewer = platform.experimental.find(candidate => candidate.group === select.value);
        if (!viewer || select.value === picked.get(platform.id) || confirm(warning(platform, viewer))) {
          picked.set(platform.id, select.value);
        }
        show();
      });
      selects.push([platform, show, select]);
      show();
      return h('label', {}, h('span', { textContent: platform.title }), select);
    };
    const options = { ...fallback };
    const fallbackRows = [];
    const option = (name, title, values) => {
      const select = h('select', { name: `fallback-${name}`, title },
        ...values.map(([value, text]) => h('option', { value, textContent: text })));
      const show = () => {
        select.value = options[name];
      };
      select.addEventListener('change', () => {
        options[name] = select.value;
      });
      show();
      fallbackRows.push([name, show]);
      return h('label', {}, h('span', { textContent: title }), select);
    };
    const stable = PLATFORMS.filter(platform => platform.stable);
    const extra = PLATFORMS.filter(platform => !platform.stable);
    const panel = h('section', { className: 'panel', role: 'dialog', 'aria-label': 'Reroute Web settings' },
      h('header', {},
        h('strong', { textContent: 'Reroute Web' }),
        h('button', { className: 'close', title: 'Close', textContent: '\u2715', onclick: close })),
      h('div', { className: 'body' },
        h('h2', { textContent: 'Platforms' }),
        ...stable.map(row),
        ...(extra.length ? [h('h2', { textContent: 'More platforms (experimental)' }), ...extra.map(row)] : []),
        h('h2', { textContent: 'When an alternative is down' }),
        option('mode', 'Fallback', MODES),
        option('timeout', 'Wait for an answer', TIMEOUTS),
        h('p', { textContent: '\u26a0 Experimental viewers can break without notice and replace the stable '
          + 'provider of their platform. When a page fails, the next alternative is tried and, after the '
          + 'last one, the original page. Changes apply to every site after the page reloads.' })),
      h('footer', {},
        h('button', { className: 'reset', textContent: 'Defaults', onclick: () => {
          for (const [platform, show] of selects) {
            picked.set(platform.id, defaultOf(platform));
            show();
          }
          for (const [name, show] of fallbackRows) {
            options[name] = FALLBACK_DEFAULTS[name];
            show();
          }
        } }),
        h('button', { textContent: 'Cancel', onclick: close }),
        h('button', { className: 'primary', textContent: 'Save & reload', onclick: () => save(picked, options) })));
    const backdrop = h('div', { className: 'backdrop', onclick: event => {
      if (event.target === backdrop) close();
    } }, panel);
    backdrop.addEventListener('keydown', event => {
      if (event.key === 'Escape') close();
    });
    host = h('div', { id: 'reroute-web-settings' });
    const root = host.attachShadow({ mode: 'open' });
    style(root);
    root.append(backdrop);
    (document.body || document.documentElement).append(host);
    if (selects.length) selects[0][2].focus();
  };

  if (typeof GM_registerMenuCommand === 'function' && typeof GM_setValue === 'function') {
    GM_registerMenuCommand('\u2699 Reroute Web settings', open);
  }
  return RULES.filter(rule => groups.has(rule.group));
})().map(rule => ({
    select: new RegExp(rule.select, 'i'),
    except: rule.except.map(source => new RegExp(source, 'i')),
    pattern: new RegExp(rule.pattern),
    replace: rule.replace,
  }));
  const UP_TTL = 30 * 60 * 1000;
  const DOWN_TTL = 10 * 60 * 1000;
  const STORE = 'reroute-web:health';
  const CHAIN = 'reroute-web:chain';
  const KEEP = 'reroute-web:keep';
  const CHAIN_TTL = 60 * 1000;
  const originOf = url => {
    const match = /^https?:\/\/[^/?#]+/i.exec(String(url));
    return match ? match[0].toLowerCase() : '';
  };
  // ------------------------------------------------------------ rule engine
  // `isDown(origin)` picks the first replacement whose provider is not known to be down.
  const transformOnce = (url, isDown, state) => {
    const selected = RULES.filter(rule =>
      rule.select.test(url) && !rule.except.some(exception => exception.test(url)));
    return selected.reduce((current, rule) => {
      const replacement = rule.replace.find(candidate => !isDown(originOf(candidate)));
      if (replacement === undefined) {
        state.exhausted = true;
        return current;
      }
      if (rule.replace.length > 1) state.failover = true;
      return current.replace(rule.pattern, replacement);
    }, url);
  };
  // Returns { url, failover } for the final URL, or null when nothing applies, the rules loop,
  // or every provider of a matching rule is down.
  const transform = (url, isDown) => {
    const state = { failover: false, exhausted: false };
    const seen = [url];
    for (let i = 0; i < 4; i++) {
      const next = transformOnce(seen[seen.length - 1], isDown, state);
      if (next === seen[seen.length - 1]) {
        if (state.exhausted || next === url || !/^https?:\/\//.test(next)) return null;
        return { url: next, failover: state.failover };
      }
      if (seen.includes(next)) return null;
      seen.push(next);
    }
    return null;
  };
  // --------------------------------------------------------------- storage
  // The manager's storage is shared by every site the script runs on. Without it (uBlock Origin,
  // @grant none) the site's own localStorage is used, and pages are not checked after landing.
  const gmGet = typeof GM_getValue === 'function' ? GM_getValue : null;
  const gmSet = typeof GM_setValue === 'function' ? GM_setValue : null;
  const shared = Boolean(gmGet && gmSet);
  const load = key => {
    try {
      const value = shared ? gmGet(key, null) : JSON.parse(localStorage.getItem(key));
      return value && typeof value === 'object' ? value : null;
    } catch {
      return null;
    }
  };
  const save = (key, value) => {
    try {
      if (shared) gmSet(key, value);
      else localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage can be disabled; the state then lasts for this page only.
    }
  };
  // -------------------------------------------------------------- settings
  const settings = (() => {
    const saved = (gmGet && load('fallback')) || {};
    const timeout = Number(saved.timeout);
    return {
      mode: ['all', 'primary', 'direct'].includes(saved.mode) ? saved.mode : 'all',
      timeout: timeout >= 500 && timeout <= 15000 ? timeout : 2500,
    };
  })();
  // ---------------------------------------------------------- health cache
  const health = load(STORE) || {};
  const remember = (origin, up) => {
    health[origin] = { up, at: Date.now() };
    for (const [key, entry] of Object.entries(health)) {
      if (!entry || Date.now() - entry.at > UP_TTL) delete health[key];
    }
    save(STORE, health);
  };
  const known = (origin, up) => {
    const entry = health[origin];
    return Boolean(entry) && entry.up === up && Date.now() - entry.at < (up ? UP_TTL : DOWN_TTL);
  };
  const isDown = origin => known(origin, false);
  // ----------------------------------------------------------------- probe
  // A userscript manager's cross-origin request sees the status code. Elsewhere a no-cors fetch
  // only tells whether the server answered. A request blocked by the page's Content Security
  // Policy says nothing about the provider, so it counts as up.
  const gmRequest = (() => {
    if (typeof GM !== 'undefined' && GM && typeof GM.xmlHttpRequest === 'function') return GM.xmlHttpRequest;
    if (typeof GM_xmlhttpRequest === 'function') return GM_xmlhttpRequest;
    return null;
  })();
  const canFetch = typeof fetch === 'function' && typeof AbortController === 'function';
  const blockedByPolicy = new Set();
  if (!gmRequest && canFetch && typeof document !== 'undefined') {
    document.addEventListener('securitypolicyviolation', event => {
      blockedByPolicy.add(originOf(event.blockedURI));
    }, true);
  }
  const probe = url => new Promise(resolve => {
    let settled = false;
    const done = up => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve(up);
    };
    const timer = setTimeout(() => done(false), settings.timeout);
    if (gmRequest) {
      gmRequest({
        method: 'HEAD',
        url,
        anonymous: true,
        timeout: settings.timeout,
        onload: response => done(response.status > 0 && response.status < 500 && response.status !== 429),
        onerror: () => done(false),
        ontimeout: () => done(false),
      });
      return;
    }
    const controller = new AbortController();
    setTimeout(() => controller.abort(), settings.timeout);
    fetch(url, { method: 'HEAD', mode: 'no-cors', credentials: 'omit', cache: 'no-store', signal: controller.signal })
      .then(() => done(true), () => setTimeout(() => done(blockedByPolicy.has(originOf(url))), 50));
  });
  const canProbe = Boolean(gmRequest) || canFetch;
  // ---------------------------------------------------------- alternatives
  // The alternatives for a page, in order: the main provider's URL, then each fallback's. A rule
  // whose provider has no fallback for this route yields a single alternative.
  const alternativesOf = href => {
    const list = [];
    const skip = new Set();
    for (;;) {
      const result = transform(href, origin => skip.has(origin));
      if (!result || skip.has(originOf(result.url))) break;
      list.push(result.url);
      if (!result.failover || settings.mode !== 'all') break;
      skip.add(originOf(result.url));
    }
    return list;
  };
  // Resolves with the index of the first alternative whose provider answers, or -1. Every unknown
  // provider is checked at the same time, and the answer comes as soon as the ones before it failed.
  const firstUp = urls => new Promise(resolve => {
    const state = urls.map(url => {
      const origin = originOf(url);
      if (known(origin, true)) return true;
      return isDown(origin) ? false : null;
    });
    let finished = false;
    const decide = () => {
      if (finished) return;
      for (let i = 0; i < state.length; i++) {
        if (state[i] === null) return;
        if (state[i]) {
          finished = true;
          return resolve(i);
        }
      }
      finished = true;
      resolve(-1);
    };
    // Alternatives after the first one known to be up are never needed.
    const needed = state.indexOf(true) < 0 ? state.length : state.indexOf(true);
    const pending = new Map();
    state.forEach((value, i) => {
      if (value !== null || i >= needed) return;
      const origin = originOf(urls[i]);
      if (!pending.has(origin)) {
        pending.set(origin, probe(`${origin}/`).then(up => {
          remember(origin, up);
          return up;
        }));
      }
      pending.get(origin).then(up => {
        state[i] = up;
        decide();
      });
    });
    decide();
  });
  // Calls `navigate(target, rest)` with the first alternative that answers and the ones after it,
  // or `stay()` when none does.
  const resolveTarget = (href, navigate, stay) => {
    const urls = alternativesOf(href);
    if (!urls.length) return stay();
    if (urls.length === 1 || settings.mode === 'direct' || !canProbe) {
      return isDown(originOf(urls[0])) && settings.mode !== 'direct' ? stay() : navigate(urls[0], urls.slice(1));
    }
    firstUp(urls).then(index => (index < 0 ? stay() : navigate(urls[index], urls.slice(index + 1))));
  };
  // ------------------------------------------------------- landing checks
  // Before leaving, the original page and the alternatives still to try are stored under the target
  // URL. The page that loads there looks itself up: by URL, else by origin, else (after a provider
  // such as Fastside forwarded to an instance) by the referrer, which is still the page that left.
  const follow = shared && settings.mode !== 'direct';
  const chains = () => {
    const all = load(CHAIN) || {};
    for (const [key, entry] of Object.entries(all)) {
      if (!entry || Date.now() - entry.at > CHAIN_TTL) delete all[key];
    }
    return all;
  };
  const startChain = (original, target, rest, from = original) => {
    if (!follow) return;
    const all = chains();
    all[target] = { original, from, rest, at: Date.now() };
    save(CHAIN, all);
  };
  const findChain = href => {
    const all = chains();
    if (all[href]) return [href, all[href]];
    const newest = test => Object.entries(all).filter(test).sort((a, b) => b[1].at - a[1].at)[0] || null;
    const referrer = originOf(typeof document !== 'undefined' ? document.referrer : '');
    return newest(([target]) => originOf(target) === originOf(href))
      || (referrer ? newest(([, entry]) => originOf(entry.from) === referrer) : null);
  };
  const endChain = key => {
    const all = chains();
    delete all[key];
    save(CHAIN, all);
  };
  // An error page is short and says so in its text or title. Longer pages are content, which may
  // well mention "server error" without being one.
  const ERROR_TEXT = new RegExp([
    'server error', 'internal error', 'try again later', 'too many requests', 'rate.?limit', 'bad gateway',
    'service unavailable', 'gateway time.?out', 'temporarily unavailable', 'something went wrong',
    'page not found', 'not found', 'instance (?:is )?(?:down|unavailable)', 'error 5\\d\\d',
  ].join('|'), 'i');
  const statusOf = () => {
    try {
      const entry = performance.getEntriesByType('navigation')[0];
      return (entry && entry.responseStatus) || 0;
    } catch {
      return 0;
    }
  };
  const failedStatus = status => status >= 500 || status === 429 || status === 404 || status === 410;
  const looksBroken = () => {
    if (failedStatus(statusOf())) return true;
    const body = (document.body ? document.body.innerText || document.body.textContent || '' : '').trim();
    if (body.length < 3000 && ERROR_TEXT.test(document.title || '')) return true;
    return body.length < 600 && ERROR_TEXT.test(body);
  };
  const markKeep = url => save(KEEP, { url, at: Date.now() });
  const kept = url => {
    const keep = load(KEEP);
    if (!keep || keep.url !== url || Date.now() - keep.at > CHAIN_TTL) return false;
    save(KEEP, {});
    return true;
  };
  // Moves on from a broken alternative: to the next one whose provider is not known to be down,
  // else back to the original page.
  const moveOn = (key, entry) => {
    const status = statusOf();
    if (status >= 500 || status === 429) remember(originOf(location.href), false);
    const rest = entry.rest.filter(url => !isDown(originOf(url)));
    endChain(key);
    if (rest.length) {
      startChain(entry.original, rest[0], rest.slice(1), location.href);
      location.replace(rest[0]);
    } else {
      markKeep(entry.original);
      location.replace(entry.original);
    }
  };
  const checkLanding = () => {
    if (!follow || typeof document === 'undefined') return;
    const found = findChain(location.href);
    if (!found) return;
    const [key, entry] = found;
    // The status code is known before the page renders; the page text once it has.
    if (failedStatus(statusOf())) return moveOn(key, entry);
    let done = false;
    const inspect = final => {
      if (done) return;
      if (looksBroken()) {
        done = true;
        moveOn(key, entry);
      } else if (final) {
        done = true;
        remember(originOf(location.href), true);
        endChain(key);
      }
    };
    if (document.readyState === 'complete') return inspect(true);
    document.addEventListener('DOMContentLoaded', () => inspect(false), { once: true });
    window.addEventListener('load', () => setTimeout(() => inspect(true), 500), { once: true });
  };
  // ------------------------------------------------------------ loop guard
  // The last redirect is kept per tab and site in sessionStorage.
  const LAST = 'reroute-web:last';
  const LOOP_WINDOW = 15 * 1000;
  const markLeaving = from => {
    try {
      sessionStorage.setItem(LAST, JSON.stringify({ from, at: Date.now() }));
    } catch {
      // No sessionStorage: no loop guard, as before.
    }
  };
  const cameBack = url => {
    try {
      const last = JSON.parse(sessionStorage.getItem(LAST));
      return Boolean(last) && last.from === url && Date.now() - last.at < LOOP_WINDOW;
    } catch {
      return false;
    }
  };
  // A page opened from one of its own providers is kept: a "view original" link on the provider,
  // or a provider or another extension sending the user back, would otherwise loop. The loop guard
  // above cannot see this when the way back lands on another host or comes after its time window.
  const fromProvider = url => {
    const referrer = originOf(typeof document !== 'undefined' ? document.referrer : '');
    return Boolean(referrer) && RULES.some(rule => rule.select.test(url)
      && !rule.except.some(exception => exception.test(url))
      && rule.replace.some(candidate => originOf(candidate) === referrer));
  };
  // ------------------------------------------------------------ navigation
  // Page load: leave before the page renders.
  const leave = (target, rest) => {
    markLeaving(location.href);
    startChain(location.href, target, rest);
    location.replace(target);
  };
  if (transform(location.href, () => false)) {
    if (!kept(location.href) && !cameBack(location.href) && !fromProvider(location.href)) {
      resolveTarget(location.href, leave, () => {});
      return;
    }
  } else {
    checkLanding();
  }
  // In-app navigation (X, Instagram, TikTok and Reddit are single-page apps). AdGuard
  // only sees page loads, so this goes further than the filter lists on purpose.
  const check = () => resolveTarget(location.href, leave, () => {});
  const page = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
  const navigation = window.navigation || page.navigation;
  const pageHistory = page.history || history;
  if (navigation && typeof navigation.addEventListener === 'function') {
    // Navigation API: works from an isolated content-script world too.
    let keep = null; // a destination whose providers are all down, let through once
    navigation.addEventListener('navigate', event => {
      if (!event.cancelable || event.hashChange || event.downloadRequest !== null) return;
      const destination = event.destination.url;
      if (destination === keep) {
        keep = null;
        return;
      }
      if (!transform(destination, () => false)) return;
      event.preventDefault();
      resolveTarget(destination, (target, rest) => {
        markLeaving(destination);
        startChain(destination, target, rest);
        location.assign(target);
      }, () => {
        keep = destination;
        location.assign(destination);
      });
    });
    navigation.addEventListener('navigatesuccess', check);
  } else {
    // Older browsers: patch the page's history, reachable with @grant none or through unsafeWindow.
    for (const method of ['pushState', 'replaceState']) {
      const native = pageHistory[method];
      if (typeof native !== 'function') continue;
      pageHistory[method] = function (...args) {
        const result = native.apply(this, args);
        check();
        return result;
      };
    }
    page.addEventListener('popstate', check);
  }
})();
// Search box handoff for viewers that have no deep links, only a search box (EinzzTools, PeekVoya,
// AnonyIG and others in config/experimental.toml). A redirect rule sends the browser to
// https://<viewer>/#reroute=<value>; on that page this script removes the fragment, types <value>
// into the viewer's search box and submits it. It reads nothing else from the page and sends
// nothing anywhere: the viewer receives <value> only through its own form.
//
// The same code ships in the userscripts, the uBO scriptlet and, joined into one line, AdGuard
// `#%#` rules. Every statement therefore ends with a semicolon and comments are whole lines.
(() => {
  'use strict';
  const PROVIDERS = {"anonyig.com": {"input": "input[type=\"text\"], input[type=\"search\"], input:not([type])"}, "einzzcookie.org": {"input": "input[type=\"text\"], input[type=\"search\"], input[type=\"url\"], input:not([type])"}, "peekprofile.com": {"input": "input[type=\"text\"], input[type=\"search\"], input:not([type])"}, "peekvoya.com": {"input": "input[type=\"text\"], input[type=\"search\"], input[type=\"url\"], input:not([type])"}, "tikvib.com": {"input": "input[type=\"text\"], input[type=\"search\"], input[type=\"url\"], input:not([type])"}};
  const MARK = '#reroute=';
  const TIMEOUT = 15000;
  const host = String(location.hostname || '').replace(/^www\./, '');
  const hash = String(location.hash || '');
  const config = Object.prototype.hasOwnProperty.call(PROVIDERS, host) ? PROVIDERS[host] : null;
  if (!config || !hash.startsWith(MARK)) return;
  let value = '';
  try {
    value = decodeURIComponent(hash.slice(MARK.length)).trim();
  } catch (error) {
    return;
  }
  if (!value || value.length > 512 || /[\u0000-\u001f]/.test(value)) return;
  history.replaceState(history.state, '', location.pathname + location.search);
  const visible = element => element.getClientRects().length > 0 && !element.disabled && !element.readOnly;
  const first = selector => Array.from(document.querySelectorAll(selector)).find(visible);
  const fill = input => {
    const prototype = Object.getPrototypeOf(input);
    const descriptor = Object.getOwnPropertyDescriptor(prototype, 'value');
    if (descriptor && descriptor.set) descriptor.set.call(input, value);
    else input.value = value;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  };
  const submit = input => {
    const scope = input.form || input.parentElement;
    const button = (config.submit && first(config.submit))
      || (scope && Array.from(scope.querySelectorAll('button, input[type="submit"]')).find(visible));
    if (button) {
      button.click();
    } else if (input.form && typeof input.form.requestSubmit === 'function') {
      input.form.requestSubmit();
    } else {
      const init = { key: 'Enter', code: 'Enter', keyCode: 13, which: 13, bubbles: true, cancelable: true };
      input.dispatchEvent(new KeyboardEvent('keydown', init));
      input.dispatchEvent(new KeyboardEvent('keyup', init));
    }
  };
  let done = false;
  const attempt = () => {
    if (done) return true;
    const input = first(config.input);
    if (!input) return false;
    done = true;
    input.focus();
    fill(input);
    setTimeout(() => submit(input), 250);
    return true;
  };
  const start = () => {
    if (attempt()) return;
    const observer = new MutationObserver(() => {
      if (attempt()) observer.disconnect();
    });
    observer.observe(document.documentElement, { childList: true, subtree: true, attributes: true });
    setTimeout(() => observer.disconnect(), TIMEOUT);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
