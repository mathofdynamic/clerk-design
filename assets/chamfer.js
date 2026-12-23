/* chamfer.js - small runtime for the "Chamfer" direction. No dependencies.
   - fills <svg data-i="name"> with line icons
   - adds the 45-degree join to every .rise and .dip section
   - draws embossed background art in <div class="traces" data-traces="circuit|plan|contour" data-seed="3">
   - tab groups ([role=tablist] with [data-panel] ids), marquee duplication, plan period switch */
(() => {
  const NS = 'http://www.w3.org/2000/svg';
  const I = {
    lock: 'M4.5 7V5a3.5 3.5 0 0 1 7 0v2M3.5 7h9v6.5h-9z', shield: 'M8 1.8 13 3.6v4c0 3.2-2 5.4-5 6.6-3-1.2-5-3.4-5-6.6v-4zM5.8 8l1.6 1.6L10.4 6.6', check: 'm3 8.5 3.2 3.2L13 4.8',
    bolt: 'M9 1.8 3.8 9H8l-1 5.2L12.2 7H8z', clock: 'M8 14A6 6 0 1 0 8 2a6 6 0 0 0 0 12zM8 4.8V8l2.2 1.4', calendar: 'M2.8 3.8h10.4v9.4H2.8zM2.8 6.8h10.4M5.4 2.2v3M10.6 2.2v3', user: 'M8 7.6a2.6 2.6 0 1 0 0-5.2 2.6 2.6 0 0 0 0 5.2zM3 13.6c.5-2.6 2.5-3.8 5-3.8s4.500 1.200 5 3.800',
    users: 'M6 7.400a2.300 2.300 0 1 0 0-4.600 2.300 2.300 0 0 0 0 4.600zM1.800 13c.4-2.300 2-3.400 4.200-3.400s3.800 1.100 4.200 3.400M10.400 3a2.200 2.200 0 0 1 0 4.200M11.800 9.900c1.400.4 2.200 1.500 2.400 3.100', chart: 'M2.500 13.500h11M4.500 11V7.500M8 11V3.500M11.500 11V6', trend: 'm2 11 3.500-4 3 2.500L14 4M10.500 4H14v3.500',
    home: 'M2.500 7.200 8 2.500l5.500 4.700v6.300h-11zM6.500 13.500V9.500h3v4', box: 'M8 1.800 13.500 5v6L8 14.200 2.500 11V5zM2.500 5 8 8.200 13.500 5M8 8.200v6', layers: 'M8 2 14 5.200 8 8.400 2 5.200zM2.500 8.300 8 11.200l5.500-2.900M2.500 11 8 13.900 13.500 11', map: 'M8 14c3-3.200 4.500-5.500 4.500-7.500a4.500 4.500 0 0 0-9 0C3.500 8.500 5 10.800 8 14zM8 8a1.500 1.500 0 1 0 0-3 1.500 1.500 0 0 0 0 3z',
    mail: 'M2.200 3.800h11.600v8.400H2.200zM2.500 4.200 8 8.600l5.500-4.400', phone: 'M4.500 1.800h7v12.400h-7zM7 12.200h2', chat: 'M2.200 3h11.600v7.800H7L4.200 13.400v-2.600h-2z', card: 'M1.800 3.800h12.400v8.400H1.800zM1.800 6.600h12.400M4 10h2.500', doc: 'M4 1.800h5.500L12.500 5v9.200H4zM9.200 1.800V5.200h3.300M6 8h4.500M6 10.600h4.500',
    heart: 'M8 13.300C4.500 10.700 2.200 8.700 2.200 6.200A3 3 0 0 1 8 4.900a3 3 0 0 1 5.800 1.300c0 2.500-2.300 4.500-5.800 7.100z', leaf: 'M3 13c0-6 3.500-9.500 10-10 .3 6.500-2.800 10-8 9.500M3 13.500 8.500 7.500', sun: 'M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8 1.500V3M8 13v1.500M1.500 8H3M13 8h1.500M3.400 3.400l1 1M11.600 11.600l1 1M3.400 12.600l1-1M11.600 4.400l1-1', drop: 'M8 1.800c2.800 3.300 4.200 5.500 4.200 7.500a4.200 4.200 0 0 1-8.400 0c0-2 1.400-4.200 4.200-7.500z',
    wrench: 'M13.500 4.500a3.500 3.500 0 0 1-4.700 4L4.500 13.200 2.800 11.500 7.500 7.200a3.500 3.500 0 0 1 4-4.700L9.500 4.500l2 2z', gear: 'M8 10.200a2.200 2.200 0 1 0 0-4.400 2.200 2.200 0 0 0 0 4.400zM8 1.800v2M8 12.200v2M1.800 8h2M12.200 8h2M3.600 3.600 5 5M11 11l1.400 1.400M3.600 12.400 5 11M11 5l1.400-1.400', truck: 'M1.500 4h8v7h-8zM9.500 6.500h3l2 2.300V11h-5M4.500 13a1.500 1.500 0 1 0 0-3 1.500 1.500 0 0 0 0 3zM11.500 13a1.500 1.500 0 1 0 0-3 1.500 1.500 0 0 0 0 3z',
    star: 'm8 2 1.800 3.800 4.200.5-3.100 2.900.8 4.100L8 11.300l-3.700 2 .8-4.100L2 6.300l4.200-.5z', spark: 'M7 2.500c.4 3.400 1.600 4.600 5 5-3.400.4-4.600 1.600-5 5-.4-3.400-1.600-4.600-5-5 3.400-.4 4.600-1.600 5-5zM12.500 1.800v3M11 3.300h3', bell: 'M4 11V7a4 4 0 0 1 8 0v4l1.200 1.200H2.800zM6.500 14h3', scan: 'M2.500 5.500v-3h3M10.500 2.500h3v3M13.500 10.500v3h-3M5.500 13.500h-3v-3M5 8h6',
    link: 'M6.500 9.500l3-3M7 4.500l1.200-1.200a3 3 0 0 1 4.300 4.300L11.300 8.800M9 11.500l-1.200 1.200a3 3 0 0 1-4.300-4.300L4.700 7.200', cup: 'M3 5.500h8v4.300a3.200 3.200 0 0 1-3.200 3.200H6.200A3.200 3.200 0 0 1 3 9.800zM11 6.500h1.200a1.700 1.700 0 0 1 0 3.500H11M5.500 3.500v-1M8.500 3.500v-1', book: 'M8 4C6.500 2.900 4.500 2.700 2.200 2.900v9.500c2.300-.2 4.300 0 5.800 1.100 1.500-1.100 3.500-1.300 5.800-1.100V2.900C11.500 2.700 9.500 2.900 8 4zM8 4v9.500', plus: 'M8 3.200v9.600M3.200 8h9.600',
    building: 'M3 14V2.500h6.500V14M9.500 6h3.500v8M1.800 14h12.400M5.200 5.200h2M5.200 8h2M5.200 10.800h2', target: 'M8 14A6 6 0 1 0 8 2a6 6 0 0 0 0 12zM8 10.800a2.800 2.800 0 1 0 0-5.600 2.800 2.800 0 0 0 0 5.600z', copy: 'M5.500 5.500h8v8h-8zM10.500 5.500v-3h-8v8h3', search: 'M7 11.500a4.500 4.500 0 1 0 0-9 4.500 4.500 0 0 0 0 9zM10.300 10.300l3.400 3.400', pin: 'M8 9.500V14M5 2.500h6l-1 4 2 3H4l2-3z', term: 'M2.200 3h11.600v10H2.200zM4.800 6l2 2-2 2M8.500 10H11',
    play: 'M5 3.200 12.500 8 5 12.800z', wave: 'M1.800 8h2l1.700-4.500L8.500 12.500 10.500 8h3.700', cube: 'M3 5.500 8 3l5 2.500v5L8 13l-5-2.500zM8 8v5M3 5.500 8 8l5-2.500', cloud: 'M4.800 12.500a3 3 0 0 1-.3-6 3.800 3.800 0 0 1 7.300.8 2.600 2.600 0 0 1-.3 5.200z', grid: 'M2.500 2.500h4.500v4.500H2.500zM9 2.500h4.500v4.500H9zM2.500 9h4.500v4.500H2.500zM9 9h4.500v4.500H9z', printer: 'M4.500 6V2.500h7V6M4.500 11.500h-2V6h11v5.500h-2M4.500 9.500h7v4h-7z', camera: 'M2 5h2.800L6 3.200h4L11.200 5H14v7.800H2zM8 11a2.300 2.300 0 1 0 0-4.600A2.300 2.300 0 0 0 8 11z', mic: 'M8 9.800a2 2 0 0 0 2-2v-4a2 2 0 0 0-4 0v4a2 2 0 0 0 2 2zM4 7.800a4 4 0 0 0 8 0M8 11.800V14', paw: 'M8 13c-1.800 0-3.500.6-3.500-1.200C4.500 9.800 6.300 8 8 8s3.500 1.800 3.500 3.800c0 1.800-1.700 1.200-3.500 1.200zM3.300 8.200V7.400M5.900 5.200V4M10.100 5.200V4M12.700 8.200V7.400', food: 'M4 2v4a1.500 1.500 0 0 0 3 0V2M5.500 7.500V14M11 14V2c-2 1.500-2 6.500 0 7.500', finger: 'M4 8.500a4 4 0 0 1 8 0c0 1.700-.2 3-.6 4.500M6 8.500a2 2 0 0 1 4 0c0 2-.3 3.700-1 5.300M8 8.300c0 2.300-.5 4.200-1.500 5.700M4 11c0 .8-.2 1.500-.5 2.200M2.800 5.500a6.200 6.200 0 0 1 10.400 0', print: 'M4 8.500a4 4 0 0 1 8 0c0 1.700-.2 3-.6 4.500M6 8.500a2 2 0 0 1 4 0c0 2-.3 3.700-1 5.300M8 8.300c0 2.300-.5 4.200-1.500 5.700M4 11c0 .8-.2 1.500-.5 2.200M2.800 5.500a6.200 6.200 0 0 1 10.400 0'
  };
  document.querySelectorAll('svg[data-i]').forEach(s => {
    s.setAttribute('viewBox', '0 0 16 16'); s.setAttribute('fill', 'none'); s.setAttribute('stroke', 'currentColor'); s.setAttribute('stroke-linejoin', 'round'); s.setAttribute('stroke-linecap', 'round'); s.setAttribute('aria-hidden', 'true');
    if (!s.style.strokeWidth && !s.closest('.dial, .logos')) s.setAttribute('stroke-width', '1.25');
    if (s.closest('.logos')) s.setAttribute('stroke-width', '.45');
    const p = document.createElementNS(NS, 'path'); p.setAttribute('d', I[s.dataset.i] || I.box); s.append(p);
  });

  /* drawn portraits: <span class="av" data-face="1..12"></span>; swap for real photos when you have them.
     Hair: 3 6 9 12 short, 1 4 7 10 long, 2 5 8 11 cropped. Skin and shirt change with the number; look at the result. */
  document.querySelectorAll('[data-face]').forEach(el => {
    const n = +el.dataset.face || 1, sk = ['#f0c9a8', '#8d5a3b', '#d9a279', '#5f3b28', '#e8b992', '#b97a52'][n % 6], hr = ['#2b211d', '#15110f', '#6b4128', '#1d1816', '#a8794a', '#c9c4bd'][(n * 5) % 6], w = n % 3, sh = ['#33343c', '#f3f3f5', 'var(--accent)', '#7b8794'][n % 4];
    const hair = [`<path d="M14 21c-1-9 4-13 10-13s11 4 10 13c-1-5-3-7-5-8-4 2-9 2-12 1-2 2-3 4-3 7z"/>`, `<path d="M13 32c-3-14 1-24 11-24s14 10 11 24l-3-2V19c-3 0-9-1-12-4-1 3-3 4-4 5v10z"/>`, `<path d="M15 19c-1-8 4-11 9-11s10 3 9 11l-1-3c-4-2-12-2-16 0z"/>`][w];
    el.innerHTML = `<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="${sh}" d="M4 50c1-11 8-15 20-15s19 4 20 15z"/><path fill="${sk}" d="M19.500 28h9v8c-2 3-7 3-9 0z"/><path fill="#000" opacity=".12" d="M19.500 31c3 3 6 3 9 0v3c-3 2-6 2-9 0z"/><ellipse cx="24" cy="21.500" rx="8" ry="10" fill="${sk}"/><g fill="${hr}">${hair}</g><path d="M20.600 26c2 1.800 4.800 1.800 6.800 0" fill="none" stroke="#000" stroke-opacity=".35" stroke-linecap="round"/><g fill="#1b1512"><circle cx="20.800" cy="21.500" r=".9"/><circle cx="27.200" cy="21.500" r=".9"/></g></svg>`;
  });

  /* 45-degree joins */
  const L = '<svg viewBox="0 0 64 45"><path d="', R = L;
  const riseL = 'M64 0h-6.700a8 8 0 0 0-5.600 2.300L12.300 41.700A8 8 0 0 1 6.700 44H0v1h64z', riseR = 'M0 0h6.700a8 8 0 0 1 5.600 2.300l39.400 39.400A8 8 0 0 0 57.300 44H64v1H0z';
  const dipL = 'M64 45h-6.700a8 8 0 0 1-5.600-2.300L12.300 3.300A8 8 0 0 0 6.700 1H0V0h64z', dipR = 'M0 45h6.700a8 8 0 0 0 5.600-2.300L51.700 3.300A8 8 0 0 1 57.300 1H64V0H0z';
  document.querySelectorAll('.rise, .dip').forEach(s => {
    const up = s.classList.contains('rise'), d = document.createElement('div'); d.className = 'cut'; d.setAttribute('aria-hidden', 'true');
    d.innerHTML = `<i></i>${L}${up ? riseL : dipL}"/></svg><b></b>${R}${up ? riseR : dipR}"/></svg><i></i>`;
    if (!up) { const prev = s.previousElementSibling; if (prev) { const c = getComputedStyle(prev).getPropertyValue('--bg').trim(); if (c) s.style.setProperty('--above', c); } }
    s.prepend(d);
  });

  /* Embossed background art: symmetrical, low contrast, clear of the headline. */
  const rnd = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const GEN = {
    circuit(r) { // big chamfered plates at the edges, fine runs between, chips and dotted pulses; the middle stays clear
      const p = ['M62 88a8 8 0 0 1 8-8H157V262L112 328H70a8 8 0 0 1-8-8z', 'M157 206H226M157 150H128V80M157 250 250 148V60', 'M20 222H62M20 222V352a4 4 0 0 0 4 4H188V312H274', 'M0 181H20M0 436H112V400', 'M190 252a8 8 0 0 1 8-8h52V148H363V131M190 252V461a8 8 0 0 0 8 8H242L274 432V230L300 204H363', 'M154 376V434L240 520H360L396 480V362H274', 'M396 420 440 380V330M360 520H480M480 553V521', 'M86 563H230L270 593H440L480 553H654V660', 'M320 300V240L356 204M309 204V360M363 131H440L470 112H502V60', 'M502 60V100a12 12 0 0 0 12 12h24V0M560 0V40', 'M606 0V60M0 600H120L150 563', 'M178 80V140M196 80V140M214 80V140M330 440H440M330 452H440M330 464H430', 'M414 210H560L600 250H720M480 380H606V440H692V521M396 300H470L510 340H640V420M560 480V521H720M654 60V150L614 190'];
      const n = [[606, 440, 's'], [480, 380, 'p'], [692, 521, 'p'], [510, 340, 'p'], [560, 480, 's'], [363, 131, 'd'], [250, 148, 's'], [120, 196, 'v'], [152, 236, 'v'], [206, 353, 'v'], [274, 313, 's'], [157, 150, 's'], [396, 476, 'd'], [20, 286, 's'], [233, 563, 's'], [166, 610, 'c'], [112, 436, 'c'], [502, 166, 'c'], [440, 380, 'p'], [309, 204, 'p'], [309, 360, 'p'], [480, 553, 'p'], [360, 520, 'S'], [440, 593, 's'], [541, 633, 'd'], [320, 300, 'p']];
      return [p, n, 'M309 345v-60M334 131h-60M250 170v60M300 593h90M396 440v-60'];
    },
    plan(r) { // floor plan: rooms, door swings, dimension ticks
      const p = ['M0 90H250V300H0M250 180H330M250 90V40H520V160M400 40V120', 'M330 180V420H120V520H0M330 300H250M120 420V360', 'M330 420H470V560H300V660M470 480H560V620H470', 'M520 160H600V90H720M600 160V210', 'M250 210A40 40 0 0 1 290 180M330 340A40 40 0 0 1 370 380M470 520A34 34 0 0 0 504 554M520 110A40 40 0 0 1 560 160', 'M60 330H210M60 324V336M210 324V336M360 600H440M360 594V606M440 594V606'];
      return [p, [[250, 90, 's'], [330, 180, 's'], [330, 420, 'S'], [470, 480, 's'], [120, 420, 's'], [520, 160, 'S'], [600, 90, 'd'], [60, 200, 'v'], [180, 470, 'd'], [410, 350, 'd'], [560, 620, 's']]];
    },
    contour(r) { // topographic rings, for food, health, outdoors
      const p = [], blob = (cx, cy, R, k) => { const pts = []; for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283, q = R * (1 + .17 * Math.sin(a * 2 + k) + .1 * Math.cos(a * 3 + k * 2)); pts.push([cx + q * 1.25 * Math.cos(a), cy + q * Math.sin(a)]); } let d = ''; for (let i = 0; i < 9; i++) { const a = pts[i], b = pts[(i + 1) % 9], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; d += i ? `Q${a} ${m}` : `M${m}`; } return d + `Q${pts[0]} ${[(pts[0][0] + pts[1][0]) / 2, (pts[0][1] + pts[1][1]) / 2]}`; };
      const k = r() * 6; for (let i = 1; i < 8; i++) p.push(blob(170, 330, i * 44, k + i * .1)); for (let i = 1; i < 5; i++) p.push(blob(560, 60, i * 36, k + 2 + i * .1), blob(520, 600, i * 34, k + 4));
      return [p, [[170, 330, 'd'], [560, 60, 'p'], [520, 600, 'p'], [330, 180, 's'], [60, 540, 's']]];
    }
  };
  document.querySelectorAll('[data-traces]').forEach(el => {
    let [paths, nodes, pulse] = (GEN[el.dataset.traces] || GEN.circuit)(rnd(+el.dataset.seed || 7));
    const dark = !!el.closest('.dark') && el.dataset.traces !== 'plan', keep = dark ? nodes.filter((_, i) => i % 5 < 2) : nodes;
    const pick = v => getComputedStyle(el).getPropertyValue(v).trim(), a = pick('--emboss-a'), b = pick('--emboss-b'), c1 = pick('--chip-a'), c2 = pick('--chip-b');
    const id = 'ch' + Math.random().toString(36).slice(2, 7), g = [];
    if (dark && pulse) paths = [paths[2], paths[3], paths[4], paths[6], paths[12]];
    const d = paths.join('');
    g.push(`<path d="${d}" fill="none" stroke="${b}" transform="translate(1 1)"/><path d="${d}" fill="none" stroke="${a}"/>`);
    if (pulse && !dark) g.push(`<path d="${pulse}" fill="none" stroke="var(--accent)" stroke-opacity=".4" stroke-dasharray="1.5 3"/>`);
    const rect = (x, y, w, h, q) => `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${q}" fill="url(#${id})" stroke="${a}" filter="url(#${id}s)"/>`;
    if (dark && pulse) g.push(`<path d="M62 88a8 8 0 0 1 8-8H157V262L112 328H70a8 8 0 0 1-8-8z" fill="#0d0d10" stroke="${a}" stroke-width="2"/><path d="M20 222V352a4 4 0 0 0 4 4H188V312H274V148H363" fill="none" stroke="${a}" stroke-width="1.5"/>`);
    keep.forEach(([x, y, t]) => {
      if (t === 'p') g.push(`<circle cx="${x}" cy="${y}" r="2" fill="${a}"/>`);
      else if (t === 'd') g.push(`<circle cx="${x}" cy="${y}" r="7" fill="url(#${id})" stroke="${a}" filter="url(#${id}s)"/><rect x="${x - 2.500}" y="${y - 2.500}" width="5" height="5" transform="rotate(45 ${x} ${y})" fill="${a}"/>`);
      else if (t === 's') g.push(rect(x, y, 12, 12, 3) + rect(x, y, 6, 6, 1.500)); else if (t === 'S') g.push(rect(x, y, 18, 18, 3));
      else if (t === 'v') g.push(rect(x, y, 16, 30, 3) + rect(x, y, 8, 18, 1)); else if (t === 'C') g.push(rect(x, y, 24, 24, 4) + `<path d="M${x - 7} ${y - 5}h14M${x - 7} ${y + 5}h14" stroke="${a}" stroke-dasharray="1.500 3"/>`);
      else g.push(rect(x, y, 26, 14, 2) + `<path d="M${x - 9} ${y - 10}v3m6-3v3m6-3v3m6-3v3M${x - 9} ${y + 7}v3m6-3v3m6-3v3m6-3v3" stroke="${a}"/>`);
    });
    const half = g.join('');
    el.innerHTML = `<svg viewBox="0 0 1440 660" aria-hidden="true"><defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient><filter id="${id}s" x="-50%" y="-50%" width="200%" height="220%"><feDropShadow dy="2" stdDeviation="1.8" flood-color="#131316" flood-opacity=".08"/></filter><radialGradient id="${id}m" cx=".5" cy=".42" r=".62"><stop offset=".55" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><mask id="${id}k"><rect width="1440" height="660" fill="url(#${id}m)"/></mask></defs><g mask="url(#${id}k)"><g>${half}</g><g transform="translate(1440) scale(-1 1)">${half}</g></g></svg>`;
  });

  /* tabs */
  document.querySelectorAll('[role=tablist]').forEach(tl => {
    const tabs = [...tl.querySelectorAll('[role=tab]')];
    const go = t => { tabs.forEach(x => { const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; const p = x.dataset.panel && document.getElementById(x.dataset.panel); if (p) p.hidden = !on; }); };
    tabs.forEach((t, i) => { t.addEventListener('click', () => go(t)); t.addEventListener('keydown', e => { const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (k) { const n = tabs[(i + k + tabs.length) % tabs.length]; go(n); n.focus(); } }); });
  });
  document.querySelectorAll('.marquee > div').forEach(r => { r.append(...[...r.children].map(c => { const k = c.cloneNode(true); k.setAttribute('aria-hidden', 'true'); return k; })); while (r.scrollWidth < 2400 && r.children.length < 60) r.append(...[...r.children].map(c => c.cloneNode(true))); });
  /* step lists: <ul class="acc"><li class="on" data-panel="id">Title<div class="txt">...</div></li>; click or Enter opens one */
  document.querySelectorAll('.acc').forEach(l => {
    const it = [...l.children]; if (!it.some((x, i) => i && x.querySelector('.txt'))) return;
    const go = x => it.forEach(y => { const on = y === x; y.classList.toggle('on', on); y.setAttribute('aria-expanded', on); y.querySelectorAll('.txt, .more').forEach(e => { e.hidden = !on; e.style.display = on ? '' : 'none'; }); const p = y.dataset.panel && document.getElementById(y.dataset.panel); if (p) p.hidden = !on; });
    it.forEach(x => { x.tabIndex = 0; x.setAttribute('role', 'button'); x.style.cursor = 'pointer'; x.addEventListener('click', e => { if (!e.target.closest('a')) go(x); }); x.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target === x) go(x); }); });
    go(it.find(x => x.classList.contains('on')) || it[0]);
  });
  /* icon lists that swap a picture: <ul class="picks"><li class="on" data-panel="id">; without data-panel it is a plain list */
  document.querySelectorAll('.picks').forEach(l => {
    const it = [...l.children].filter(x => x.dataset.panel); if (!it.length) return;
    const go = x => it.forEach(y => { const on = y === x; y.classList.toggle('on', on); y.setAttribute('aria-pressed', on); const p = document.getElementById(y.dataset.panel); if (p) p.hidden = !on; });
    it.forEach(x => { x.tabIndex = 0; x.setAttribute('role', 'button'); x.addEventListener('click', () => go(x)); x.addEventListener('keydown', e => { if (e.key === 'Enter') go(x); }); }); go(it.find(x => x.classList.contains('on')) || it[0]);
  });
  /* phone menu: built from the nav links */
  document.querySelectorAll('.nav .menu').forEach(m => {
    const n = m.closest('.nav'), d = document.createElement('div'); d.className = 'sheet'; n.querySelectorAll('nav a').forEach(a => { const c = a.cloneNode(true); c.className = ''; d.append(c); }); n.append(d);
    m.setAttribute('role', 'button'); m.setAttribute('aria-expanded', 'false'); m.addEventListener('click', e => { e.preventDefault(); m.setAttribute('aria-expanded', d.classList.toggle('open')); }); d.addEventListener('click', () => d.classList.remove('open'));
  });
  /* billing period: <div class="switch" data-price="id" data-a="$24" data-b="$20" data-note="idOfLine" data-na="per month" data-nb="per month, billed yearly"> with two buttons */
  document.querySelectorAll('.switch').forEach(s => { const b = [...s.querySelectorAll('button')]; b.forEach(y => y.setAttribute('aria-pressed', y.classList.contains('on'))); b.forEach((x, i) => x.addEventListener('click', () => { b.forEach(y => { y.classList.toggle('on', y === x); y.setAttribute('aria-pressed', y === x); }); const q = document.getElementById(s.dataset.note || ''); if (q) q.textContent = i ? s.dataset.nb : s.dataset.na; const p = document.getElementById(s.dataset.price || ''); if (p) p.textContent = i ? s.dataset.b : s.dataset.a; })); });
})();
