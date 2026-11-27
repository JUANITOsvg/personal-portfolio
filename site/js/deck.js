/* Deck stage: flip a case study's slides in place.
   Works for every .deck-stage on the page. Inside a host ([data-deck-host] or
   .decks) with role="tab" buttons it switches between several decks; .case-side
   blocks in the host swap with the deck. A stage on its own plays one deck.
   On the case page, #cost / #analytics / #genai opens that deck.
   Under 768px the stage becomes a carousel: the active deck is a native
   scroll-snap track you swipe, with the next slide peeking in; the counter,
   ticks and arrows follow the scroll position (CSS: .is-swipe). */
(() => {
  document.querySelectorAll('.deck-stage').forEach((stage) => {
    const host = stage.closest('[data-deck-host]') || stage.closest('.decks') || stage.parentElement;
    const tabs = [...host.querySelectorAll('[role="tab"]')];
    const sides = [...host.querySelectorAll('.case-side')];
    const groups = [...stage.querySelectorAll('.deck-group')];
    if (!groups.length) return;
    const count = stage.querySelector('.deck-stage__count');
    const ticks = stage.querySelector('.deck-stage__ticks');
    const open = stage.querySelector('.deck-stage__open');
    const prev = stage.querySelector('[data-dir="-1"]');
    const next = stage.querySelector('[data-dir="1"]');
    let deck = 0;
    let slide = 0;
    let swipe = false;

    const slidesOf = (d) => [...groups[d].querySelectorAll('.slide')];

    function render(swapped) {
      groups.forEach((g, gi) => { g.hidden = gi !== deck; });
      sides.forEach((el, si) => {
        el.hidden = si !== deck;
        if (swapped && si === deck) { el.classList.remove('is-in'); void el.offsetWidth; el.classList.add('is-in'); }
      });
      const slides = slidesOf(deck);
      slides.forEach((s, si) => {
        s.classList.toggle('is-active', si === slide);
        s.classList.toggle('is-before', !swipe && si < slide);
        s.inert = !swipe && si !== slide; // in the carousel every slide is reachable
      });
      tabs.forEach((t, ti) => {
        t.setAttribute('aria-selected', String(ti === deck));
        t.tabIndex = ti === deck ? 0 : -1;
      });
      const n = slides.length;
      if (count) count.textContent = `${String(slide + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`;
      if (ticks) ticks.innerHTML = slides.map((_, si) => `<span class="${si <= slide ? 'is-on' : ''}"></span>`).join('');
      if (open && tabs[deck]) open.href = tabs[deck].dataset.href;
      if (prev) prev.disabled = slide === 0 && deck === 0;
      if (next) next.disabled = slide === n - 1 && deck === groups.length - 1;
    }

    function step(dir) {
      const n = slidesOf(deck).length;
      const s = slide + dir;
      if (s >= 0 && s < n) {
        slide = s;
        if (swipe) return glide(true);
      } else if (dir > 0 && deck < groups.length - 1) { deck += 1; slide = 0; render(true); return swipe && glide(false); }
      else if (dir < 0 && deck > 0) { deck -= 1; slide = slidesOf(deck).length - 1; render(true); return swipe && glide(false); }
      render();
    }

    /* ---------- Carousel (phones) ---------- */
    const slideLeft = (g, el) => el.offsetLeft - parseFloat(getComputedStyle(g).paddingLeft);
    // While an arrow-driven glide runs, its in-between scroll positions must not
    // pull the counter back (a second tap would otherwise aim from a stale slide).
    let lockUntil = 0;
    // Move the track to the current slide; the scroll handler then renders.
    function glide(smooth) {
      const g = groups[deck];
      const el = slidesOf(deck)[slide];
      if (!el) return;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      lockUntil = smooth && !reduced ? performance.now() + 700 : 0;
      g.scrollTo({ left: slideLeft(g, el), behavior: smooth && !reduced ? 'smooth' : 'instant' });
      render();
    }
    // Which slide sits at the snap line, read from the track's scroll position.
    function fromScroll(g, gi) {
      if (!swipe || gi !== deck || performance.now() < lockUntil) return;
      const list = slidesOf(gi);
      const max = g.scrollWidth - g.clientWidth;
      let i = 0;
      if (g.scrollLeft >= max - 2) i = list.length - 1;
      else {
        let best = Infinity;
        list.forEach((el, si) => {
          const d = Math.abs(slideLeft(g, el) - g.scrollLeft);
          if (d < best) { best = d; i = si; }
        });
      }
      if (i !== slide) { slide = i; render(); }
    }
    groups.forEach((g, gi) => {
      let frame = 0;
      g.addEventListener('scroll', () => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => fromScroll(g, gi));
      }, { passive: true });
      g.addEventListener('scrollend', () => { lockUntil = 0; fromScroll(g, gi); });
    });

    prev && prev.addEventListener('click', () => step(-1));
    next && next.addEventListener('click', () => step(1));
    stage.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    });
    tabs.forEach((t, ti) => {
      t.addEventListener('click', () => { if (ti === deck) return; deck = ti; slide = 0; render(true); if (swipe) glide(false); });
      t.addEventListener('keydown', (e) => {
        const d = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
        if (!d) return;
        e.preventDefault();
        deck = (ti + d + tabs.length) % tabs.length;
        slide = 0;
        render(true);
        if (swipe) glide(false);
        tabs[deck].focus();
      });
    });
    // ---------- Phone layout: the stage becomes a swipe carousel ----------
    const mq = window.matchMedia('(max-width: 768px)');
    // Every slide of every deck gets one height: the tallest slide's natural
    // height at the current width. Switching decks or swiping never changes
    // the card size, and no slide clips its content.
    function fitSlides() {
      if (!swipe) { stage.style.removeProperty('--slide-h'); return; }
      stage.style.setProperty('--slide-h', 'auto');
      const was = groups.map((g) => g.hidden);
      groups.forEach((g) => { g.hidden = false; });
      let tallest = 0;
      groups.forEach((g) => g.querySelectorAll('.slide').forEach((s) => { tallest = Math.max(tallest, s.offsetHeight); }));
      groups.forEach((g, gi) => { g.hidden = was[gi]; });
      if (tallest) stage.style.setProperty('--slide-h', Math.ceil(tallest) + 'px');
    }
    let fitFrame = 0;
    const refit = () => { cancelAnimationFrame(fitFrame); fitFrame = requestAnimationFrame(() => { fitSlides(); if (swipe) glide(false); }); };
    window.addEventListener('resize', refit);
    document.addEventListener('langchange', refit); // translated slides change height
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(refit);

    function setSwipe(on) {
      swipe = on;
      host.classList.toggle('is-swipe', on);
      groups.forEach((g) => {
        // Lenis must not eat horizontal trackpad swipes over the track, but
        // vertical swipes must still reach the page.
        if (on) g.setAttribute('data-lenis-prevent-horizontal', ''); else g.removeAttribute('data-lenis-prevent-horizontal');
        g.scrollLeft = 0;
      });
      fitSlides();
      render();
      if (on) glide(false);
    }

    const fromHash = tabs.findIndex((t) => t.dataset.id && '#' + t.dataset.id === location.hash);
    if (fromHash > 0) deck = fromHash;
    render();
    setSwipe(mq.matches);
    mq.addEventListener('change', (m) => setSwipe(m.matches));
    if (fromHash >= 0) {
      const panel = host.closest('section');
      requestAnimationFrame(() => {
        const y = panel.getBoundingClientRect().top + window.scrollY;
        window.siteLenis ? window.siteLenis.scrollTo(y, { immediate: true }) : window.scrollTo(0, y);
      });
    }
  });
})();
