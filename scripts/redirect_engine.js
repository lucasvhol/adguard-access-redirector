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
  const RULES = /*RULES*/[].map(rule => ({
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
