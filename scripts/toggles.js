(() => {
  // Experimental toggles of the all-in-one userscript. Every rule carries its "platform:provider"
  // group. Stable groups are on; an experimental provider, once enabled from the userscript
  // manager's menu, replaces the stable provider of its platform or adds a new platform.
  // Each stable platform can also be switched off, for example when another extension or script
  // prefers the original site. Choices are kept in the manager's storage, so they apply on every site.
  const RULES = /*RULES*/[];
  const STABLE = /*STABLE*/[];
  const TOGGLES = /*TOGGLES*/[];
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
  const stored = read(KEY);
  const disabled = new Set(read(OFF));
  // One experimental provider per platform: the first enabled one in menu order wins.
  const active = TOGGLES.filter((toggle, index) => stored.includes(toggle.id)
    && !TOGGLES.slice(0, index).some(other => other.platform === toggle.platform && stored.includes(other.id)));
  const platformOf = group => group.split(':')[0];
  const groups = new Set([
    ...STABLE.map(stable => stable.group).filter(group => !disabled.has(platformOf(group))
      && !active.some(toggle => toggle.platform === platformOf(group))),
    ...active.map(toggle => toggle.group),
  ]);
  const register = typeof GM_registerMenuCommand === 'function' ? GM_registerMenuCommand : null;
  if (register && typeof GM_setValue === 'function') {
    for (const stable of STABLE) {
      const platform = platformOf(stable.group);
      const on = !disabled.has(platform);
      register(`${on ? '\u2611' : '\u2610'} ${stable.label}`, () => {
        const next = new Set(disabled);
        if (on) next.add(platform);
        else next.delete(platform);
        GM_setValue(OFF, [...next]);
        location.reload();
      });
    }
    const enabled = new Set(active.map(toggle => toggle.id));
    for (const toggle of TOGGLES) {
      const on = enabled.has(toggle.id);
      register(`${on ? '\u2611' : '\u2610'} Experimental: ${toggle.label}`, () => {
        const next = new Set(enabled);
        if (on) {
          next.delete(toggle.id);
        } else {
          const warning = `Enable the experimental ${toggle.label} redirect?\n\n`
            + 'Experimental viewers may be closed-source, run on a single instance or fill in a search box '
            + 'for you. Their URL patterns are not all verified in a live browser, and they can break or '
            + 'disappear without notice.'
            + (toggle.replaces ? `\n\nIt replaces the stable ${toggle.replaces} redirect.` : '');
          if (!confirm(warning)) return;
          for (const other of TOGGLES) if (other.platform === toggle.platform) next.delete(other.id);
          next.add(toggle.id);
        }
        GM_setValue(KEY, [...next]);
        location.reload();
      });
    }
  }
  return RULES.filter(rule => groups.has(rule.group));
})()
