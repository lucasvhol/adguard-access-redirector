// Userscript port of the AdGuard $urltransform rules generated from config/redirector.toml. It mirrors
// AdGuard's documented behaviour, which tests/test_rules.py also simulates: a rule is skipped when one of
// its value-specific exceptions matches the original URL, selected rules are chained
// in lexicographic order, and the result is re-matched until it stops changing.
(() => {
  'use strict';
  const RULES = /*RULES*/[].map(rule => ({
    select: new RegExp(rule.select, 'i'),
    except: rule.except.map(source => new RegExp(source, 'i')),
    pattern: new RegExp(rule.pattern),
    replace: rule.replace,
  }));

  const transformOnce = url => {
    const selected = RULES.filter(rule =>
      rule.select.test(url) && !rule.except.some(exception => exception.test(url)));
    return selected.reduce((current, rule) => current.replace(rule.pattern, rule.replace), url);
  };

  // Returns the final URL, or the input when the rules loop or never settle.
  const transform = url => {
    const seen = [url];
    for (let i = 0; i < 4; i++) {
      const next = transformOnce(seen[seen.length - 1]);
      if (next === seen[seen.length - 1]) return next;
      if (seen.includes(next)) return url;
      seen.push(next);
    }
    return url;
  };

  const targetFor = href => {
    const target = transform(href);
    return target !== href && /^https?:\/\//.test(target) ? target : null;
  };

  // Page load: leave before the page renders.
  const initial = targetFor(location.href);
  if (initial) {
    location.replace(initial);
    return;
  }

  // In-app navigation (X, Instagram, TikTok and Reddit are single-page apps). AdGuard
  // only sees page loads, so this goes further than the filter lists on purpose.
  const check = () => {
    const target = targetFor(location.href);
    if (target) location.replace(target);
  };
  const navigation = window.navigation;
  if (navigation && typeof navigation.addEventListener === 'function') {
    // Navigation API: works from an isolated content-script world too.
    navigation.addEventListener('navigate', event => {
      if (!event.cancelable || event.hashChange || event.downloadRequest !== null) return;
      const target = targetFor(event.destination.url);
      if (!target) return;
      event.preventDefault();
      location.assign(target);
    });
    navigation.addEventListener('navigatesuccess', check);
  } else {
    // Older browsers: needs the page world, which @grant none provides.
    for (const method of ['pushState', 'replaceState']) {
      const native = history[method];
      if (typeof native !== 'function') continue;
      history[method] = function (...args) {
        const result = native.apply(this, args);
        check();
        return result;
      };
    }
    window.addEventListener('popstate', check);
  }
})();
