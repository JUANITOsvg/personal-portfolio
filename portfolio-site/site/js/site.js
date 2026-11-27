/* Shared page behaviour: smooth scroll, nav state, mobile menu, year. */
(() => {
  const root = document.documentElement;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Year
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Smooth scroll — Lenis drives native scroll, so sticky and anchors keep working.
  // Touch screens scroll natively: Lenis never smooths touch, and on phones the
  // home page uses native scroll-snap (home.js), which Lenis would fight.
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  let lenis = null;
  if (!reduced && finePointer && typeof window.Lenis === 'function') {
    lenis = new window.Lenis({
      lerp: 0.085,
      wheelMultiplier: 0.9,
      smoothWheel: true,
      autoRaf: true,
      anchors: !document.querySelector('.panels'), // home.js handles anchors on panel pages
    });
  }
  window.siteLenis = lenis;

  // Nav glass: shadow once scrolled, smoked over graphite sections, and a glare
  // streak that crosses the bar once over the length of the page.
  const nav = document.getElementById('site-nav');
  const glare = nav && nav.querySelector('.nav__glare');
  // Dark is read from whatever actually sits under the bar, so every graphite
  // surface on every page counts (bands, deck slides, the open menu is light).
  const lum = (c) => {
    const m = c.match(/[\d.]+/g);
    if (!m || (m[3] !== undefined && +m[3] < 0.5)) return null; // see-through: keep looking
    return (0.2126 * m[0] + 0.7152 * m[1] + 0.0722 * m[2]) / 255;
  };
  const groundIsDark = (x, y) => {
    const hit = document.elementsFromPoint(x, y).find((el) => !nav.contains(el));
    for (let el = hit; el && el !== document.documentElement; el = el.parentElement) {
      const l = lum(getComputedStyle(el).backgroundColor);
      if (l !== null) return l < 0.35;
    }
    return false;
  };
  const onScroll = () => {
    if (!nav) return;
    // Read everything first, then write, so a scroll frame never forces layout twice.
    const y = window.scrollY;
    const mid = nav.offsetHeight / 2;
    const dark = groundIsDark(window.innerWidth / 2, mid);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const w = window.innerWidth;

    nav.classList.toggle('scrolled', y > 20);
    nav.classList.toggle('nav--dark', dark);
    if (glare && !reduced) {
      const k = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      glare.style.transform = `translateX(${(-0.4 * w + k * 1.4 * w).toFixed(1)}px) skewX(-24deg)`;
    }
  };
  if (lenis) lenis.on('scroll', onScroll); else window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  window.addEventListener('resize', onScroll);

  // Buenos Aires clock in the nav and footer readouts (minute precision)
  const clocks = document.querySelectorAll('[data-clock]');
  if (clocks.length && window.Intl) {
    const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'America/Argentina/Buenos_Aires' });
    const tick = () => {
      const now = new Date();
      const t = fmt.format(now);
      clocks.forEach((c) => { c.textContent = t; c.dateTime = now.toISOString(); });
    };
    tick();
    setTimeout(() => { tick(); setInterval(tick, 60000); }, (60 - new Date().getSeconds()) * 1000);
  }

  // Back to top
  document.querySelectorAll('[data-to-top]').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    if (lenis) lenis.scrollTo(0, { duration: 1.2, easing: (t) => 1 - Math.pow(1 - t, 3) });
    else window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    document.getElementById('main')?.focus({ preventScroll: true });
  }));

  // Mobile menu — a modal: focus moves in, Tab stays between the panel and its
  // close toggle, everything behind is inert, Esc closes and returns focus.
  const toggle = document.querySelector('.nav__toggle');
  const panel = document.getElementById('nav-panel');
  const behind = [...document.querySelectorAll('body > main, body > footer, body > .rail, .nav__brand, .skip-link')];
  const trapItems = () => [toggle, ...panel.querySelectorAll('a[href], button:not([disabled])')];
  function openNav() {
    panel.classList.add('open');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', window.t ? window.t('Close navigation') : 'Close navigation');
    document.body.style.overflow = 'hidden';
    behind.forEach((el) => { el.inert = true; });
    lenis && lenis.stop();
    onScroll();
    const first = panel.querySelector('a[href]');
    if (first) first.focus();
  }
  function closeNav() {
    if (!panel || !panel.classList.contains('open')) return;
    panel.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', window.t ? window.t('Open navigation') : 'Open navigation');
    document.body.style.overflow = '';
    behind.forEach((el) => { el.inert = false; });
    lenis && lenis.start();
    onScroll();
  }
  window.closeNav = closeNav;
  if (toggle && panel) {
    toggle.addEventListener('click', () => (panel.classList.contains('open') ? closeNav() : openNav()));
    panel.addEventListener('click', (e) => { if (e.target.closest('a')) closeNav(); });
    document.addEventListener('keydown', (e) => {
      if (!panel.classList.contains('open')) return;
      if (e.key === 'Escape') { closeNav(); toggle.focus(); return; }
      if (e.key !== 'Tab') return;
      const items = trapItems();
      const i = items.indexOf(document.activeElement);
      const next = e.shiftKey ? (i <= 0 ? items.length - 1 : i - 1) : (i === items.length - 1 ? 0 : i + 1);
      e.preventDefault();
      items[next].focus();
    });
    // Widening past the breakpoint hides the toggle; release the modal with it.
    window.matchMedia('(min-width: 901px)').addEventListener('change', (m) => { if (m.matches) closeNav(); });
  }

  root.classList.toggle('has-lenis', !!lenis);
})();
