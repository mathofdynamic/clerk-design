/* dash.js - runtime for dashboard mode. No dependencies. Everything is wired by attributes:
   svg[data-i=name]                line icon (add class "duo" for the large two-tone version)
   [data-go=id] / [data-view=id]   show a view; nav panels: [data-nav=id], buttons [data-open-nav=id]
   [role=tablist] > [data-panel=id]  tabs   .d-switch, .d-seg  toggles   [data-menu=id]  popover menu   [data-dialog=id]  dialog
   [data-copy="text"]  [data-toast="text"]  [data-dismiss]  [data-face=n]
   .d-table[data-table]            search, sort, filter, column toggles, paging, empty and loading states
   .d-chart[data-points]  .d-ticks[data-value]  .d-heat[data-year]  svg.d-spark[data-points] */
(() => {
  const I = {
    lock: 'M4.5 7V5a3.5 3.5 0 0 1 7 0v2M3.5 7h9v6.5h-9z', shield: 'M8 1.8 13 3.6v4c0 3.2-2 5.4-5 6.6-3-1.2-5-3.4-5-6.6v-4zM5.8 8l1.6 1.6L10.4 6.6', check: 'm3 8.5 3.2 3.2L13 4.8', bolt: 'M9 1.8 3.8 9H8l-1 5.2L12.2 7H8z',
    clock: 'M8 14A6 6 0 1 0 8 2a6 6 0 0 0 0 12zM8 4.8V8l2.2 1.4', calendar: 'M2.8 3.8h10.4v9.4H2.8zM2.8 6.8h10.4M5.4 2.2v3M10.6 2.2v3', user: 'M8 7.6a2.6 2.6 0 1 0 0-5.2 2.6 2.6 0 0 0 0 5.2zM3 13.6c.5-2.6 2.5-3.8 5-3.8s4.5 1.2 5 3.8', users: 'M6 7.4a2.3 2.3 0 1 0 0-4.6 2.3 2.3 0 0 0 0 4.6zM1.8 13c.4-2.3 2-3.4 4.2-3.4s3.8 1.1 4.2 3.4M10.4 3a2.2 2.2 0 0 1 0 4.2M11.8 9.9c1.4.4 2.2 1.5 2.4 3.1',
    chart: 'M2.5 13.5h11M4.5 11V7.5M8 11V3.5M11.5 11V6', trend: 'm2 11 3.5-4 3 2.5L14 4M10.5 4H14v3.5', home: 'M2.5 7.2 8 2.5l5.5 4.7v6.3h-11zM6.5 13.5V9.5h3v4', box: 'M8 1.8 13.5 5v6L8 14.2 2.5 11V5zM2.5 5 8 8.2 13.5 5M8 8.2v6',
    layers: 'M8 2 14 5.2 8 8.4 2 5.2zM2.5 8.3 8 11.2l5.5-2.9M2.5 11 8 13.9 13.5 11', map: 'M8 14c3-3.2 4.5-5.5 4.5-7.5a4.5 4.5 0 0 0-9 0C3.5 8.5 5 10.8 8 14zM8 8a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z', mail: 'M2.2 3.8h11.6v8.4H2.2zM2.5 4.2 8 8.6l5.5-4.4', phone: 'M4.5 1.8h7v12.4h-7zM7 12.2h2',
    chat: 'M2.2 3h11.6v7.8H7L4.2 13.4v-2.6h-2z', card: 'M1.8 3.8h12.4v8.4H1.8zM1.8 6.6h12.4M4 10h2.5', doc: 'M4 1.8h5.5L12.5 5v9.2H4zM9.2 1.8V5.2h3.3M6 8h4.5M6 10.6h4.5', heart: 'M8 13.3C4.5 10.7 2.2 8.7 2.2 6.2A3 3 0 0 1 8 4.9a3 3 0 0 1 5.8 1.3c0 2.5-2.3 4.5-5.8 7.1z',
    leaf: 'M3 13c0-6 3.5-9.5 10-10 .3 6.5-2.8 10-8 9.5M3 13.5 8.5 7.5', sun: 'M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8 1.5V3M8 13v1.5M1.5 8H3M13 8h1.5M3.4 3.4l1 1M11.6 11.6l1 1M3.4 12.6l1-1M11.6 4.4l1-1', drop: 'M8 1.8c2.8 3.3 4.2 5.5 4.2 7.5a4.2 4.2 0 0 1-8.4 0c0-2 1.4-4.2 4.2-7.5z', wrench: 'M13.5 4.5a3.5 3.5 0 0 1-4.7 4L4.5 13.2 2.8 11.5 7.5 7.2a3.5 3.5 0 0 1 4-4.7L9.5 4.5l2 2z',
    gear: 'M8 1.9 9.7 3.3l2.2-.2.7 2.1L14.2 6.6 13.6 8l.6 1.4-1.6 1.4-.7 2.1-2.2-.2L8 14.1l-1.7-1.4-2.2.2-.7-2.1L1.8 9.4 2.4 8l-.6-1.4 1.6-1.4.7-2.1 2.2.2zM8 9.3a1.3 1.3 0 1 0 0-2.6 1.3 1.3 0 0 0 0 2.6z', truck: 'M1.5 4h8v7h-8zM9.5 6.5h3l2 2.3V11h-5M4.5 13a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM11.5 13a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z', star: 'm8 2 1.8 3.8 4.2.5-3.1 2.9.8 4.1L8 11.3l-3.7 2 .8-4.1L2 6.3l4.2-.5z', spark: 'M7 2.5c.4 3.4 1.6 4.6 5 5-3.4.4-4.6 1.6-5 5-.4-3.4-1.6-4.6-5-5 3.4-.4 4.6-1.6 5-5zM12.5 1.8v3M11 3.3h3',
    bell: 'M4 11V7a4 4 0 0 1 8 0v4l1.2 1.2H2.8zM6.5 14h3', scan: 'M2.5 5.5v-3h3M10.5 2.5h3v3M13.5 10.5v3h-3M5.5 13.5h-3v-3M5 8h6', link: 'M6.5 9.5l3-3M7 4.5l1.2-1.2a3 3 0 0 1 4.3 4.3L11.3 8.8M9 11.5l-1.2 1.2a3 3 0 0 1-4.3-4.3L4.7 7.2', cup: 'M3 5.5h8v4.3a3.2 3.2 0 0 1-3.2 3.2H6.2A3.2 3.2 0 0 1 3 9.8zM11 6.5h1.2a1.7 1.7 0 0 1 0 3.5H11M5.5 3.5v-1M8.5 3.5v-1',
    book: 'M8 4C6.5 2.9 4.5 2.7 2.2 2.9v9.5c2.3-.2 4.3 0 5.8 1.1 1.5-1.1 3.5-1.3 5.8-1.1V2.9C11.5 2.7 9.5 2.9 8 4zM8 4v9.5', plus: 'M8 3.2v9.6M3.2 8h9.6', building: 'M3 14V2.5h6.5V14M9.5 6h3.5v8M1.8 14h12.4M5.2 5.2h2M5.2 8h2M5.2 10.8h2', target: 'M8 14A6 6 0 1 0 8 2a6 6 0 0 0 0 12zM8 10.8a2.8 2.8 0 1 0 0-5.6 2.8 2.8 0 0 0 0 5.6z',
    copy: 'M5.5 5.5h8v8h-8zM10.5 5.5v-3h-8v8h3', search: 'M7 11.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zM10.3 10.3l3.4 3.4', pin: 'M8 9.5V14M5 2.5h6l-1 4 2 3H4l2-3z', term: 'M2.2 3h11.6v10H2.2zM4.8 6l2 2-2 2M8.5 10H11',
    play: 'M5 3.2 12.5 8 5 12.8z', wave: 'M1.8 8h2l1.7-4.5L8.5 12.5 10.5 8h3.7', cube: 'M3 5.5 8 3l5 2.5v5L8 13l-5-2.5zM8 8v5M3 5.5 8 8l5-2.5', cloud: 'M4.8 12.5a3 3 0 0 1-.3-6 3.8 3.8 0 0 1 7.3.8 2.6 2.6 0 0 1-.3 5.2z',
    grid: 'M2.5 2.5h4.5v4.5H2.5zM9 2.5h4.5v4.5H9zM2.5 9h4.5v4.5H2.5zM9 9h4.5v4.5H9z', printer: 'M4.5 6V2.5h7V6M4.5 11.5h-2V6h11v5.5h-2M4.5 9.5h7v4h-7z', camera: 'M2 5h2.8L6 3.2h4L11.2 5H14v7.8H2zM8 11a2.3 2.3 0 1 0 0-4.6A2.3 2.3 0 0 0 8 11z', mic: 'M8 9.8a2 2 0 0 0 2-2v-4a2 2 0 0 0-4 0v4a2 2 0 0 0 2 2zM4 7.8a4 4 0 0 0 8 0M8 11.8V14',
    paw: 'M8 13c-1.8 0-3.5.6-3.5-1.2C4.5 9.8 6.3 8 8 8s3.5 1.8 3.5 3.8c0 1.8-1.7 1.2-3.5 1.2zM3.3 8.2V7.4M5.9 5.2V4M10.1 5.2V4M12.7 8.2V7.4', food: 'M4 2v4a1.5 1.5 0 0 0 3 0V2M5.5 7.5V14M11 14V2c-2 1.5-2 6.5 0 7.5', finger: 'M4 8.5a4 4 0 0 1 8 0c0 1.7-.2 3-.6 4.5M6 8.5a2 2 0 0 1 4 0c0 2-.3 3.7-1 5.3M8 8.3c0 2.3-.5 4.2-1.5 5.7M4 11c0 .8-.2 1.5-.5 2.2M2.8 5.5a6.2 6.2 0 0 1 10.4 0', print: 'M4 8.5a4 4 0 0 1 8 0c0 1.7-.2 3-.6 4.5M6 8.5a2 2 0 0 1 4 0c0 2-.3 3.7-1 5.3M8 8.3c0 2.3-.5 4.2-1.5 5.7M4 11c0 .8-.2 1.5-.5 2.2M2.8 5.5a6.2 6.2 0 0 1 10.4 0',
    down: 'm4.5 6.5 3.5 3.5 3.5-3.5', up: 'm4.5 9.5 3.5-3.5 3.5 3.5', right: 'm6.5 4.5 3.5 3.5-3.5 3.5', left: 'm9.5 4.5-3.5 3.5 3.5 3.5',
    first: 'M4 4.5v7M11 4.5 7.5 8l3.5 3.5', updown: 'm5 6 3-3 3 3M5 10l3 3 3-3', back: 'M13 8H3.5M7 4.5 3.5 8 7 11.5', go: 'M3 8h9.5M9 4.5 12.5 8 9 11.5',
    out: 'M5 11l6-6M6 5h5v5', x: 'm4.5 4.5 7 7M11.5 4.5l-7 7', more: 'M3.5 8h.01M8 8h.01M12.5 8h.01', minus: 'M3.5 8h9',
    filter: 'M3 3.5h10L9.5 8.5v4.5l-3-1V8.5z', sliders: 'M2.5 5h6M11.5 5h2M2.5 11h2M7.5 11h6M10 3.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM6 9.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z', menu: 'M2.5 5h11M2.5 11h11', clip: 'M5.5 3.5H4A1.5 1.5 0 0 0 2.5 5v7A1.5 1.5 0 0 0 4 13.5h8a1.5 1.5 0 0 0 1.5-1.5V5A1.5 1.5 0 0 0 12 3.5h-1.5M5.5 2.5h5v1.5a1.5 1.5 0 0 1-1.5 1.5H7A1.5 1.5 0 0 1 5.5 4z',
    upload: 'M8 10V3M5 5.5 8 2.5l3 3M2.5 10v2A1.5 1.5 0 0 0 4 13.5h8a1.5 1.5 0 0 0 1.5-1.5v-2', download: 'M8 2.5V9.5M5 7l3 3 3-3M2.5 10v2A1.5 1.5 0 0 0 4 13.5h8a1.5 1.5 0 0 0 1.5-1.5v-2', trash: 'M2.5 4.5h11M6 4.5v-2h4v2M4 4.5l.6 9h6.8l.6-9', edit: 'M10.5 3 13 5.5 5.5 13H3v-2.5zM9 4.5 11.5 7',
    eye: 'M1.8 8S4 3.8 8 3.8 14.2 8 14.2 8 12 12.2 8 12.2 1.8 8 1.8 8zM8 9.8a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6z', refresh: 'M13.5 3v3.5H10M13 8.5A5.2 5.2 0 1 1 11.8 4.5L13.5 6.5', info: 'M8 14A6 6 0 1 0 8 2a6 6 0 0 0 0 12zM8 7.5V11M8 5.2v.01', alert: 'M8 14A6 6 0 1 0 8 2a6 6 0 0 0 0 12zM8 5v3.5M8 10.8v.01',
    warn: 'M8 2.5 14 13H2zM8 6.5V9.5M8 11.2v.01', ok: 'M8 14A6 6 0 1 0 8 2a6 6 0 0 0 0 12zM5.5 8.3l1.7 1.7 3.3-3.7', ban: 'M8 14A6 6 0 1 0 8 2a6 6 0 0 0 0 12zM3.8 3.8l8.4 8.4', drag: 'M6 4h.01M10 4h.01M6 8h.01M10 8h.01M6 12h.01M10 12h.01',
    addc: 'M8 14A6 6 0 1 0 8 2a6 6 0 0 0 0 12zM8 5.5v5M5.5 8h5', dash: 'M3 3h10v10H3zM5.5 10.5v-2M8 10.5v-5M10.5 10.5V7', gauge: 'M8 14A6 6 0 1 0 8 2a6 6 0 0 0 0 12zM8 9.5 10.5 5.5M4.5 9A3.5 3.5 0 0 1 8 5', tag: 'M2.5 2.5h5.5l5.5 5.5-5.5 5.5L2.5 8zM5.5 5.5h.01',
    inbox: 'M2.5 9.5 4 3h8l1.5 6.5v3.5h-11zM2.5 9.5H6L7 11h2l1-1.5h3.5', flag: 'M3.5 14V2.5h8.5l-2 3 2 3H3.5', door: 'M9.5 8H2.5M5 5.5 2.5 8 5 10.5M7 2.5h6.5v11H7', key: 'M10 9.5a3.5 3.5 0 1 0-3.3-2.3L2.5 11.4v2.1h3v-1.7h1.7V10l1-1c.5.3 1.1.5 1.8.5zM10.7 5.3h.01',
    money: 'M11 4.5C10.5 3.5 9.5 3 8 3 6.2 3 5 3.9 5 5.3 5 8.5 11.2 7 11.2 10.5 11.2 12 9.9 13 8 13c-1.7 0-3-.8-3.3-2M8 1.5v13', scale: 'M8 2.5v11M4.5 13.5h7M3 4.5h10M3 4.5l-1.5 5h3zM13 4.5l-1.5 5h3z', globe: 'M8 14A6 6 0 1 0 8 2a6 6 0 0 0 0 12zM2 8h12M8 2c2 2 2.5 4 2.5 6s-.5 4-2.5 6c-2-2-2.5-4-2.5-6S6 4 8 2z', thermo: 'M6.5 9V3.5a1.5 1.5 0 0 1 3 0V9a3 3 0 1 1-3 0zM8 7v4',
    swap: 'M3 5.5h9M9.5 3 12 5.5 9.5 8M13 10.5H4M6.5 8 4 10.5 6.5 13'
  };
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], NS = 'http://www.w3.org/2000/svg';
  const icon = (n, c = '') => `<svg data-i="${n}" class="${c}" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${/duo/.test(c) ? '' : ` stroke-width="${/^(more|drag)$/.test(n) ? 2 : 1.5}"`}><path d="${I[n] || I.box}"/></svg>`;
  const draw = (r = document) => $$('svg[data-i]:empty', r).forEach(s => { const t = document.createElement('i'); t.innerHTML = icon(s.dataset.i, s.getAttribute('class') || ''); const n = t.firstChild; if (s.getAttribute('style')) n.setAttribute('style', s.getAttribute('style')); s.replaceWith(n); });
  draw();

  /* neutral person mark, light direction varies with the number */
  $$('[data-face]').forEach(e => { e.style.setProperty('--a', (+e.dataset.face * 67) % 360 + 'deg'); if (!e.children.length) e.innerHTML = '<svg class="face" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="18.5" r="7.8" fill="#fff"/><path d="M7 37c1.5-6.5 6.5-8.5 13-8.5S31.5 30.5 33 37c-3 3-8 4-13 4S10 40 7 37z" fill="#fff"/></svg>'; });

  /* navigation */
  const root = document.documentElement, phone = () => innerWidth <= 960;
  const nav = id => $$('[data-nav]').forEach(n => n.hidden = n.dataset.nav !== id);
  const side = on => { root.classList.toggle('side-open', on); $('.d-burger')?.setAttribute('aria-expanded', on); if (on) $('.d-side a, .d-side button')?.focus(); };
  const go = id => { if (!$(`[data-view="${id}"]`)) return; $$('[data-view]').forEach(v => v.hidden = v.dataset.view !== id); $$('[data-go]').forEach(a => a.closest('.d-nav') && (a.dataset.go === id ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'))); const n = $(`[data-nav] [data-go="${id}"]`); if (n) nav(n.closest('[data-nav]').dataset.nav); scrollTo(0, 0); };

  const toast = (t, i = 'ok') => { let b = $('.d-toasts'); if (!b) { b = document.createElement('div'); b.className = 'd-toasts'; b.setAttribute('role', 'status'); document.body.append(b); } const e = document.createElement('div'); e.className = 'd-toast'; e.innerHTML = icon(i); e.append(t); b.append(e); setTimeout(() => e.remove(), 3200); };

  /* menus */
  let open = null;
  const shut = back => { if (!open) return; open.m.hidden = true; open.b.setAttribute('aria-expanded', 'false'); if (back) open.b.focus(); open = null; };
  const menu = b => { const m = document.getElementById(b.dataset.menu); if (!m) return; const same = open && open.b === b; shut(); if (same) return;
    (b.closest('dialog') || document.body).append(m); m.hidden = false; const r = b.getBoundingClientRect(), w = m.offsetWidth, h = m.offsetHeight, inD = b.closest('dialog'); let x = r.left, y = r.bottom + 7;
    if (x + w > document.documentElement.clientWidth - 12) x = r.right - w; if (y + h > innerHeight - 8 && r.top > h + 8) y = r.top - h - 7; if (inD) m.style.position = 'fixed'; m.style.left = Math.max(8, x) + (inD ? 0 : scrollX) + 'px'; m.style.top = y + (inD ? 0 : scrollY) + 'px';
    b.setAttribute('aria-expanded', 'true'); open = { b, m }; $('button, a, input', m)?.focus({ preventScroll: true }); };
  $$('[data-menu]').forEach(b => { b.setAttribute('aria-haspopup', 'menu'); b.setAttribute('aria-expanded', 'false'); });

  document.addEventListener('click', e => {
    const t = e.target, at = s => t.closest(s); let b;
    if (open && !open.m.contains(t) && !at('[data-menu]')) shut();
    if (b = at('[data-menu]')) { e.preventDefault(); e.stopPropagation(); return menu(b); }
    if (open && open.m.contains(t) && at('button, a')) { const c = at('[role=menuitemradio]'); if (c) { $$('[role=menuitemradio]', open.m).forEach(o => o.setAttribute('aria-checked', o === c)); const l = $('[data-label]', open.b); if (l) l.textContent = c.textContent.trim(); } shut(true); }
    if (b = at('[data-copy]')) { navigator.clipboard?.writeText(b.dataset.copy).catch(() => {}); toast('Copied', 'clip'); }
    if (b = at('[data-toast]')) toast(b.dataset.toast);
    if (b = at('[data-dismiss]')) b.closest('.d-promo, .d-note, .d-card')?.remove();
    if (b = at('[data-dialog]')) { e.preventDefault(); document.getElementById(b.dataset.dialog)?.showModal(); }
    if (b = at('[data-close]')) b.closest('dialog')?.close();
    if (t.matches?.('dialog')) { const r = t.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) t.close(); }
    if (b = at('.d-burger')) side(true); if (at('.d-shade')) side(false);
    if (b = at('[data-open-nav]')) { nav(b.dataset.openNav); $(`[data-nav="${b.dataset.openNav}"]`)?.querySelector('a, button')?.focus({ preventScroll: true }); }
    if (b = at('[data-go]')) { e.preventDefault(); go(b.dataset.go); if (phone()) side(false); }
    if (b = at('.d-switch')) { const on = b.getAttribute('aria-checked') !== 'true'; b.setAttribute('aria-checked', on); const o = b.dataset.controls && document.getElementById(b.dataset.controls); if (o) o.hidden = !on; b.dispatchEvent(new Event('change', { bubbles: true })); }
    if (b = at('.d-seg button')) $$('button', b.parentNode).forEach(o => o.setAttribute('aria-pressed', o === b));
    if (b = at('tr[data-href]')) if (!at('a, button, input')) location.href = b.dataset.href;
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { if (open) { e.preventDefault(); return shut(true); } side(false); }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); const f = $('#find'); f ? (f.open || f.showModal()) : $('.d-toolbar input')?.focus(); }
    if (open && /^Arrow(Up|Down)$/.test(e.key)) { e.preventDefault(); const a = $$('button, a, input', open.m).filter(x => !x.disabled), i = a.indexOf(document.activeElement); a[(i + (e.key === 'ArrowDown' ? 1 : -1) + a.length) % a.length]?.focus(); }
    if (e.key === 'Enter' && e.target.matches?.('tr[data-href]')) location.href = e.target.dataset.href;
  });
  $$('tr[data-href]').forEach(r => r.tabIndex = 0);

  /* find dialog: filters its own links */
  $('#find input')?.addEventListener('input', e => { const q = e.target.value.toLowerCase(); let n = 0; $$('#find [data-find]').forEach(a => { a.hidden = !a.textContent.toLowerCase().includes(q); n += !a.hidden; }); const z = $('#find .none'); if (z) z.hidden = !!n; });

  /* tabs */
  $$('[role=tablist]').forEach(l => { const T = $$('[role=tab]', l), set = t => T.forEach(o => { const on = o === t; o.setAttribute('aria-selected', on); o.tabIndex = on ? 0 : -1; const p = document.getElementById(o.dataset.panel); if (p) p.hidden = !on; });
    T.forEach((t, i) => { t.addEventListener('click', () => set(t)); t.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { const n = T[(i + d + T.length) % T.length]; n.focus(); set(n); } }); }); set(T.find(t => t.getAttribute('aria-selected') === 'true') || T[0]); });

  /* tables */
  $$('.d-table[data-table]').forEach(tb => { const id = tb.id, body = tb.tBodies[0], rows = [...body.rows], one = s => $(`${s}[data-for="${id}"]`), search = one('input'), size = one('select'), pg = one('.d-pager'), H = [...tb.tHead.rows[0].cells]; let page = 0, filt = {};
    const empty = document.createElement('tbody'); empty.hidden = true; empty.innerHTML = `<tr><td colspan="${H.length}"><div class="d-empty"><span class="tile">${icon('search')}</span><h3>No matches</h3><p>Try a different word or clear the filters.</p><div class="d-btns"><button class="d-btn sm" type="button">Clear search</button></div></div></td></tr>`; tb.append(empty);
    const show = () => { const q = (search?.value || '').toLowerCase(), hit = rows.filter(r => r.textContent.toLowerCase().includes(q) && Object.entries(filt).every(([k, v]) => !v || r.dataset[k] === v)), n = +(size?.value || 0) || hit.length || 1, max = Math.max(0, Math.ceil(hit.length / n) - 1); page = Math.min(page, max); rows.forEach(r => r.hidden = true); hit.slice(page * n, page * n + n).forEach(r => { r.hidden = false; body.append(r); }); empty.hidden = !!hit.length; body.hidden = !hit.length;
      if (pg) { const tot = +pg.dataset.total && !q && !Object.values(filt).some(Boolean) ? +pg.dataset.total : hit.length, r = $('[data-range]', pg); if (r) r.textContent = hit.length ? `${page * n + 1}-${Math.min(hit.length, page * n + n)} of ${tot}` : '0 results'; const p = $('[data-page]', pg); if (p) p.textContent = page + 1; $$('[data-step]', pg).forEach(b => b.disabled = b.dataset.step === '1' ? page >= max : page === 0); } };
    search?.addEventListener('input', () => { page = 0; show(); }); size?.addEventListener('change', () => { page = 0; show(); }); $('button', empty).onclick = () => { if (search) search.value = ''; filt = {}; $$(`[data-filter][data-for="${id}"]`).forEach(b => b.setAttribute(b.matches('[aria-pressed]') ? 'aria-pressed' : 'aria-checked', b.matches('[aria-pressed]') ? 'false' : !b.dataset.value)); show(); };
    $$('[data-step]', pg || document.createElement('i')).forEach(b => b.onclick = () => { page = b.dataset.step === 'first' ? 0 : page + +b.dataset.step; show(); });
    $$(`[data-filter][data-for="${id}"]`).forEach(b => b.addEventListener('click', () => { const k = b.dataset.filter, on = b.matches('[aria-pressed]') ? b.getAttribute('aria-pressed') !== 'true' : true; if (b.matches('[aria-pressed]')) { $$(`[data-filter="${k}"][data-for="${id}"][aria-pressed]`).forEach(o => o.setAttribute('aria-pressed', o === b && on)); } filt[k] = on ? b.dataset.value || '' : ''; page = 0; show(); }));
    H.forEach((h, i) => { const b = $('button', h); if (!b) return; if (!$('svg', b)) b.insertAdjacentHTML('beforeend', icon('down')); b.onclick = () => { const d = h.getAttribute('aria-sort') === 'ascending' ? -1 : 1; H.forEach(o => o.removeAttribute('aria-sort')); h.setAttribute('aria-sort', d > 0 ? 'ascending' : 'descending'); const v = r => r.cells[i].dataset.v ?? r.cells[i].textContent.trim(); rows.sort((x, y) => d * v(x).localeCompare(v(y), undefined, { numeric: true })); show(); }; });
    $$(`input[data-col][data-for="${id}"]`).forEach(c => { const f = () => [...tb.rows].forEach(r => { if (r.cells[c.dataset.col] && r.cells.length > 1) r.cells[c.dataset.col].hidden = !c.checked; }); c.addEventListener('change', f); f(); });
    const load = one('[data-reload]'); load?.addEventListener('click', () => { const keep = body.innerHTML ? [...body.rows].filter(r => !r.hidden) : []; keep.forEach(r => r.hidden = true); const sk = document.createElement('tbody'); sk.setAttribute('aria-busy', 'true'); sk.innerHTML = keep.slice(0, 6).map(() => '<tr>' + H.map((h, i) => `<td${h.hidden ? ' hidden' : ''} class="${h.className}"><span class="d-skel" style="width:${[70, 45, 55, 40, 50][i % 5]}%"></span></td>`).join('') + '</tr>').join(''); body.after(sk); setTimeout(() => { sk.remove(); show(); }, 700); });
    show(); });

  /* forms: a save bar appears after the first change */
  $$('form[data-save]').forEach(f => { const bar = $('.d-save', f); let snap; const take = () => snap = $$('input, select, textarea, .d-switch', f).map(x => x.matches('.d-switch') ? x.getAttribute('aria-checked') : x.matches('[type=checkbox], [type=radio]') ? x.checked : x.value); take(); if (bar) bar.hidden = true;
    const dirty = () => bar && (bar.hidden = false); f.addEventListener('input', dirty); f.addEventListener('change', dirty); f.addEventListener('submit', e => { e.preventDefault(); const b = $('[type=submit]', f); b?.setAttribute('aria-busy', 'true'); setTimeout(() => { b?.removeAttribute('aria-busy'); take(); if (bar) bar.hidden = true; toast('Changes saved'); }, 600); });
    $('[data-reset]', f)?.addEventListener('click', () => { $$('input, select, textarea, .d-switch', f).forEach((x, i) => { if (x.matches('.d-switch')) { x.setAttribute('aria-checked', snap[i]); const o = x.dataset.controls && document.getElementById(x.dataset.controls); if (o) o.hidden = snap[i] !== 'true'; } else if (x.matches('[type=checkbox], [type=radio]')) x.checked = snap[i]; else x.value = snap[i]; }); bar.hidden = true; }); });
  $$('dialog form').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); f.closest('dialog').close(); toast(f.dataset.done || 'Done'); }));
  $$('[data-confirm]').forEach(i => { const b = i.closest('dialog').querySelector('.d-btn.danger'); b.disabled = true; i.addEventListener('input', () => b.disabled = i.value.trim() !== i.dataset.confirm); });

  /* charts */
  const nums = e => (e.dataset.points || '').split(',').filter(Boolean).map(Number); let uid = 0;
  $$('.d-chart').forEach(c => { const p = nums(c), L = (c.dataset.labels || '').split(','), u = 'dc' + ++uid, W = 600, H = parseFloat(getComputedStyle(c).getPropertyValue('--h')) || 176, max = Math.max(...p, 1) * 1.12, x = i => p.length > 1 ? i / (p.length - 1) * W : 0, y = v => H - v / max * H, unit = c.dataset.unit || '';
    const defs = `<defs><pattern id="${u}p" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="1.4" height="1.4" x="1" y="1" fill="${p.length ? 'color-mix(in oklab, var(--accent) 62%, #fff)' : 'var(--ink-4)'}"/></pattern><linearGradient id="${u}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="${p.length ? .55 : 0}"/><stop offset="1" stop-color="#fff"/></linearGradient><mask id="${u}m" maskUnits="userSpaceOnUse" x="0" y="0" width="4000" height="${H}"><rect width="4000" height="${H}" fill="url(#${u}g)"/></mask></defs>`;
    const paint = () => { const w = c.clientWidth || W, sx = v => v / W * w; let b;
      if (!p.length) b = `<rect y="${H * .25}" width="${w}" height="${H * .75}" fill="url(#${u}p)" mask="url(#${u}m)"/>`;
      else if (c.dataset.type === 'bar') { const g = w / p.length, bw = Math.min(28, g * .62); b = p.map((v, i) => `<rect x="${i * g + (g - bw) / 2}" y="${y(v)}" width="${bw}" height="${Math.max(1, H - y(v))}" rx="3" fill="${c.dataset.mark == i || c.dataset.mark == null ? 'var(--accent)' : '#dbdbe0'}"/>`).join(''); }
      else { const pts = p.map((v, i) => `${sx(x(i)).toFixed(1)} ${y(v).toFixed(1)}`).join('L'); b = `<path d="M0 ${H}L${pts}L${w} ${H}z" fill="url(#${u}p)" mask="url(#${u}m)"/><path d="M${pts}" fill="none" stroke="var(--accent)" stroke-width="1.5" stroke-linejoin="round"/><line class="g" y1="0" y2="${H}" stroke="var(--ink-4)" stroke-dasharray="2 3" opacity="0"/><circle class="h" r="3.5" fill="#fff" stroke="var(--accent)" stroke-width="1.5" opacity="0"/>`; }
      s.setAttribute('viewBox', `0 0 ${w} ${H}`); s.innerHTML = defs + b; };
    const s = document.createElementNS(NS, 'svg'); s.setAttribute('role', 'img'); s.setAttribute('aria-label', c.getAttribute('aria-label') || (p.length ? `From ${p[0]} to ${p.at(-1)}${unit}` : 'No data yet')); s.style.height = H + 'px'; c.prepend(s); if (L.length > 1) s.insertAdjacentHTML('afterend', `<div class="ax">${L.map(l => `<span>${l}</span>`).join('')}</div>`); paint(); new ResizeObserver(paint).observe(c);
    if (p.length) { const tip = document.createElement('div'); tip.className = 'd-tip'; c.append(tip); s.addEventListener('pointermove', e => { const r = s.getBoundingClientRect(), bar = c.dataset.type === 'bar', i = Math.max(0, Math.min(p.length - 1, bar ? Math.floor((e.clientX - r.left) / r.width * p.length) : Math.round((e.clientX - r.left) / r.width * (p.length - 1)))), X = bar ? (i + .5) * r.width / p.length : x(i) / W * r.width; tip.textContent = p[i].toLocaleString() + unit; tip.style.cssText = `left:${X}px;top:${y(p[i])}px;opacity:1`; const g = $('.g', s), h = $('.h', s); if (g) { g.setAttribute('x1', X); g.setAttribute('x2', X); g.setAttribute('opacity', 1); h.setAttribute('cx', X); h.setAttribute('cy', y(p[i])); h.setAttribute('opacity', 1); } }); s.addEventListener('pointerleave', () => { tip.style.opacity = 0; $$('.g, .h', s).forEach(o => o.setAttribute('opacity', 0)); }); } });
  $$('.d-ticks').forEach(t => { const n = 50, v = t.dataset.value === undefined || t.dataset.value === '' ? 0 : +t.dataset.value; t.innerHTML = Array.from({ length: n }, (_, i) => `<i${i < Math.round(v / 100 * n) ? ' class="on"' : ''}></i>`).join(''); });
  $$('svg.d-spark').forEach(s => { const p = nums(s), m = Math.max(...p, 0); s.setAttribute('viewBox', '0 0 96 24'); s.setAttribute('aria-hidden', 'true'); s.innerHTML = p.length > 1 && m ? `<path d="M${p.map((v, i) => `${(i / (p.length - 1) * 96).toFixed(1)} ${(22 - v / m * 19).toFixed(1)}`).join('L')}" fill="none" stroke="var(--accent)" stroke-width="1.5" stroke-linejoin="round"/>` : '<path d="M0 22H96" stroke="var(--ink-4)" stroke-width="1.5" stroke-dasharray="2 2"/>'; });
  /* year grid: data-days="YYYY-MM-DD:n,..." for real values, data-sample="seed" for made-up ones, nothing for empty */
  $$('.d-heat').forEach(h => { const Y = +h.dataset.year || new Date().getFullYear(), D = {}; (h.dataset.days || '').split(',').forEach(s => { const [d, n] = s.split(':'); if (d) D[d] = +n; }); let r = +h.dataset.sample || 0; const until = h.dataset.until || `${Y}-12-31`, rnd = () => (r = (r * 16807) % 2147483647) / 2147483647, wd = (h.dataset.weekdays || '').split('').map(Number), fill = ['#f3f3f4', ...[26, 48, 74, 100].map(k => `color-mix(in oklab, var(--accent) ${k}%, #fff)`)], first = new Date(Date.UTC(Y, 0, 1)).getUTCDay(); let o = '', months = '';
    for (let d = new Date(Date.UTC(Y, 0, 1)); d.getUTCFullYear() === Y; d.setUTCDate(d.getUTCDate() + 1)) { const k = d.toISOString().slice(0, 10), n = Math.floor((d - Date.UTC(Y, 0, 1)) / 864e5) + first, w = Math.floor(n / 7), g = d.getUTCDay(); let v = D[k] || 0; if (r) { const q = rnd(); v = k > until || (wd.length && !wd.includes(g)) ? 0 : q < .42 ? 0 : Math.ceil(q * 4 - 1.2); } o += `<rect x="${21 + w * 15.64}" y="${g * 15.6}" width="14" height="14" rx="4" fill="${fill[Math.max(0, Math.min(4, v))]}"/>`; if (d.getUTCDate() === 1) months += `<text x="${20 + (w + (g > 3 && w ? 1 : 0)) * 15.64}" y="128">${d.toLocaleString('en', { month: 'short', timeZone: 'UTC' })}</text>`; }
    h.innerHTML = `<svg viewBox="0 0 848 132" role="img" aria-label="${h.getAttribute('aria-label') || 'Activity by day, ' + Y}">${[...'SMTWTFS'].map((c, i) => `<text x="${c === 'M' || c === 'W' ? 2 : 4}" y="${i * 15.6 + 11}">${c}</text>`).join('')}${o}${months}</svg>`; if (h.scrollWidth > h.clientWidth) h.scrollLeft = Math.max(0, h.scrollWidth * (new Date(until + 'T00:00Z').getUTCMonth() / 12) - h.clientWidth / 2); });
  window.dash = { toast, go, icon };
})();
