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
  const PROVIDERS = /*HANDOFF*/{};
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
