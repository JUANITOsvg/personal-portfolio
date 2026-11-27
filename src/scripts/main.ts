const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ── Headline: split lead text into words for a staggered rise ── */
document.querySelectorAll<HTMLElement>('.reveal-words').forEach((el) => {
  const words = (el.textContent ?? '').trim().split(/\s+/);
  el.setAttribute('aria-label', words.join(' '));
  el.textContent = '';
  words.forEach((w, i) => {
    const span = document.createElement('span');
    span.className = 'word';
    span.setAttribute('aria-hidden', 'true');
    span.style.setProperty('--i', String(i));
    span.textContent = w;
    el.append(span, ' ');
  });
});

/* ── Scroll reveals ── */
const revealIO = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      // Toggle both ways so animations replay when a section is revisited.
      if (e.isIntersecting && e.intersectionRatio >= 0.04) e.target.classList.add('is-in');
      else if (!e.isIntersecting) e.target.classList.remove('is-in');
    }
  },
  { threshold: [0, 0.04] },
);
document.querySelectorAll('.reveal, .timeline__item, .hud').forEach((el) => revealIO.observe(el));

/* ── Hero: replay headline + emblem whenever it comes back into view ── */
const emblemSvg = document.getElementById('emblem-svg') as SVGSVGElement | null;
const liveIO = new IntersectionObserver((entries) => {
  for (const e of entries) {
    const el = e.target as HTMLElement;
    if (e.intersectionRatio >= 0.35 && !el.classList.contains('is-live')) {
      el.classList.add('is-live');
      if (emblemSvg && !reduceMotion && !document.documentElement.classList.contains('lite')) { emblemSvg.setCurrentTime(0); emblemSvg.unpauseAnimations(); }
    } else if (e.intersectionRatio < 0.12 && el.classList.contains('is-live')) {
      el.classList.remove('is-live');
      emblemSvg?.pauseAnimations();
    }
  }
}, { threshold: [0, 0.12, 0.35] });
document.querySelectorAll('[data-live]').forEach((el) => liveIO.observe(el));

/* ── Count-up numbers ── */
function countUp(el: HTMLElement) {
  const to = Number(el.dataset.to);
  const suffix = el.dataset.suffix ?? '';
  if (reduceMotion) return;
  const start = performance.now();
  const dur = 1600;
  const tick = (now: number) => {
    const t = Math.min(1, (now - start) / dur);
    el.textContent = `${Math.round(to * (1 - Math.pow(1 - t, 4)))}${suffix}`;
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/* ── Hero lower block: opens on the first scroll, closes again back at the top ── */
const heroMore = document.getElementById('hero-more');
const syncHeroMore = () => {
  if (!heroMore) return;
  if (window.scrollY > 24 && !heroMore.classList.contains('is-open')) {
    heroMore.classList.add('is-open');
    heroMore.querySelectorAll<HTMLElement>('.count').forEach(countUp);
  } else if (window.scrollY <= 4 && heroMore.classList.contains('is-open')) {
    heroMore.classList.remove('is-open');
  }
};
window.addEventListener('scroll', syncHeroMore, { passive: true });
syncHeroMore();

/* ── Soft snap: when scrolling stops, glide onto a nearby section start.
      - a section start up to ~40% of the screen ahead (in the scroll direction) pulls you in
        after a short pause (180ms)
      - overshoot a section that fits the screen and rest there for 0.25s, and it pulls you
        back to align it (tall sections like Journey are exempt: reading past the top is normal). ── */
if (!reduceMotion) {
  const targets = () =>
    [...document.querySelectorAll<HTMLElement>('.hero, .section')].map((el) => ({
      top: el.offsetTop,
      fits: el.offsetHeight <= window.innerHeight * 1.2,
    }));
  let quick = 0;
  let slow = 0;
  let settling = false;
  let lastY = window.scrollY;
  let dir = 1;
  const glide = (top: number) => {
    settling = true;
    window.scrollTo({ top, behavior: 'smooth' });
    setTimeout(() => { settling = false; lastY = window.scrollY; }, 800);
  };
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y !== lastY) dir = y > lastY ? 1 : -1;
    lastY = y;
    if (settling) return;
    clearTimeout(quick);
    clearTimeout(slow);
    if (document.documentElement.classList.contains('no-scroll')) return;
    quick = window.setTimeout(() => {
      const cur = window.scrollY;
      const reach = window.innerHeight * 0.4;
      let best: number | undefined;
      let bestDist = Infinity;
      for (const t of targets()) {
        const d = (t.top - cur) * dir; // > 0: ahead in the scroll direction
        if (d > 2 && d < reach && d < bestDist) { best = t.top; bestDist = d; }
      }
      if (best !== undefined) { glide(best); return; }
      // Nothing ahead: wait for the reader to rest, then correct an overshoot.
      slow = window.setTimeout(() => {
        const now = window.scrollY;
        const over = targets().find((t) => t.fits && now - t.top > 2 && now - t.top < window.innerHeight * 0.4);
        const under = targets().find((t) => t.fits && t.top - now > 2 && t.top - now < window.innerHeight * 0.4);
        const back = over ?? under;
        if (back) glide(back.top);
      }, 70); // 180 + 70 = 0.25s rest before correcting
    }, 180);
  }, { passive: true });
}

/* ── Nav: solid on scroll + active section ── */
const nav = document.getElementById('nav');
const rail = document.querySelector<HTMLElement>('.rail');
const onScroll = () => {
  nav?.classList.toggle('is-scrolled', window.scrollY > 24);
  const max = document.documentElement.scrollHeight - window.innerHeight;
  rail?.style.setProperty('--p', String(max > 0 ? Math.min(1, window.scrollY / max) : 0));
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

const navLinks = [...document.querySelectorAll<HTMLAnchorElement>('.nav__links a, .rail a')];
const sectionIO = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      navLinks.forEach((a) => a.classList.toggle('is-active', a.hash === `#${e.target.id}`));
    }
  },
  { rootMargin: '-45% 0px -50% 0px' },
);
navLinks.forEach((a) => {
  const s = document.querySelector(a.hash);
  if (s) sectionIO.observe(s);
});

/* ── Card tilt with a gold light that follows the pointer ── */
if (!reduceMotion && window.matchMedia('(hover: hover)').matches) {
  document.querySelectorAll<HTMLElement>('.tilt, .deck-card').forEach((card) => {
    card.addEventListener('pointermove', (ev) => {
      const r = card.getBoundingClientRect();
      const x = (ev.clientX - r.left) / r.width;
      const y = (ev.clientY - r.top) / r.height;
      card.style.setProperty('--mx', `${x * 100}%`);
      card.style.setProperty('--my', `${y * 100}%`);
      card.style.setProperty('--rx', `${(0.5 - y) * 6}deg`);
      card.style.setProperty('--ry', `${(x - 0.5) * 8}deg`);
    });
    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
    });
  });
}

/* ── Hero emblem: SMIL light animations ignore CSS reduced-motion, so pause them ── */
if (reduceMotion) emblemSvg?.pauseAnimations();

/* ── Hero emblem parallax ── */
const emblem = document.getElementById('emblem');
if (emblem && !reduceMotion && window.matchMedia('(hover: hover)').matches) {
  window.addEventListener('pointermove', (ev) => {
    emblem.style.setProperty('--px', String(ev.clientX / window.innerWidth - 0.5));
    emblem.style.setProperty('--py', String(ev.clientY / window.innerHeight - 0.5));
  }, { passive: true });
}

/* ── Performance tier ──
   "lite" turns off the costly ambient effects (canvas motes, slow rotations, light sweeps,
   backdrop blur). Chosen up front for low-end hints, and also switched on automatically if
   the first seconds of real frames come in slow on this device. */
const nav2 = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
const lowEnd =
  (navigator.hardwareConcurrency ?? 8) <= 2 ||
  (nav2.deviceMemory ?? 8) <= 2 ||
  nav2.connection?.saveData === true;
const goLite = () => {
  if (document.documentElement.classList.contains('lite')) return;
  document.documentElement.classList.add('lite');
  emblemSvg?.pauseAnimations();
  document.querySelectorAll<SVGSVGElement>('.contact__crest').forEach((s) => s.pauseAnimations());
  window.dispatchEvent(new Event('lite'));
};
if (lowEnd || reduceMotion) goLite();
if (!reduceMotion) {
  // Frame-time watchdog: after load settles, sample ~2s of frames.
  setTimeout(() => {
    let frames = 0, slow = 0, last = performance.now();
    const t0 = last;
    const tick = (t: number) => {
      const dt = t - last; last = t; frames++;
      if (dt > 34) slow++; // under ~30fps
      if (t - t0 < 2000) requestAnimationFrame(tick);
      else if (frames > 0 && slow / frames > 0.3) goLite();
    };
    requestAnimationFrame(tick);
  }, 2500);
}

/* ── Fireflies: drifting gold motes over the forest ── */
function fireflies(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return;
  // Pre-render each glow once; drawing a sprite is far cheaper than a gradient per mote per frame.
  const sprite = (hue: number, light: string) => {
    const s = document.createElement('canvas');
    s.width = s.height = 64;
    const g = s.getContext('2d')!;
    const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grd.addColorStop(0, `hsla(${hue}, 80%, ${light}, 1)`);
    grd.addColorStop(1, `hsla(${hue}, 80%, ${light}, 0)`);
    g.fillStyle = grd;
    g.fillRect(0, 0, 64, 64);
    return s;
  };
  const gold = sprite(46, '70%');
  const green = sprite(130, '65%');
  let w = 0, h = 0;
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  type Mote = { x: number; y: number; r: number; vx: number; vy: number; phase: number; speed: number; img: HTMLCanvasElement };
  let motes: Mote[] = [];
  const resize = () => {
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(w < 700 ? 22 : 56, (w * h) / 24000));
    motes = Array.from({ length: n }, () => ({
      x: Math.random() * w, y: Math.random() * h, r: 0.6 + Math.random() * 1.8,
      vx: (Math.random() - 0.5) * 0.15, vy: -0.05 - Math.random() * 0.2,
      phase: Math.random() * Math.PI * 2, speed: 0.004 + Math.random() * 0.012,
      img: Math.random() < 0.8 ? gold : green,
    }));
  };
  let raf = 0, last = 0, running = true;
  const frameGap = lowEnd ? 33 : 0; // ~30fps on modest devices
  const draw = (t: number) => {
    if (!running) return;
    raf = requestAnimationFrame(draw);
    if (t - last < frameGap) return;
    const k = last ? Math.min((t - last) / 16.7, 3) : 1; // keep speed constant at any frame rate
    last = t;
    ctx.clearRect(0, 0, w, h);
    for (const m of motes) {
      m.phase += m.speed * k;
      m.x += (m.vx + Math.sin(m.phase) * 0.15) * k;
      m.y += m.vy * k;
      if (m.y < -10) { m.y = h + 10; m.x = Math.random() * w; }
      if (m.x < -10) m.x = w + 10;
      if (m.x > w + 10) m.x = -10;
      ctx.globalAlpha = 0.25 + 0.6 * (0.5 + 0.5 * Math.sin(m.phase * 1.7));
      const s = m.r * 14;
      ctx.drawImage(m.img, m.x - s / 2, m.y - s / 2, s, s);
    }
  };
  const start = () => { if (!running) { running = true; last = 0; raf = requestAnimationFrame(draw); } };
  const stop = () => { running = false; cancelAnimationFrame(raf); };
  resize();
  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  window.addEventListener('lite', () => { stop(); canvas.style.display = 'none'; });
  raf = requestAnimationFrame(draw);
}
const canvas = document.getElementById('fireflies') as HTMLCanvasElement | null;
if (canvas && !document.documentElement.classList.contains('lite')) fireflies(canvas);

/* ── Deck viewer ── */
const viewer = document.getElementById('viewer') as HTMLDialogElement | null;
if (viewer) {
  const tagEl = document.getElementById('viewer-tag')!;
  const titleEl = document.getElementById('viewer-title')!;
  const dotsEl = document.getElementById('viewer-dots')!;
  const prev = viewer.querySelector<HTMLButtonElement>('[data-prev]')!;
  const next = viewer.querySelector<HTMLButtonElement>('[data-next]')!;
  const controls = viewer.querySelector<HTMLElement>('.viewer__controls')!;
  let slides: HTMLElement[] = [];
  let current = 0;
  let opener: HTMLElement | null = null;

  const go = (i: number) => {
    if (!slides.length) return;
    const dir = i > current ? 1 : -1;
    current = Math.max(0, Math.min(slides.length - 1, i));
    slides.forEach((s, idx) => {
      s.classList.toggle('is-current', idx === current);
      s.classList.toggle('is-before', idx < current);
      s.dataset.dir = String(dir);
      s.toggleAttribute('inert', idx !== current);
    });
    [...dotsEl.children].forEach((d, idx) => d.setAttribute('aria-current', idx === current ? 'true' : 'false'));
    prev.disabled = current === 0;
    next.disabled = current === slides.length - 1;
  };

  const open = (id: string, from: HTMLElement) => {
    opener = from;
    const decks = viewer.querySelectorAll<HTMLElement>('[data-deck]');
    let active: HTMLElement | null = null;
    decks.forEach((d) => {
      const on = d.dataset.deck === id;
      d.hidden = !on;
      if (on) active = d;
    });
    if (!active) return;
    const deck = active as HTMLElement;
    tagEl.textContent = deck.dataset.tag ?? '';
    titleEl.textContent = deck.dataset.title ?? '';
    slides = [...deck.querySelectorAll<HTMLElement>('.viewer__slide')];
    controls.hidden = slides.length === 0;
    dotsEl.replaceChildren(
      ...slides.map((_, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'viewer__dot';
        b.setAttribute('aria-label', `Go to slide ${i + 1}`);
        b.addEventListener('click', () => go(i));
        return b;
      }),
    );
    current = 0;
    go(0);
    viewer.showModal();
    document.documentElement.classList.add('no-scroll');
  };

  const close = () => {
    viewer.classList.add('is-closing');
    setTimeout(() => {
      viewer.classList.remove('is-closing');
      viewer.close();
    }, reduceMotion ? 0 : 220);
  };

  viewer.addEventListener('close', () => {
    document.documentElement.classList.remove('no-scroll');
    opener?.focus();
  });
  viewer.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
  viewer.addEventListener('click', (e) => { if (e.target === viewer) close(); });
  viewer.querySelector('[data-close]')?.addEventListener('click', close);
  prev.addEventListener('click', () => go(current - 1));
  next.addEventListener('click', () => go(current + 1));
  viewer.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(current + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(current - 1); }
  });

  // Swipe on touch devices
  let sx = 0;
  viewer.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
  viewer.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 50) go(current + (dx < 0 ? 1 : -1));
  });

  document.querySelectorAll<HTMLElement>('[data-open-deck]').forEach((btn) =>
    btn.addEventListener('click', () => open(btn.dataset.openDeck!, btn)),
  );
}
