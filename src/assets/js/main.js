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
    d.addEventListener('mouseenter', () => { if (!hoverMq.matches) return; clearTimeout(timer); drops.forEach((o) => o !== d && o.removeAttribute('open')); d.open = true; });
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

  /* ---------- Reveal on scroll + trait bary ---------- */
  const revealEls = $$('.reveal, .traits');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px 6% 0px', threshold: 0 });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-in'));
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

// ---------- Plynulé rolování kolečkem myši (dotyk, klávesnice a posuvník zůstávají nativní) ----------
(() => {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
  const root = document.documentElement;
  const TAU = 110; // ms – časová konstanta dobíhání (nezávislá na obnovovací frekvenci)
  let target = window.scrollY, pos = window.scrollY, last = 0, running = false;
  const maxY = () => root.scrollHeight - window.innerHeight;
  const canScroll = (el, dy) => {
    for (; el && el !== document.body && el !== root; el = el.parentElement) {
      if (el.tagName === 'DIALOG' && el.open) return true;
      const st = getComputedStyle(el);
      if (/(auto|scroll)/.test(st.overflowY) && el.scrollHeight > el.clientHeight + 1) {
        if (dy < 0 ? el.scrollTop > 0 : el.scrollTop + el.clientHeight < el.scrollHeight - 1) return true;
      }
    }
    return false;
  };
  const isMouseWheel = (e) => e.deltaMode === 1 || (e.deltaMode === 0 && Math.abs(e.deltaY) >= 40 && Number.isInteger(e.deltaY) && e.deltaX === 0);
  const step = (now) => {
    const dt = Math.min(64, now - (last || now)); last = now;
    pos += (target - pos) * (1 - Math.exp(-dt / TAU));
    if (Math.abs(target - pos) < 0.5) pos = target;
    window.scrollTo({ top: pos, behavior: 'instant' });
    if (pos !== target) requestAnimationFrame(step); else { running = false; root.classList.remove('is-wheeling'); }
  };
  window.addEventListener('wheel', (e) => {
    if (mq.matches || !fine.matches || e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey || !isMouseWheel(e)) return;
    if (canScroll(e.target, e.deltaY)) return;
    e.preventDefault();
    if (!running) { pos = target = window.scrollY; }
    const d = e.deltaMode === 1 ? e.deltaY * 40 : e.deltaY;
    target = Math.max(0, Math.min(maxY(), target + d));
    if (!running) { running = true; last = 0; root.classList.add('is-wheeling'); requestAnimationFrame(step); }
  }, { passive: false });
  // jiné rolování (posuvník, klávesy, odkazy) přeruší dobíhání
  ['mousedown', 'keydown', 'touchstart'].forEach((ev) => window.addEventListener(ev, () => { if (running) target = pos = window.scrollY; }, { passive: true }));
})();
