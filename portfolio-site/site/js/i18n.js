/* Language toggle (EN / ES).
   English lives in the HTML: it is the source text, what crawlers and
   no-JS readers get. Every translation lives in one catalog per language
   (js/i18n/es.js), keyed by the English string itself, gettext-style, so
   the markup needs no keys. This file swaps text nodes and a few
   attributes in place, remembers the reader's choice, and restores the
   English originals when switching back.
   Keep the catalog complete with: node tools/i18n-check.mjs */
(() => {
  const root = document.documentElement;
  const catalogs = window.I18N || {};
  const ATTRS = ['aria-label', 'aria-roledescription', 'placeholder', 'title', 'alt'];
  const SKIP = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'CODE', 'PRE', 'TEMPLATE']);
  // Patterns for strings built from numbers ("2 of 5")
  const RULES = {
    es: [
      [/^(\d+) of (\d+)$/, '$1 de $2'],
      [/^(\d+) fields need a fix before this can send\.$/, 'Hay $1 campos para corregir antes de enviar.'],
    ],
  };

  const norm = (s) => s.replace(/\s+/g, ' ').trim();
  const originals = new Map(); // node -> English text, attr nodes keyed "attr"
  let lang = 'en';

  function lookup(text, to) {
    const key = norm(text);
    if (!key || to === 'en') return null;
    const cat = catalogs[to] || {};
    if (Object.prototype.hasOwnProperty.call(cat, key)) return cat[key];
    for (const [re, out] of RULES[to] || []) if (re.test(key)) return key.replace(re, out);
    return null;
  }

  // Swap one string, keeping the whitespace around it
  function swap(original, to) {
    const hit = lookup(original, to);
    if (hit === null) return original;
    const lead = original.match(/^\s*/)[0];
    const trail = original.match(/\s*$/)[0];
    return lead + hit + trail;
  }

  function skipped(el) {
    return !el || SKIP.has(el.tagName) || el.closest('[translate="no"]');
  }

  function apply(to, scope) {
    const base = scope || document.body;
    // Text nodes
    const walker = document.createTreeWalker(base, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => (skipped(n.parentElement) || !n.nodeValue.trim() ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
    });
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      if (!originals.has(n)) originals.set(n, n.nodeValue);
      const next = swap(originals.get(n), to);
      if (n.nodeValue !== next) n.nodeValue = next;
    }
    // Attributes
    base.querySelectorAll(ATTRS.map((a) => `[${a}]`).join(',')).forEach((el) => {
      if (skipped(el)) return;
      ATTRS.forEach((a) => {
        if (!el.hasAttribute(a)) return;
        const node = el.getAttributeNode(a);
        if (!originals.has(node)) originals.set(node, node.value);
        const next = swap(originals.get(node), to);
        if (node.value !== next) node.value = next;
      });
    });
    if (scope) return;
    // Head: title and description
    if (!originals.has('title')) originals.set('title', document.title);
    document.title = swap(originals.get('title'), to);
    const desc = document.querySelector('meta[name="description"]');
    if (desc) {
      if (!originals.has('desc')) originals.set('desc', desc.content);
      desc.content = swap(originals.get('desc'), to);
    }
  }

  function setLang(to, save) {
    if (to !== 'en' && !catalogs[to]) to = 'en';
    lang = to;
    apply(to);
    root.lang = to;
    document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === to)));
    if (save) { try { localStorage.setItem('lang', to); } catch (e) { /* private mode */ } }
    root.classList.remove('lang-pending');
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang: to } }));
  }

  // For strings scripts set at runtime: t('Sending…')
  window.t = (s) => (lang === 'en' ? s : lookup(s, lang) ?? s);
  // Content scripts add later (deck ticks, counters) can be translated in place
  window.i18nApply = (el) => { if (lang !== 'en') apply(lang, el); };
  // Dev helper: strings on this page with no translation yet
  window.i18nMissing = (to = 'es') => {
    const seen = new Set();
    originals.forEach((v) => { const k = norm(v); if (k && /[A-Za-z]{2}/.test(k) && lookup(k, to) === null) seen.add(k); });
    return [...seen];
  };

  function init() {
    document.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang, true)));
    setLang(window.__lang || 'en', false);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
