// Script port of the AdGuard $urltransform rules generated from config/redirector.toml, shared by the
// userscripts and the uBlock Origin scriptlet. It mirrors AdGuard's documented behaviour, which
// tests/test_rules.py also simulates: a rule is skipped when one of its value-specific exceptions
// matches the original URL, selected rules are chained in lexicographic order, and the result is
// re-matched until it stops changing.
//
// Each rule carries its provider's replacement followed by the provider's fallbacks. Before leaving,
// the script checks that the provider's home page answers (the visited URL is not sent). An
// unreachable provider is skipped for a while and the next one is used. When every provider is
// down, the original page is kept. Results are cached per site in localStorage. A page that the
// browser comes back to within a few seconds of being redirected away is kept, so a provider that
// sends the user straight back (as Telegram does for non-channel previews) cannot cause a loop.
// A page opened from one of its own providers (its referrer) is kept for the same reason.
(() => {
  'use strict';
  const RULES = /*RULES*/[].map(rule => ({
    select: new RegExp(rule.select, 'i'),
    except: rule.except.map(source => new RegExp(source, 'i')),
    pattern: new RegExp(rule.pattern),
    replace: rule.replace,
  }));
  const PROBE_TIMEOUT = 4000;
  const UP_TTL = 30 * 60 * 1000;
  const DOWN_TTL = 10 * 60 * 1000;
  const STORE = 'reroute-web:health';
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
  // ---------------------------------------------------------- health cache
  const health = (() => {
    try {
      return JSON.parse(localStorage.getItem(STORE)) || {};
    } catch {
      return {};
    }
  })();
  const remember = (origin, up) => {
    health[origin] = { up, at: Date.now() };
    try {
      localStorage.setItem(STORE, JSON.stringify(health));
    } catch {
      // Storage can be disabled; the cache then lasts for this page only.
    }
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
    const timer = setTimeout(() => done(false), PROBE_TIMEOUT);
    if (gmRequest) {
      gmRequest({
        method: 'HEAD',
        url,
        anonymous: true,
        timeout: PROBE_TIMEOUT,
        onload: response => done(response.status > 0 && response.status < 500 && response.status !== 429),
        onerror: () => done(false),
        ontimeout: () => done(false),
      });
      return;
    }
    const controller = new AbortController();
    setTimeout(() => controller.abort(), PROBE_TIMEOUT);
    fetch(url, { method: 'HEAD', mode: 'no-cors', credentials: 'omit', cache: 'no-store', signal: controller.signal })
      .then(() => done(true), () => setTimeout(() => done(blockedByPolicy.has(originOf(url))), 50));
  });
  const canProbe = Boolean(gmRequest) || canFetch;
  // Calls `navigate(target)` with the first target that answers, or `stay()` when none does.
  const resolveTarget = (href, navigate, stay) => {
    const step = () => {
      const result = transform(href, isDown);
      if (!result) return stay();
      const origin = originOf(result.url);
      if (!result.failover || !canProbe || known(origin, true)) return navigate(result.url);
      probe(`${origin}/`).then(up => {
        remember(origin, up);
        if (up) navigate(result.url);
        else step();
      });
    };
    step();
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
  const leave = target => {
    markLeaving(location.href);
    location.replace(target);
  };
  if (transform(location.href, () => false) && !cameBack(location.href) && !fromProvider(location.href)) {
    resolveTarget(location.href, leave, () => {});
    return;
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
      resolveTarget(destination, target => {
        markLeaving(destination);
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
