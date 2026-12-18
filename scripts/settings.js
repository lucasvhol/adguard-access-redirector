(() => {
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
  const RULES = /*RULES*/[];
  const PLATFORMS = /*PLATFORMS*/[];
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
})()
