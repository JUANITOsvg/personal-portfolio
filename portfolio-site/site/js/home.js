/* Home: stacked panels that recede as the next one arrives, a light proximity
   snap, and the section rail. The deck stage lives in deck.js. */
(() => {
  const lenis = window.siteLenis;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const panels = [...document.querySelectorAll('.panel')];
  const footer = document.querySelector('.footer');
  const main = document.querySelector('.panels');
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const stacked = !reduced; // under reduced motion, panels simply flow

  document.documentElement.classList.toggle('is-stacked', stacked);

  /* ---------- Phones: one section per screen ----------
     Native mandatory scroll-snap, one swipe moves one section. The panels are
     sticky, so they cannot be snap targets themselves (their box moves while
     stuck); invisible marks sit at each panel's flow position instead, each as
     tall as its panel, so a panel that runs past the screen still scrolls freely. */
  const phone = window.matchMedia('(max-width: 768px)');
  // Only pages whose panels each fit one screen opt in (body[data-snap]).
  // Text-heavy pages use data-snap="footer": free scrolling, and only the
  // footer docks (proximity) once the reader gets near the end.
  const snapMode = document.body.getAttribute('data-snap');
  const snapOn = () => phone.matches && !lenis && snapMode !== null && snapMode !== 'footer';
  const footerSnapOn = () => phone.matches && !lenis && snapMode === 'footer';
  const marks = document.createElement('div');
  marks.className = 'snap-marks';
  marks.setAttribute('aria-hidden', 'true');
  const markEls = panels.map(() => marks.appendChild(document.createElement('span')));
  main.appendChild(marks);
  function setSnap() {
    document.documentElement.classList.toggle('is-snap', snapOn());
    document.documentElement.classList.toggle('is-snap-footer', footerSnapOn());
  }
  setSnap();
  phone.addEventListener('change', () => { setSnap(); requestAnimationFrame(layout); });

  /* ---------- Phones: side-by-side rows become swipe tracks ----------
     The value pillars, video slots and journey cards keep their desktop row,
     one card per screen width with the next peeking in; ticks follow the swipe. */
  const tracks = [...document.querySelectorAll('.value-grid, .video-slots, .journey-layout')].map((el) => {
    const items = el.classList.contains('journey-layout')
      ? [...el.querySelectorAll('.timeline-item'), el.querySelector('aside')].filter(Boolean)
      : [...el.children];
    el.classList.add('m-track');
    const ticks = document.createElement('div');
    ticks.className = 'm-ticks';
    ticks.setAttribute('aria-hidden', 'true');
    ticks.innerHTML = items.map(() => '<span></span>').join('');
    el.after(ticks);
    const dots = [...ticks.children];
    let frame = 0;
    const sync = () => {
      const max = el.scrollWidth - el.clientWidth;
      let at = 0;
      if (max > 0 && el.scrollLeft >= max - 2) at = items.length - 1;
      else {
        const line = el.getBoundingClientRect().left + (parseFloat(getComputedStyle(el).scrollPaddingLeft) || 0);
        let best = Infinity;
        items.forEach((it, i) => {
          const d = Math.abs(it.getBoundingClientRect().left - line);
          if (d < best) { best = d; at = i; }
        });
      }
      dots.forEach((d, i) => d.classList.toggle('is-on', i <= at));
      items.forEach((it, i) => it.classList.toggle('is-active', i === at));
    };
    el.addEventListener('scroll', () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(sync); }, { passive: true });
    sync();
    return sync;
  });

  /* ---------- Layout: flow positions + sticky tops ---------- */
  let vh = window.innerHeight;
  let flowTops = []; // where each panel starts in normal flow
  let heights = [];

  function layout() {
    vh = window.innerHeight;
    heights = panels.map((p) => p.offsetHeight);
    let y = main.offsetTop;
    flowTops = heights.map((h) => { const t = y; y += h; return t; });
    panels.forEach((p, i) => {
      // A panel taller than the screen sticks once its bottom reaches the screen's bottom.
      p.style.top = stacked ? Math.min(0, vh - heights[i]) + 'px' : '';
      markEls[i].style.top = flowTops[i] - main.offsetTop + 'px';
      markEls[i].style.height = heights[i] + 'px';
    });
    tracks.forEach((sync) => sync());
    buildSnaps();
    update();
  }

  /* ---------- Light snap ----------
     Only settles when the reader stops close to a panel edge (15% of the screen),
     waits for the wheel to go quiet, and glides in with an ease-out that has no
     hard pull at the start. Tall panels scroll freely; only their top docks. */
  let snap = null;
  let snapOff = [];
  if (lenis && finePointer && typeof window.Snap === 'function') {
    snap = new window.Snap(lenis, {
      type: 'proximity',
      distanceThreshold: '15%',
      debounce: 550,
      duration: 1.1,
      easing: (t) => 1 - Math.pow(1 - t, 3),
    });
  }
  function buildSnaps() {
    if (!snap) return;
    snapOff.forEach((off) => off());
    snapOff = flowTops.map((t) => snap.add(t));
  }

  /* ---------- Recede: the panel being covered scales back and dims ----------
     No blur: a filter on a full-screen layer repaints every frame and was the
     main source of dropped frames while scrolling. */
  const inners = panels.map((p) => p.querySelector('.panel__inner'));
  const veils = panels.map((p) => {
    const v = document.createElement('span');
    v.className = 'panel__veil';
    v.setAttribute('aria-hidden', 'true');
    p.appendChild(v);
    return v;
  });

  /* ---------- Rail + nav state ---------- */
  const rail = document.querySelector('.rail');
  const railFill = rail && rail.querySelector('.rail__fill');
  const railLinks = rail ? [...rail.querySelectorAll('a[data-rail]')] : [];
  const navLinks = [...document.querySelectorAll('.nav__links a[href^="#"]')];
  let active = -1;

  function setActive(i) {
    if (i === active) return;
    active = i;
    const id = panels[i] && panels[i].id;
    railLinks.forEach((a) => (a.dataset.rail === id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
    navLinks.forEach((a) => (a.getAttribute('href') === '#' + id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
  }

  function update() {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - vh;

    let current = 0;
    flowTops.forEach((t, i) => { if (y + vh * 0.45 >= t) current = i; });
    setActive(current);

    // Rail colour follows whatever sits under it (dark band vs light page/footer)
    if (rail) {
      const mid = vh / 2;
      const dark = panels.some((p, i) => {
        if (!p.classList.contains('panel--dark')) return false;
        const r = p.getBoundingClientRect();
        const n = panels[i + 1] || footer;
        const nTop = n ? n.getBoundingClientRect().top : Infinity;
        return r.top <= mid && nTop > mid;
      });
      rail.classList.toggle('rail--dark', dark);
    }
    if (railFill) railFill.style.transform = `scaleY(${max > 0 ? clamp(y / max, 0, 1) : 0})`;


    if (!stacked) return;
    // Read every next-panel top before writing any transform: one layout per frame.
    // A panel only recedes when what follows can cover the whole screen.
    // A short closing band or the footer never does, so the panel above it
    // stays sharp (a scaled, dimmed layer reads as out of focus).
    const tops = panels.map((p, i) => {
      const next = panels[i + 1] || footer;
      if (!next || next.offsetHeight < vh) return null;
      return next.getBoundingClientRect().top;
    });
    panels.forEach((p, i) => {
      const k = tops[i] === null ? 0 : clamp((vh - tops[i]) / vh, 0, 1); // 0 when next is below the fold, 1 when it covers the screen
      const e = k * k * (3 - 2 * k); // smoothstep
      const inner = inners[i];
      if (k <= 0) {
        if (inner.style.willChange) {
          inner.style.transform = '';
          inner.style.opacity = '';
          inner.style.willChange = '';
          veils[i].style.opacity = '0';
        }
        return;
      }
      // Promote the layer only while it is actually receding.
      inner.style.willChange = 'transform, opacity';
      inner.style.transform = `translate3d(0, ${(-4 * e).toFixed(2)}vh, 0) scale(${(1 - 0.05 * e).toFixed(4)})`;
      inner.style.opacity = (1 - 0.6 * e).toFixed(3);
      veils[i].style.opacity = (0.45 * e).toFixed(3);
    });
  }

  if (lenis) lenis.on('scroll', update);
  else window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', () => requestAnimationFrame(layout));
  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(() => requestAnimationFrame(layout));
    panels.forEach((p) => ro.observe(p));
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
  layout();

  /* ---------- Anchors: go to a panel's flow position, not its stuck position ---------- */
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href').slice(1);
    const i = panels.findIndex((p) => p.id === id);
    if (i < 0) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(flowTops[i], { duration: 1.4, easing: (t) => 1 - Math.pow(1 - t, 4) });
    else window.scrollTo({ top: flowTops[i], behavior: reduced ? 'auto' : 'smooth' });
    history.replaceState(null, '', '#' + id);
    const h = panels[i].querySelector('h1, h2');
    if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
  });

})();
