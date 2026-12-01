/* Shared page behaviour: smooth scroll, nav state, mobile menu, year. */
(() => {
  const root = document.documentElement;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Year
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Paper bands — construction lines that glide as the band crosses the
  // screen. Each band gets an inline SVG; on scroll we compute the band's
  // progress (0 entering at the bottom, 1 leaving at the top) and ease the
  // drawn position toward it every frame, so the lines settle smoothly
  // after the wheel stops instead of stepping with it. Transform only.
  const bands = [...document.querySelectorAll('main.page > section:nth-of-type(even)')];
  if (bands.length) {
    const NS = 'http://www.w3.org/2000/svg';
    // Orbit-map linework (after Destiny's orbit map): concentric rings that
    // draw in, a tick ring, a dashed ring and arc segments that turn at
    // different speeds, one marker riding an orbit. Graphite, low opacity;
    // the marker is the only teal. Built once, reused per band.
    const CX = 1290, CY = 930;
    const ring = (r, o, extra = '') => `<circle cx="${CX}" cy="${CY}" r="${r}" stroke-opacity="${o}" vector-effect="non-scaling-stroke" ${extra}/>`;
    const ticks = (() => {
      let d = '';
      for (let a = 0; a < 360; a += 3) {
        const long = a % 30 === 0;
        const r1 = 404, r2 = long ? 418 : 411;
        const rad = (a * Math.PI) / 180, c = Math.cos(rad), sn = Math.sin(rad);
        d += `M${(CX + r1 * c).toFixed(1)} ${(CY + r1 * sn).toFixed(1)}L${(CX + r2 * c).toFixed(1)} ${(CY + r2 * sn).toFixed(1)}`;
      }
      return `<path d="${d}" stroke-opacity=".12" vector-effect="non-scaling-stroke"/>`;
    })();
    const arc = (r, a0, a1, o, w) => {
      const p = (a) => [CX + r * Math.cos((a * Math.PI) / 180), CY + r * Math.sin((a * Math.PI) / 180)].map((v) => v.toFixed(1)).join(' ');
      return `<path d="M${p(a0)} A${r} ${r} 0 0 1 ${p(a1)}" stroke-opacity="${o}" stroke-width="${w}" vector-effect="non-scaling-stroke"/>`;
    };
    const paperMarkup =
      '<g fill="none" stroke="#15191B" stroke-width="1">' +
        '<g data-p="d1"><path d="M640 -300 L1400 1200" stroke-opacity=".11" vector-effect="non-scaling-stroke"/></g>' +
        '<g data-p="d2"><path d="M700 -300 L1460 1200" stroke-opacity=".11" vector-effect="non-scaling-stroke"/></g>' +
        '<g data-p="d3"><path d="M1000 -300 L1760 1200" stroke-opacity=".06" vector-effect="non-scaling-stroke"/></g>' +
        `<g data-p="orbit">` +
          `<g class="draw">${ring(430, '.12', 'pathLength="1"')}${ring(446, '.07', 'pathLength="1"')}${ring(560, '.06', 'pathLength="1"')}</g>` +
          `<g class="spin spin--ticks" style="transform-origin:${CX}px ${CY}px">${ticks}</g>` +
          `<g class="spin spin--dash" style="transform-origin:${CX}px ${CY}px">${ring(482, '.14', 'stroke-dasharray="1.5 9"')}</g>` +
          `<g class="spin spin--arcs" style="transform-origin:${CX}px ${CY}px">${arc(520, 200, 232, '.16', 2)}${arc(520, 262, 274, '.16', 2)}${arc(520, 300, 338, '.10', 1)}</g>` +
        '</g>' +
        '<g data-p="c3">' +
          '<g class="draw"><circle cx="110" cy="-90" r="300" stroke-opacity=".11" pathLength="1" vector-effect="non-scaling-stroke"/></g>' +
          '<g class="spin spin--dash-rev" style="transform-origin:110px -90px"><circle cx="110" cy="-90" r="326" stroke-opacity=".12" stroke-dasharray="1.5 9" vector-effect="non-scaling-stroke"/></g>' +
        '</g>' +
      '</g>';

    const live = bands.map((band) => {
      const svg = document.createElementNS(NS, 'svg');
      svg.setAttribute('class', 'paper');
      svg.setAttribute('viewBox', '0 0 1440 900');
      svg.setAttribute('preserveAspectRatio', 'xMidYMid slice');
      svg.setAttribute('aria-hidden', 'true');
      svg.innerHTML = paperMarkup;
      band.prepend(svg);
      band.classList.add('paper-live');
      const g = {};
      svg.querySelectorAll('[data-p]').forEach((el) => { g[el.dataset.p] = el; });
      return { band, g, cur: 0.5, target: 0.5 };
    });

    // Draw the rings in the first time a band shows; spin only while visible
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => entries.forEach((e) => {
        const svg = e.target.querySelector('.paper');
        if (!svg) return;
        svg.classList.toggle('is-on', e.isIntersecting);
        if (e.isIntersecting) svg.classList.add('is-drawn');
      }), { rootMargin: '0px 0px -15% 0px' });
      bands.forEach((band) => io.observe(band));
    } else {
      document.querySelectorAll('.paper').forEach((el) => el.classList.add('is-on', 'is-drawn'));
    }

    // Direction of the diagonals, so they slide along themselves
    const DX = 760 / Math.hypot(760, 1500), DY = 1500 / Math.hypot(760, 1500);
    const draw = (b) => {
      const t = b.cur - 0.5; // -0.5 .. 0.5
      const slide = (k) => `translate(${(t * k * DX).toFixed(2)}px, ${(t * k * DY).toFixed(2)}px)`;
      b.g.d1.style.transform = slide(-260);
      b.g.d2.style.transform = slide(-340);   // the pair separates slightly: depth
      b.g.d3.style.transform = slide(-180);
      // The whole orbit system rises and swings a few degrees with scroll
      b.g.orbit.style.transformOrigin = `${CX}px ${CY}px`;
      b.g.orbit.style.transform = `translate(${(t * -110).toFixed(2)}px, ${(t * -200).toFixed(2)}px) rotate(${(t * -14).toFixed(2)}deg)`;
      b.g.c3.style.transform = `translate(${(t * 140).toFixed(2)}px, ${(t * 90).toFixed(2)}px)`;
    };

    if (reduced) {
      live.forEach(draw); // a still composition, nothing moves
    } else {
      let raf = 0;
      const measure = () => {
        const vh = window.innerHeight;
        live.forEach((b) => {
          const r = b.band.getBoundingClientRect();
          b.target = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
        });
      };
      const tick = () => {
        let moving = false;
        live.forEach((b) => {
          const d = b.target - b.cur;
          if (Math.abs(d) > 0.0005) { b.cur += d * 0.09; moving = true; draw(b); }
        });
        raf = moving ? requestAnimationFrame(tick) : 0;
      };
      const kick = () => { measure(); if (!raf) raf = requestAnimationFrame(tick); };
      measure();
      live.forEach((b) => { b.cur = b.target; draw(b); }); // start in place, no slide on load
      window.addEventListener('scroll', kick, { passive: true });
      window.addEventListener('resize', kick);
    }
  }

  // Section rail — right-edge progress with one square node per section.
  // Built from main > section[data-rail]; only on pages with 3+ sections.
  // Styles live in global.css (.rail); it hides itself below 1280px.
  const railSecs = [...document.querySelectorAll('main > section[data-rail]')];
  if (railSecs.length >= 3) {
    const rail = document.createElement('nav');
    rail.className = 'rail';
    rail.setAttribute('aria-label', 'Page sections');
    rail.innerHTML = '<span class="rail__track" aria-hidden="true"></span><ol></ol>';
    const list = rail.querySelector('ol');
    railSecs.forEach((sec, i) => {
      if (!sec.id) sec.id = 's-' + sec.dataset.rail.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      const li = document.createElement('li');
      li.innerHTML = `<a href="#${sec.id}"><span class="rail__label"><em>${String(i + 1).padStart(2, '0')}</em>${sec.dataset.rail}</span><span class="rail__node" aria-hidden="true"></span></a>`;
      list.appendChild(li);
    });
    document.body.appendChild(rail);
    const links = [...list.querySelectorAll('a')];
    const track = rail.querySelector('.rail__track');
    let current = -1;
    let announceTimer = 0;
    const nativeFill = window.CSS && CSS.supports('animation-timeline: scroll()') && CSS.registerProperty !== undefined;
    const update = () => {
      const vh = window.innerHeight;
      const max = document.documentElement.scrollHeight - vh;
      const y = window.scrollY;
      let idx = 0;
      railSecs.forEach((sec, i) => { if (sec.getBoundingClientRect().top <= vh * 0.45) idx = i; });
      if (max > 0 && y >= max - 2) idx = railSecs.length - 1; // the last section counts once the page ends
      if (idx !== current) {
        const first = current === -1;
        current = idx;
        links.forEach((a, i) => {
          a.classList.toggle('is-past', i < idx);
          a.classList.remove('is-announce');
          if (i === idx) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
        });
        // Announce the section just entered (not on page load)
        if (!first) {
          const a = links[idx];
          a.classList.add('is-announce');
          clearTimeout(announceTimer);
          announceTimer = setTimeout(() => a.classList.remove('is-announce'), 1400);
        }
      }
      if (!nativeFill) track.style.setProperty('--rail-p', `${max > 0 ? Math.min(100, Math.max(0, (y / max) * 100)).toFixed(2) : 0}%`);
    };
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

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
