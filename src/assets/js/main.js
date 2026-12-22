/* =============================================================
   RUSKAMODRA – jediný skript webu (~4 kB min), bez knihoven.
   Kompatibilní s přísnou CSP (žádný eval, žádné inline styly v HTML).
   ============================================================= */
(() => {
  'use strict';
  const doc = document.documentElement;
  doc.classList.remove('no-js');
  doc.classList.add('js');

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

  /* ---------- Header: stav při scrollu + mobilní menu ---------- */
  const header = $('.site-header');
  const stickyCta = $('.sticky-cta');
  let ticking = false;
  const onScroll = () => {
    const y = window.scrollY;
    header && header.classList.toggle('is-scrolled', y > 10);
    stickyCta && stickyCta.classList.toggle('is-visible', y > 700);
    ticking = false;
  };
  window.addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
  onScroll();

  const toggle = $('.nav-toggle');
  const nav = $('#site-nav');
  if (toggle && nav) {
    const setOpen = (open) => {
      nav.dataset.open = String(open);
      toggle.setAttribute('aria-expanded', String(open));
    };
    toggle.addEventListener('click', () => setOpen(nav.dataset.open !== 'true'));
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
  }
  // Rozbalovací menu (jazyky, vrhy): zavřít kliknutím mimo / Escape, na počítači otevřít najetím myší
  const drops = $$('details.lang, details.drop');
  document.addEventListener('click', (e) => {
    drops.forEach((d) => { if (d.open && !d.contains(e.target)) d.removeAttribute('open'); });
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') drops.forEach((d) => d.removeAttribute('open')); });
  const hoverMq = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1280px)');
  drops.forEach((d) => {
    let timer;
    let openedAt = -Infinity;
    d.addEventListener('mouseenter', () => { if (!hoverMq.matches) return; clearTimeout(timer); drops.forEach((o) => o !== d && o.removeAttribute('open')); if (!d.open) openedAt = performance.now(); d.open = true; });
    // Klik hned po najetí by právě otevřenou nabídku zase zavřel
    d.querySelector('summary').addEventListener('click', (e) => { if (e.detail && d.open && performance.now() - openedAt < 800) e.preventDefault(); });
    d.addEventListener('mouseleave', () => { if (!hoverMq.matches) return; timer = setTimeout(() => d.removeAttribute('open'), 220); });
  });

  /* ---------- E-mail chráněný proti botům ---------- */
  $$('[data-mail-u]').forEach((el) => {
    const addr = `${el.dataset.mailU}@${el.dataset.mailD}`;
    el.setAttribute('href', `mailto:${addr}${el.dataset.mailS ? `?subject=${encodeURIComponent(el.dataset.mailS)}` : ''}`);
    const label = el.querySelector('[data-mail-label]');
    if (label) label.textContent = addr;
  });

  /* ---------- YouTube náhledy: maxres nemusí existovat → fallback na hqdefault ---------- */
  $$('img[data-fallback]').forEach((img) => {
    const swap = () => { if (img.dataset.fallback) { img.src = img.dataset.fallback; delete img.dataset.fallback; } };
    img.addEventListener('error', swap);
    img.addEventListener('load', () => { if (img.naturalWidth > 0 && img.naturalWidth <= 120) swap(); });
    if (img.complete && img.naturalWidth > 0 && img.naturalWidth <= 120) swap();
  });

  /* ---------- Cookie lišta + Google Analytics (načte se AŽ po souhlasu) ---------- */
  (() => {
    const box = document.getElementById('consent');
    if (!box) return;
    const id = box.dataset.ga;
    const KEY = 'rm-consent';
    let state = null;
    try { state = localStorage.getItem(KEY); } catch { /* soukromý režim */ }
    const loadGa = () => {
      if (window.__gaLoaded || !/^G-[A-Z0-9]+$/.test(id)) return;
      window.__gaLoaded = true;
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag('js', new Date());
      window.gtag('config', id, { anonymize_ip: true });
      const sc = document.createElement('script');
      sc.async = true;
      sc.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
      document.head.appendChild(sc);
    };
    const clearGa = () => {
      const host = location.hostname.replace(/^www\./, '');
      document.cookie.split(';').map((c) => c.split('=')[0].trim()).filter((n) => /^_ga/.test(n)).forEach((n) => {
        ['; domain=.' + host, '; domain=' + host, ''].forEach((d) => { document.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d; });
      });
    };
    const set = (v) => {
      try { localStorage.setItem(KEY, v); } catch { /* ignore */ }
      box.hidden = true;
      if (v === 'granted') loadGa();
      else { clearGa(); if (window.__gaLoaded) location.reload(); }
    };
    box.querySelectorAll('[data-consent]').forEach((b) => b.addEventListener('click', () => set(b.dataset.consent)));
    document.querySelectorAll('[data-consent-open]').forEach((b) => b.addEventListener('click', () => {
      box.hidden = false;
      box.querySelector('[data-consent="granted"]').focus();
    }));
    if (state === 'granted') loadGa();
    else if (state !== 'denied') box.hidden = false;
  })();

  /* ---------- YouTube facade (lite-youtube princip) ---------- */
  $$('a.yt[data-yt]').forEach((a) => {
    a.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return; // nová záložka = normální odkaz
      e.preventDefault();
      const id = a.dataset.yt;
      const iframe = document.createElement('iframe');
      iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;
      iframe.title = a.dataset.title || 'YouTube video';
      iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      const wrap = document.createElement('div');
      wrap.className = a.className; // zachová zaoblení (např. yt--promo)
      wrap.appendChild(iframe);
      a.replaceWith(wrap);
      iframe.focus();
    });
  });

  /* ---------- Lightbox (nativní <dialog>) ---------- */
  const dialog = $('#lightbox');
  const items = $$('[data-lightbox]');
  if (dialog && items.length && typeof dialog.showModal === 'function') {
    const img = $('img', dialog);
    const cap = $('figcaption', dialog);
    let index = 0;
    const show = (i) => {
      index = (i + items.length) % items.length;
      const it = items[index];
      img.src = it.dataset.full;
      img.alt = it.dataset.alt || '';
      img.width = Number(it.dataset.w) || 1200;
      img.height = Number(it.dataset.h) || 1200;
      cap.textContent = it.dataset.alt || '';
      const dl = $('.lb-dl', dialog);
      if (dl) {
        dl.hidden = !it.dataset.download;
        if (it.dataset.download) { dl.href = it.dataset.full; dl.setAttribute('download', it.dataset.download); }
      }
    };
    items.forEach((btn, i) => btn.addEventListener('click', () => { show(i); dialog.showModal(); }));
    $('.lb-prev', dialog).addEventListener('click', () => show(index - 1));
    $('.lb-next', dialog).addEventListener('click', () => show(index + 1));
    $('.lb-close', dialog).addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') show(index - 1);
      if (e.key === 'ArrowRight') show(index + 1);
    });
    let sx = null; // swipe na mobilu
    dialog.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
    dialog.addEventListener('touchend', (e) => {
      if (sx === null) return;
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
      sx = null;
    }, { passive: true });
  }

  /* ---------- Přednačítání obrázků s předstihem ----------
     Líně načítané fotky a náhledy YouTube se začnou stahovat zhruba 2,5 obrazovky
     předtím, než k nim návštěvník doroluje. Náhledy YouTube se po načtení stránky
     v klidu stáhnou všechny (jsou malé), aby ani na pomalém připojení nekazily efekt. */
  const lazyImgs = $$('main img[loading="lazy"], footer img[loading="lazy"]');
  const wake = (img) => { if (img.loading === 'lazy') img.loading = 'eager'; };
  // Obrázek, který ještě není stažený, se po stažení jemně vynoří (žádné „problikávání“)
  lazyImgs.forEach((img) => {
    if (img.complete && img.naturalWidth > 0) return;
    img.classList.add('lz-wait');
    const done = () => { img.classList.remove('lz-wait'); img.classList.add('lz-in'); };
    img.addEventListener('load', done, { once: true });
    img.addEventListener('error', () => img.classList.remove('lz-wait'), { once: true });
  });
  if ('IntersectionObserver' in window) {
    const pio = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { wake(en.target); pio.unobserve(en.target); } });
    }, { rootMargin: '250% 0px 250% 0px' });
    lazyImgs.forEach((img) => pio.observe(img));
  } else {
    lazyImgs.forEach(wake);
  }
  const conn = navigator.connection || {};
  if (!conn.saveData) {
    const warmYt = () => {
      const queue = lazyImgs.filter((img) => img.loading === 'lazy' && img.src.includes('i.ytimg.com'));
      const next = () => {
        const img = queue.shift();
        if (!img) return;
        if (img.complete || img.loading !== 'lazy') { next(); return; }
        img.addEventListener('load', next, { once: true });
        img.addEventListener('error', next, { once: true });
        wake(img);
      };
      next(); next(); // dvě stahování souběžně, ať to nepřebíjí nic důležitějšího
    };
    const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 300));
    if (document.readyState === 'complete') idle(warmYt);
    else window.addEventListener('load', () => idle(warmYt), { once: true });
  }

  /* ---------- Plynulé vykreslování při rolování (reveal) + trait bary ----------
     Bloky se při příjezdu do obrazu pomalu vynoří z průsvitna a lehce přisednou.
     Co přijede naráz (karty v mřížce), jde postupně jedno po druhém. Pokud blok
     obsahuje fotku, která se ještě stahuje, krátce se na ni počká, aby se vynořila
     rovnou i s fotkou. */
  const AUTO_REVEAL = [
    '.section-head', '.grid > *', '.litters > li', '.gallery > li', '.ig-grid > li', '.homes > li', '.foto-grid > li',
    '.week-videos > li', '.article-grid > li', '.family-grid > li', '.faq > *', '.cat-card', '.cats-duo',
    'figure.chart', 'details.wtable', '.care-card', '.contact-bar', '.article-figure', '.prose > *',
    '.split > *', '.stack > .glass', '.coop', '.video-main', '.flags', '.litter-nav-inner > *', '.ig-actions',
  ].map((s) => `main ${s}`).join(', ');
  const fold = window.innerHeight;
  // Automaticky jen to, co je pod okrajem obrazovky – nic už viditelného nezmizí a neproblikne
  $$(AUTO_REVEAL).forEach((el) => { if (el.getBoundingClientRect().top > fold) el.classList.add('reveal'); });
  $$('.site-footer .footer-grid > *').forEach((el) => { if (el.getBoundingClientRect().top > fold) el.classList.add('reveal'); });

  const revealEls = $$('.reveal, .traits');
  const waitImgs = (el) => {
    const pending = $$('img', el).filter((img) => !(img.complete && img.naturalWidth > 0));
    if (!pending.length) return Promise.resolve();
    pending.forEach(wake);
    return Promise.race([
      Promise.all(pending.map((img) => new Promise((r) => { img.addEventListener('load', r, { once: true }); img.addEventListener('error', r, { once: true }); }))),
      new Promise((r) => setTimeout(r, 1200)), // na hodně pomalém připojení nečekat donekonečna
    ]);
  };
  const show = (el, delay) => {
    if (delay) el.style.setProperty('--rd', `${delay}ms`);
    el.classList.add('is-in');
    // Po doběhnutí vrátit prvku jeho vlastní přechody (hover efekty karet apod.)
    if (el.classList.contains('reveal')) setTimeout(() => { el.classList.remove('reveal'); el.style.removeProperty('--rd'); }, delay + 2000);
  };
  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      const batch = entries.filter((en) => en.isIntersecting)
        .sort((a, b) => (a.boundingClientRect.top - b.boundingClientRect.top) || (a.boundingClientRect.left - b.boundingClientRect.left));
      batch.forEach((en, i) => {
        io.unobserve(en.target);
        const delay = Math.min(i, 5) * 110;
        waitImgs(en.target).then(() => requestAnimationFrame(() => show(en.target, delay)));
      });
    }, { threshold: 0, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => { el.classList.add('is-in'); el.classList.remove('reveal'); });
  }

  /* ---------- Plynulé rolování kolečkem myši ----------
     Jen pro klasické kolečko (velké skoky). Touchpad, dotyk, klávesnice a posuvník
     zůstávají, jak je má prohlížeč – ty jsou plynulé samy. */
  if (!reduceMotion && finePointer) {
    let target = 0, current = 0, raf = 0, last = 0;
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };
    const scrollsItself = (el) => {
      for (; el && el !== document.body && el !== doc; el = el.parentElement) {
        if (el.scrollHeight > el.clientHeight + 1 && /(auto|scroll)/.test(getComputedStyle(el).overflowY)) return true;
      }
      return false;
    };
    const step = (now) => {
      const k = 1 - Math.pow(0.9, Math.min(64, now - last) / 16.7); // stejně plynulé při 60 i 120 Hz
      last = now;
      current += (target - current) * k;
      if (Math.abs(target - current) < 0.5) current = target;
      window.scrollTo({ top: current, behavior: 'instant' });
      raf = current === target ? 0 : requestAnimationFrame(step);
    };
    window.addEventListener('wheel', (e) => {
      if (e.defaultPrevented || e.ctrlKey || e.shiftKey || e.metaKey || !e.deltaY || e.deltaX) return;
      const big = e.deltaMode !== 0 || Math.abs(e.deltaY) >= 50; // kolečko myši, ne touchpad
      if (!big || document.querySelector('dialog[open]') || (nav && nav.dataset.open === 'true') || scrollsItself(e.target)) return;
      e.preventDefault();
      if (!raf) target = current = window.scrollY;
      const delta = e.deltaY * (e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? window.innerHeight : 1);
      const max = doc.scrollHeight - window.innerHeight;
      target = Math.max(0, Math.min(max, target + delta));
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); }
    }, { passive: false });
    ['mousedown', 'keydown', 'touchstart'].forEach((type) => window.addEventListener(type, stop, { passive: true }));
  }

  /* ---------- Čísla dosahu: animace načítání (při každém zobrazení) ---------- */
  const fmtNum = (n) => Number(n).toLocaleString(document.documentElement.lang || 'cs');
  const counts = $$('.count[data-count]');
  if (counts.length && 'IntersectionObserver' in window && !reduceMotion) {
    const run = (el) => {
      const target = +el.dataset.count, dur = 1800, t0 = performance.now();
      const step = (now) => {
        const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
        el.textContent = fmtNum(Math.round(target * e));
        if (k < 1) el._raf = requestAnimationFrame(step);
      };
      cancelAnimationFrame(el._raf); el._raf = requestAnimationFrame(step);
    };
    const cio = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) run(en.target); });
    }, { threshold: 0.6 });
    counts.forEach((el) => cio.observe(el));
  }

  /* ---------- Graf vah: najetí na čáru ukáže jméno, den a gramy ---------- */
  $$('figure.chart[data-chart]').forEach((fig) => {
    let D; try { D = JSON.parse(fig.dataset.chart); } catch { return; }
    const svg = $('svg', fig), tip = $('.chart-tip', fig), cur = $('.ch-cursor', fig), dot = $('.ch-dot', fig);
    const lines = $$('.ch-line', fig), legend = $$('.legend li', fig);
    const X = (d) => D.P.l + (d / D.maxD) * (D.W - D.P.l - D.P.r);
    const Y = (g) => D.H - D.P.b - (g / D.maxW) * (D.H - D.P.t - D.P.b);
    const at = (pts, d) => { // váha v daný den (lineárně mezi měřeními)
      if (d <= pts[0][0]) return pts[0][1];
      for (let k = 1; k < pts.length; k++) if (d <= pts[k][0]) { const [d0, w0] = pts[k - 1], [d1, w1] = pts[k]; return w0 + (w1 - w0) * ((d - d0) / ((d1 - d0) || 1)); }
      return null;
    };
    const focus = (i) => {
      fig.classList.toggle('has-focus', i != null);
      lines.forEach((l) => l.classList.toggle('is-on', +l.dataset.i === i));
      legend.forEach((l) => l.classList.toggle('is-on', +l.dataset.i === i));
    };
    const hide = () => { focus(null); tip.hidden = true; cur.setAttribute('visibility', 'hidden'); dot.setAttribute('visibility', 'hidden'); };
    const show = (i, d) => {
      const s = D.s[i];
      let best = s.p[0];
      s.p.forEach((q) => { if (Math.abs(q[0] - d) < Math.abs(best[0] - d)) best = q; });
      const [bd, bw] = best;
      focus(i);
      cur.setAttribute('x1', X(bd)); cur.setAttribute('x2', X(bd)); cur.setAttribute('visibility', 'visible');
      dot.setAttribute('cx', X(bd)); dot.setAttribute('cy', Y(bw)); dot.setAttribute('fill', s.c); dot.setAttribute('visibility', 'visible');
      tip.textContent = fig.dataset.tip.replace('{n}', s.n).replace('{w}', fmtNum(bw)).replace('{d}', bd);
      tip.style.setProperty('--tc', s.c);
      tip.hidden = false;
      const r = svg.getBoundingClientRect(), sc = r.width / D.W;
      const left = X(bd) * sc, top = Y(bw) * sc;
      tip.style.left = `${Math.max(8, Math.min(r.width - tip.offsetWidth - 8, left - tip.offsetWidth / 2))}px`;
      tip.style.top = `${Math.max(4, top - tip.offsetHeight - 14)}px`;
    };
    svg.addEventListener('pointermove', (e) => {
      const r = svg.getBoundingClientRect(), sc = D.W / r.width;
      const vx = (e.clientX - r.left) * sc, vy = (e.clientY - r.top) * sc;
      const d = Math.max(0, Math.min(D.maxD, ((vx - D.P.l) / (D.W - D.P.l - D.P.r)) * D.maxD));
      let bi = null, bdist = 1e9;
      D.s.forEach((s, i) => { const w = at(s.p, d); if (w == null) return; const dist = Math.abs(Y(w) - vy); if (dist < bdist) { bdist = dist; bi = i; } });
      if (bi == null || bdist > 40) { hide(); return; }
      show(bi, d);
    });
    svg.addEventListener('pointerleave', hide);
    legend.forEach((li) => {
      const i = +li.dataset.i;
      li.addEventListener('pointerenter', () => show(i, D.s[i].p[D.s[i].p.length - 1][0]));
      li.addEventListener('pointerleave', hide);
    });
  });

  /* ---------- Kočičky: mrkání v různém rytmu a oči, které se pořád rozhlížejí ---------- */
  const eyes = $$('.cat-eyes');
  if (!eyes.length || reduceMotion) return;
  eyes.forEach((svg, n) => {
    svg.style.setProperty('--blink-delay', `${(-(n * 3.7) % 11).toFixed(2)}s`);
    svg.style.setProperty('--blink-dur', `${(10 + (n % 4) * 1.5).toFixed(2)}s`);
  });
  const visible = new Set();
  const eio = new IntersectionObserver((entries) => {
    entries.forEach((en) => (en.isIntersecting ? visible.add(en.target) : visible.delete(en.target)));
  });
  eyes.forEach((e) => eio.observe(e));
  const look = (svg, x, y) => $$('.pupil', svg).forEach((p) => { p.style.transform = `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px)`; });
  let px = 0, py = 0, pending = false, lastMove = -1e9;
  // Bez myši (nebo na mobilu) se kočička sama rozhlíží: krátký pohled jinam, pak zase dopředu
  const idle = new WeakMap();
  setInterval(() => {
    if (document.hidden || performance.now() - lastMove < 2500) return;
    const now = performance.now();
    visible.forEach((svg) => {
      const next = idle.get(svg) || 0;
      if (now < next) return;
      const center = Math.random() < 0.3;
      const a = Math.random() * Math.PI * 2, d = 0.45 + Math.random() * 0.55;
      look(svg, center ? 0 : Math.cos(a) * 5 * d, center ? 0 : Math.sin(a) * 3.5 * d);
      idle.set(svg, now + 900 + Math.random() * 2200);
    });
  }, 250);
  if (!finePointer) return;
  // Myš: oči sledují kurzor
  const update = () => {
    pending = false;
    visible.forEach((svg) => {
      $$('.pupil', svg).forEach((p) => {
        const r = p.getBoundingClientRect();
        const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        const a = Math.atan2(py - cy, px - cx);
        const d = Math.min(1, Math.hypot(px - cx, py - cy) / 300);
        p.style.transform = `translate(${(Math.cos(a) * 5 * d).toFixed(2)}px, ${(Math.sin(a) * 3.5 * d).toFixed(2)}px)`;
      });
    });
  };
  window.addEventListener('pointermove', (e) => {
    px = e.clientX; py = e.clientY; lastMove = performance.now();
    if (!pending && visible.size) { pending = true; requestAnimationFrame(update); }
  }, { passive: true });
})();

// ---------- Ukazatel dočtení stránky ----------
(() => {
  const bar = document.querySelector('.read-progress');
  if (!bar) return;
  let pending = false;
  const update = () => {
    pending = false;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    bar.style.setProperty('--read', p.toFixed(4));
  };
  const req = () => { if (!pending) { pending = true; requestAnimationFrame(update); } };
  window.addEventListener('scroll', req, { passive: true });
  window.addEventListener('resize', req, { passive: true });
  update();
})();
