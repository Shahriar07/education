/* Class 8 chapter 8 (রাসায়নিক বিক্রিয়া): 2D helpers shared by videos 1 to 3. Works in set ক and set খ (SETK of nerve85.js, the
   colour functions of grav87.js). Loaded after grav87.js and zones88.js.
   Colours (plan, rule 08 pattern 5): বিক্রিয়ক light blue 'b', উৎপাদ / বিক্রিয়াজাত light green 'g', যোজনী (the "hands") light pink 'p',
   তাপ ও শক্তি light red 'r', যৌগমূলক violet 'v', মৌল yellow 'y'. Every atom of a model carries its symbol (rule 08, pattern 10). */
const K88 = { re: 'b', pr: 'g', va: 'p', he: 'r', ra: 'v', el: 'y' };
/* own colour functions: grav87's map sends 'g' to red (its g was the acceleration), so chapter 8 reads the set's colours directly */
const C88 = k => k === 'w' ? INKG : (SETK ? KC1[k] : K2C[k].t);
const G88 = k => ({ g: '#7CE38B', b: '#7FD1FF', p: '#FF8FD0', r: '#FF6B5E', y: '#FFC83D', o: '#FFB070', v: '#B9A8FF', t: '#6FE0D2', w: '#ffffff' })[k] || k;
const cq8 = (s, k) => `<span style="color:${C88(k)};font-weight:700">${s}</span>`;
const TITLES88 = {
  1: '<b>প্রতীক, সংকেত</b>, যোজনী ও<br><b>রাসায়নিক সমীকরণ</b>',
  2: '<b>সংযোজন, দহন</b>, প্রতিস্থাপন ও<br><b>বিযোজন বিক্রিয়া</b>',
  3: '<b>শক্তির রূপান্তর</b>, প্রশমন,<br>শুষ্ক কোষ ও <b>তড়িৎবিশ্লেষণ</b>'
};
function titleCard88(t, title) {
  let s = bg2(), u = '';
  for (let i = 0; i < 16; i++) { const q = d => `${F(960 + 1500 * Math.cos((i * 22.5 + t * 3) * Math.PI / 180 + d))},${F(560 + 1500 * Math.sin((i * 22.5 + t * 3) * Math.PI / 180 + d))}`; s += `<polygon points="960,560 ${q(-0.05)} ${q(0.05)}" fill="${SETK ? '#ffffff' : '#e3d6b8'}" opacity="${SETK ? 0.035 : 0.35}"/>`; }
  const up = k => `opacity:${cl(k).toFixed(2)};transform:translateY(${F(30 * (1 - ease(cl(k))))}px)`;
  u += `<div class="abs trow" style="${up(pr(t, 0.3, 0.9))}"><span class="tchip">অষ্টম শ্রেণি</span><span class="tchip o">বিজ্ঞান</span><span class="tchip">অধ্যায় ৮: রাসায়নিক বিক্রিয়া</span></div>`;
  u += `<div class="abs title" style="${up(pr(t, 0.7, 1.4))};font-size:96px;top:250px">${title}</div>`;
  const lw = 1500 * ease(pr(t, 1.3, 2.3)); s += `<rect x="${F(960 - lw / 2)}" y="505" width="${F(lw)}" height="12" rx="6" fill="${SETK ? Y : '#3FB8A8'}"/>`;
  return { s, u };
}
/* the three cards of আজ যা জানব, one size (rule 07) */
function learn88(t, S, title, cs) {
  const r = titleCard88(t + 3, title);
  const up = k => `opacity:${cl(k).toFixed(2)};transform:translateY(${F(30 * (1 - ease(cl(k))))}px)`;
  let u = r.u + `<div class="abs learn" style="top:545px;${up(S.P(0, 0.1, 0.5))}">আজ যা জানব</div>`;
  u += `<div class="abs cards" style="top:630px">` + cs.map((c, i) => { const p = S.P(1 + i, 0, 0.3); return `<div class="card" style="height:290px;width:540px;opacity:${cl(p * 3).toFixed(2)};transform:scale(${back(p).toFixed(3)})"><div class="num">${BN(i + 1)}</div><div style="text-align:center;line-height:1.4">${c}</div></div>`; }).join('') + `</div>`;
  return { svg: r.s, ui: u, noChip: true };
}

/* ---------- formulas: H2O → H₂O (digits after a letter or a bracket are subscripts; ^2- a superscript charge) ---------- */
function fm8(s) {
  let out = '', i = 0;
  while (i < s.length) { const c = s[i];
    if (c === '^') { let j = i + 1, sup = ''; while (j < s.length && /[0-9+\-−]/.test(s[j])) { sup += s[j] === '-' ? '−' : s[j]; j++; } out += `<sup style="font-size:.6em;vertical-align:.55em;margin-left:2px">${sup}</sup>`; i = j; continue; }
    if (/[0-9]/.test(c) && i > 0 && /[A-Za-z)]/.test(s[i - 1])) { let j = i, d = ''; while (j < s.length && /[0-9]/.test(s[j])) { d += s[j]; j++; } out += `<sub style="font-size:.62em;vertical-align:-.28em">${d}</sub>`; i = j; continue; }
    out += c; i++; }
  return `<span style="font-family:'Hind Siliguri',Arial,sans-serif;white-space:nowrap">${out}</span>`;
}
/* atoms in a formula with its coefficient: '2H2O' → {H: 4, O: 2}; brackets are counted: 'Ca(OH)2' → {Ca 1, O 2, H 2} */
function atoms88(f) {
  const m = f.match(/^(\d*)(.*)$/), k = m[1] ? +m[1] : 1; const s = m[2].replace(/\^[0-9+\-−]+/g, '');
  const parse = (str) => { const c = {}; let i = 0;
    const add = (o, n) => Object.keys(o).forEach(e => c[e] = (c[e] || 0) + o[e] * n);
    while (i < str.length) {
      if (str[i] === '(') { let d = 1, j = i + 1; while (d) { if (str[j] === '(') d++; if (str[j] === ')') d--; j++; } const inner = parse(str.slice(i + 1, j - 1)); let n = ''; while (/[0-9]/.test(str[j] || '')) n += str[j++]; add(inner, n ? +n : 1); i = j; continue; }
      const e = str.slice(i).match(/^([A-Z][a-z]?)(\d*)/); if (!e) { i++; continue; } c[e[1]] = (c[e[1]] || 0) + (e[2] ? +e[2] : 1); i += e[0].length; }
    return c; };
  const c = parse(s); Object.keys(c).forEach(e => c[e] *= k); return c;
}
/* the count of each element on the two sides; throws if the equation is not balanced and must be (plan: the part will not run) */
function count88(lhs, rhs, must = true) {
  const sum = arr => arr.reduce((a, f) => { const c = atoms88(f); Object.keys(c).forEach(e => a[e] = (a[e] || 0) + c[e]); return a; }, {});
  const L = sum(lhs), R = sum(rhs), els = [...new Set([...Object.keys(L), ...Object.keys(R)])];
  const rows = els.map(e => ({ e, l: L[e] || 0, r: R[e] || 0, ok: (L[e] || 0) === (R[e] || 0) }));
  if (must && rows.some(r => !r.ok)) throw new Error('unbalanced equation: ' + lhs.join(' + ') + ' -> ' + rhs.join(' + '));
  return rows;
}
/* an equation on one line: terms = [[formula, key, p, b]] with '+', '→', '=' as plain items; size in px */
function eq88(x, w, y, terms, o = 1, size = 70) {
  return fline(x, w, y, terms.map(([f, k, p = 1, b = 1]) => {
    if (f === '+' || f === '→' || f === '=') return [`<span style="color:${INKG};padding:0 14px">${f}</span>`, p, b];
    if (f === '→h') return [`<span style="color:${INKG};padding:0 14px;position:relative;display:inline-block">→<span style="position:absolute;left:50%;top:-0.5em;transform:translateX(-50%);font-size:.55em;color:${C88('r')}">তাপ</span></span>`, p, b];
    if (f === '⇌') return [`<span style="color:${INKG};padding:0 14px">→</span>`, p, b];
    return [k ? cq8(fm8(f), k) : fm8(f), p, b]; }), o, size);
}
/* a table of the count: rows from count88; columns মৌল | বামে | ডানে | ✓/✗; x, y top left */
function countTab(x, y, rows, o = 1, p = 1, size = 50) {
  if (o <= 0) return { s: '', u: '' }; let s = '', u = '';
  const W = 560, rh = size * 1.7;
  u += fpanel(x, y, W, rh * (rows.length + 1) + 40, o);
  u += `<div class="abs" style="left:${F(x)}px;top:${F(y + 18)}px;width:${W}px;display:grid;grid-template-columns:150px 150px 150px 110px;text-align:center;color:${INKG};font-weight:700;font-size:${size - 4}px;opacity:${cl(o).toFixed(2)}"><span>মৌল</span><span>${cq8('বামে', 'b')}</span><span>${cq8('ডানে', 'g')}</span><span></span></div>`;
  rows.forEach((r, i) => { const q = cl(p * (rows.length + 1) - i); if (q <= 0) return; const yy = y + 18 + rh * (i + 1);
    u += `<div class="abs" style="left:${F(x)}px;top:${F(yy)}px;width:${W}px;display:grid;grid-template-columns:150px 150px 150px 110px;align-items:center;text-align:center;color:${INKG};font-weight:700;font-size:${size}px;opacity:${(cl(o) * q).toFixed(2)}"><span>${fm8(r.e)}</span><span>${cq8(BN(r.l), 'b')}</span><span>${cq8(BN(r.r), 'g')}</span><span></span></div>`;
    s += r.ok ? tickBig(x + 505, yy + size * 0.55, q, o) : crossBig(x + 505, yy + size * 0.55, q, o); });
  return { s, u };
}

/* ---------- molecule geometry (bond length 1): real angles; used in 3D (studio) and projected for 2D ---------- */
const MG88 = (() => {
  const d2r = Math.PI / 180, M = {};
  const h2o = 104.5 / 2 * d2r; M.H2O = { a: [['O', 0, 0, 0], ['H', -Math.sin(h2o), -Math.cos(h2o), 0], ['H', Math.sin(h2o), -Math.cos(h2o), 0]], b: [[0, 1], [0, 2]] };
  { const ca = Math.cos(107 * d2r), st = Math.sqrt((1 - ca) / 1.5), ct = Math.sqrt(1 - st * st); M.NH3 = { a: [['N', 0, 0, 0]].concat([90, 210, 330].map(f => ['H', st * Math.cos(f * d2r), -ct, st * Math.sin(f * d2r)])), b: [[0, 1], [0, 2], [0, 3]] }; }
  { const k = 1 / Math.sqrt(3); M.CH4 = { a: [['C', 0, 0, 0], ['H', k, k, k], ['H', k, -k, -k], ['H', -k, k, -k], ['H', -k, -k, k]], b: [[0, 1], [0, 2], [0, 3], [0, 4]] }; }
  M.CO2 = { a: [['C', 0, 0, 0], ['O', -1, 0, 0], ['O', 1, 0, 0]], b: [[0, 1, 2], [0, 2, 2]] };
  const so = 119 / 2 * d2r; M.SO2 = { a: [['S', 0, 0, 0], ['O', -Math.sin(so), -Math.cos(so), 0], ['O', Math.sin(so), -Math.cos(so), 0]], b: [[0, 1, 2], [0, 2, 2]] };
  M.H2 = { a: [['H', -0.5, 0, 0], ['H', 0.5, 0, 0]], b: [[0, 1]] };
  M.O2 = { a: [['O', -0.5, 0, 0], ['O', 0.5, 0, 0]], b: [[0, 1, 2]] };
  M.Cl2 = { a: [['Cl', -0.55, 0, 0], ['Cl', 0.55, 0, 0]], b: [[0, 1]] };
  M.HCl = { a: [['H', -0.5, 0, 0], ['Cl', 0.6, 0, 0]], b: [[0, 1]] };
  M.CaO = { a: [['Ca', -0.6, 0, 0], ['O', 0.55, 0, 0]], b: [[0, 1, 2]] };
  M.NaCl = { a: [['Na', -0.6, 0, 0], ['Cl', 0.6, 0, 0]], b: [[0, 1]] };
  M.MgCl2 = { a: [['Mg', 0, 0, 0], ['Cl', -1.15, 0, 0], ['Cl', 1.15, 0, 0]], b: [[0, 1], [0, 2]] };
  M.S = { a: [['S', 0, 0, 0]], b: [] }; M.O = { a: [['O', 0, 0, 0]], b: [] }; M.H = { a: [['H', 0, 0, 0]], b: [] }; M.N = { a: [['N', 0, 0, 0]], b: [] }; M.C = { a: [['C', 0, 0, 0]], b: [] }; M.Cl = { a: [['Cl', 0, 0, 0]], b: [] };
  M.Ca = { a: [['Ca', 0, 0, 0]], b: [] }; M.Al = { a: [['Al', 0, 0, 0]], b: [] }; M.Mg = { a: [['Mg', 0, 0, 0]], b: [] }; M.Fe = { a: [['Fe', 0, 0, 0]], b: [] };
  return M;
})();
/* valency ("hands") of the atoms used in the models: each free hand is a pink rod */
const VAL88 = { H: 1, O: 2, N: 3, C: 4, Cl: 1, S: 2, Ca: 2, Na: 1, Mg: 2, Al: 3, Fe: 2 };
/* unit directions for n hands, spread round an atom (in the picture plane first) */
function handDirs(n, start = 90) { const out = []; for (let i = 0; i < n; i++) { const a = (start + i * 360 / n) * Math.PI / 180; out.push([Math.cos(a), Math.sin(a), 0.25 * Math.sin(2 * a)]); } return out; }

/* ---------- 3D: build the q.mol of the studio from a list of molecules ----------
   list: [{ m: 'H2O' | {a, b}, at: [x, y, z] (studio metres), L: bond length m (0.3), o: opacity, ry: turn, free: [[atomIndex, dx, dy, dz]] extra free hands, hide: [atom indices] }]
   returns { atoms, bonds, hands, tags } with tags = world points and symbols for molTags */
function molBuild(list, ry = 0, off = [0, 0, 0]) {
  const atoms = [], bonds = [], hands = [], tags = [];
  const rot = (x, z, a) => [x * Math.cos(a) + z * Math.sin(a), -x * Math.sin(a) + z * Math.cos(a)];
  list.forEach(it => { if ((it.o === undefined ? 1 : it.o) <= 0.02) return; const g = typeof it.m === 'string' ? (MG88[it.m] || { a: [[it.m, 0, 0, 0]], b: [] }) : it.m, L = it.L || 0.3, o = it.o === undefined ? 1 : it.o, i0 = atoms.length, rr = it.ry || 0, sc = it.s || 1;
    g.a.forEach(([el, x, y, z], j) => { if (it.hide && it.hide.includes(j)) { atoms.push([el, 0, -50, 0, 0]); return; } const [xr, zr] = rot(x * L, z * L, rr); const p = [it.at[0] + xr, it.at[1] + y * L, it.at[2] + zr]; atoms.push([el, p[0], p[1], p[2], o, sc]);
      const [wx, wz] = rot(p[0], p[2], ry); tags.push({ el, w: [Q88.STU + off[0] + wx, off[1] + p[1], off[2] + wz], r: EL88[el].r * sc, o }); });
    g.b.forEach(([a, b, n = 1]) => { if (it.hide && (it.hide.includes(a) || it.hide.includes(b))) return; if (n === 1) bonds.push([i0 + a, i0 + b, o]); else { const A = atoms[i0 + a], B = atoms[i0 + b]; const dx = B[1] - A[1], dy = B[2] - A[2], dz = B[3] - A[3], l = Math.hypot(dx, dy, dz) || 1; let px = -dy / l, py = dx / l, pz = 0; if (Math.hypot(px, py) < 0.1) { px = 0; py = 0; pz = 1; } const e = 0.035;
        bonds.push(['p', [A[1] + px * e, A[2] + py * e, A[3] + pz * e], [B[1] + px * e, B[2] + py * e, B[3] + pz * e], o], ['p', [A[1] - px * e, A[2] - py * e, A[3] - pz * e], [B[1] - px * e, B[2] - py * e, B[3] - pz * e], o]); } });
    (it.free || []).forEach(([j, dx, dy, dz, ho = 1]) => hands.push([i0 + j, dx, dy, dz, o * ho])); });
  return { atoms, bonds, hands, tags };
}
/* the symbols over the 3D atoms (rule 08, pattern 10): sorted far to near so a near atom's symbol is on top */
function molTags(P, tags, o = 1, minPx = 46) {
  if (o <= 0) return ''; const cam = W3.cam ? W3.cam() : null; void cam;
  return tags.filter(t => t.o > 0.3).map(t => { const [x, y] = P(t.w[0], t.w[1], t.w[2]), [x2, y2] = P(t.w[0], t.w[1] + t.r, t.w[2]); const rp = Math.hypot(x2 - x, y2 - y); return { x, y, rp, t }; })
    .sort((a, b) => a.rp - b.rp).map(({ x, y, rp, t }) => { const sz = Math.max(minPx, rp * (t.el.length > 1 ? 0.85 : 1.05)); const ink = EL88[t.el].ink;
      return `<text x="${F(x)}" y="${F(y + sz * 0.36)}" text-anchor="middle" font-family="Hind Siliguri, Arial" font-weight="700" font-size="${F(sz)}" fill="${ink}" stroke="${ink === '#ffffff' ? '#1a1a2e' : '#ffffff'}" stroke-width="${F(sz * 0.06)}" paint-order="stroke" opacity="${cl(o * t.o).toFixed(2)}">${t.el}</text>`; }).join('');
}
/* studio camera: the molecule set at about 1.2 m, seen from the front; dx shifts the frame so 2D fits on the other side */
const stuCam = (dist = 2.0, h = 1.25, dx = 0, ang = 0, fov = 40, el = 0.12) => CV88.stu([dx + dist * Math.sin(ang), h + dist * el, dist * Math.cos(ang)], [dx, h, 0], fov);

/* ---------- 2D: a molecule drawn flat (the book's own pictures): atoms as shaded balls with symbols, bonds as pink "held hands" ---------- */
function mol2D(cx, cy, sc, m, o = 1, opt = {}) {
  if (o <= 0) return ''; const g = typeof m === 'string' ? (MG88[m] || { a: [[m, 0, 0, 0]], b: [] }) : m, ry = opt.ry || 0;
  const pt = ([, x, y, z]) => { const xr = x * Math.cos(ry) + z * Math.sin(ry), zr = -x * Math.sin(ry) + z * Math.cos(ry); return [cx + sc * (xr + 0.18 * zr), cy - sc * (y - 0.12 * zr), zr]; };
  let s = `<g opacity="${cl(o).toFixed(2)}">`; const P2 = g.a.map(pt);
  g.b.forEach(([a, b, n = 1]) => { const [x1, y1] = P2[a], [x2, y2] = P2[b], l = Math.hypot(x2 - x1, y2 - y1) || 1, px = -(y2 - y1) / l, py = (x2 - x1) / l;
    for (let k = 0; k < n; k++) { const e = n === 1 ? 0 : (k - 0.5) * sc * 0.16; s += `<line x1="${F(x1 + px * e)}" y1="${F(y1 + py * e)}" x2="${F(x2 + px * e)}" y2="${F(y2 + py * e)}" stroke="#0f1b3d" stroke-width="${F(sc * 0.13)}" stroke-linecap="round"/><line x1="${F(x1 + px * e)}" y1="${F(y1 + py * e)}" x2="${F(x2 + px * e)}" y2="${F(y2 + py * e)}" stroke="${G88('p')}" stroke-width="${F(sc * 0.09)}" stroke-linecap="round"/>`; } });
  (opt.free || []).forEach(([j, ang]) => { const [x, y] = P2[j], r = EL88[g.a[j][0]].r / 0.11 * sc * 0.36, a = ang * Math.PI / 180, x2 = x + Math.cos(a) * (r + sc * 0.42), y2 = y - Math.sin(a) * (r + sc * 0.42);
    s += `<line x1="${F(x)}" y1="${F(y)}" x2="${F(x2)}" y2="${F(y2)}" stroke="#0f1b3d" stroke-width="${F(sc * 0.13)}" stroke-linecap="round"/><line x1="${F(x)}" y1="${F(y)}" x2="${F(x2)}" y2="${F(y2)}" stroke="${G88('p')}" stroke-width="${F(sc * 0.09)}" stroke-linecap="round"/><circle cx="${F(x2)}" cy="${F(y2)}" r="${F(sc * 0.08)}" fill="${G88('p')}" stroke="#0f1b3d" stroke-width="4"/>`; });
  g.a.map((a, i) => [a, P2[i], i]).sort((A, B) => A[1][2] - B[1][2]).forEach(([[el], [x, y], i]) => { const r = EL88[el].r / 0.11 * sc * 0.36, id = `g${el}`;
    s += `<defs><radialGradient id="${id}" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#ffffff" stop-opacity=".75"/><stop offset=".35" stop-color="${EL88[el].c}"/><stop offset="1" stop-color="${EL88[el].c}" stop-opacity="1"/></radialGradient></defs>`;
    s += `<circle cx="${F(x)}" cy="${F(y)}" r="${F(r)}" fill="url(#${id})" stroke="#0f1b3d" stroke-width="5"/>`;
    const nm = EL88[el].lab || el, sz = Math.max(46, r * (nm.length > 2 ? 0.72 : nm.length > 1 ? 0.95 : 1.15)); s += `<text x="${F(x)}" y="${F(y + sz * 0.36)}" text-anchor="middle" font-family="Hind Siliguri, Arial" font-weight="700" font-size="${F(sz)}" fill="${EL88[el].ink}">${nm.replace(/(\d)/g, '<tspan font-size="62%" dy="0.22em">$1</tspan>')}</text>`;
    void i; });
  return s + '</g>';
}
/* a lone atom with its free hands (valency), 2D: n hands spread over the angles in angs (degrees) */
function atomHands(x, y, el, sc, angs, o = 1, ho = 1) { return mol2D(x, y, sc, { a: [[el, 0, 0, 0]], b: [] }, o, { free: angs.map(a => [0, a]).slice(0, Math.max(0, Math.round(angs.length * cl(ho * 1.0001)))) }); }

/* a structure written with symbols and lines, as in the book (H–O–H) */
function struct88(x, y, rows, o = 1, size = 64) { if (o <= 0) return ''; return `<div class="abs" style="left:${F(x)}px;top:${F(y)}px;opacity:${cl(o).toFixed(2)};transform:translate(-50%,0);color:${INKG};font-weight:700;font-size:${size}px;line-height:1.05;text-align:center;font-family:'Hind Siliguri',Arial;white-space:pre">${rows.join('<br>')}</div>`; }
/* a safety card (rule 02, scene 8): a red-bordered row */
function safety88(y, s, o = 1) { return prow(y, '!', s, 'r', o, 260, 1400, 46); }
/* a beaker or test tube label pill placed at a 3D point, with a line */
function tag3(P, w, dx, dy, s, k = 'w', o = 1, size = 42) { if (o <= 0) return { s: '', u: '' }; const [x, y] = P(w[0], w[1], w[2]); const lx = x + dx, ly = y + dy;
  return { s: `<g opacity="${cl(o).toFixed(2)}"><line x1="${F(x)}" y1="${F(y)}" x2="${F(lx)}" y2="${F(ly)}" stroke="#0f1b3d" stroke-width="9" stroke-linecap="round"/><line x1="${F(x)}" y1="${F(y)}" x2="${F(lx)}" y2="${F(ly)}" stroke="${G88(k === 'w' ? 'y' : k)}" stroke-width="5" stroke-linecap="round"/><circle cx="${F(x)}" cy="${F(y)}" r="9" fill="${G88(k === 'w' ? 'y' : k)}" stroke="#0f1b3d" stroke-width="3"/></g>`, u: labK(lx, ly, s, k, o, size) }; }
const lab88 = (x, y, w) => [Q88.LAB + x, y, w];   /* a lab point in world metres */

/* atoms coming together (valency shown as hands first): k 0 = the outer atoms 2.6 bond lengths out with their hands held out
   towards the centre atom; k 1 = joined, the hands become the bonds. Returns an item for molBuild. */
function molJoin(name, at, k, L = 0.3, extra = {}) {
  const g = MG88[name], e = 1 + 1.6 * (1 - ease(cl(k))), a = g.a.map(([el, x, y, z], i) => i === 0 ? [el, x, y, z] : [el, x * e, y * e, z * e]);
  const joined = k >= 0.97, free = [];
  if (!joined) g.b.forEach(([i, j]) => { const A = g.a[i], B = g.a[j], dx = B[1] - A[1], dy = B[2] - A[2], dz = B[3] - A[3]; free.push([i, dx, dy, dz], [j, -dx, -dy, -dz]); });
  return Object.assign({ m: { a, b: joined ? g.b : [] }, at, L, free }, extra);
}
/* a lone atom with n free hands spread evenly (3D): dirs from handDirs */
function atomFree(el, at, n, extra = {}) { return Object.assign({ m: { a: [[el, 0, 0, 0]], b: [] }, at, free: handDirs(n, n === 1 ? 0 : 90).map(d => [0, ...d]) }, extra); }
/* a 2D crossing of valencies (rule 3): A with x above, B with y above; arrows cross down; result A_y B_x */
function cross88(cx, y, A, x, B, yv, p, o = 1, size = 110) {
  if (o <= 0) return { s: '', u: '' }; let s = '', u = ''; const dx = 170;
  u += `<div class="abs" style="left:${F(cx - dx - 120)}px;top:${F(y)}px;width:240px;text-align:center;color:${INKG};font-weight:700;font-size:${size}px;opacity:${cl(o).toFixed(2)}">${A}<sup style="font-size:.5em;color:${C88('p')}">${BN(x)}</sup></div>`;
  u += `<div class="abs" style="left:${F(cx + dx - 120)}px;top:${F(y)}px;width:240px;text-align:center;color:${INKG};font-weight:700;font-size:${size}px;opacity:${cl(o).toFixed(2)}">${B}<sup style="font-size:.5em;color:${C88('p')}">${BN(yv)}</sup></div>`;
  const k = ease(cl(p)); if (k > 0) { s += arrow2(cx - dx + 40, y + 150, cx - dx + 40 + (2 * dx - 10) * k, y + 150 + 110 * k, o, G88('p')); s += arrow2(cx + dx + 40, y + 150, cx + dx + 40 - (2 * dx + 10) * k, y + 150 + 110 * k, o, G88('p')); }
  return { s, u };
}

/* ---------- video 2: groups drawn as one ball (SO₄, CO₃, ClO₃), compounds by their parts, side by side ---------- */
if (typeof EL88 !== 'undefined') Object.assign(EL88, {
  SO4: { c: '#8C7AE6', r: 0.16, ink: '#ffffff', lab: 'SO4' }, CO3: { c: '#3FB8A8', r: 0.155, ink: '#ffffff', lab: 'CO3' }, ClO3: { c: '#2f9e8f', r: 0.16, ink: '#ffffff', lab: 'ClO3' },
  NH4: { c: '#5d7fe0', r: 0.15, ink: '#ffffff', lab: 'NH4' } });
const pair88 = (A, B, n = 1, d = 1.2) => ({ a: [[A, -d / 2, 0, 0], [B, d / 2, 0, 0]], b: [[0, 1, n]] });
Object.assign(MG88, { FeS: pair88('Fe', 'S', 1, 1.25), ZnS: pair88('Zn', 'S', 1, 1.25), MgO: pair88('Mg', 'O', 2, 1.2), CuO: pair88('Cu', 'O', 2, 1.2), KCl: pair88('K', 'Cl', 1, 1.3),
  CuSO4: pair88('Cu', 'SO4', 1, 1.45), FeSO4: pair88('Fe', 'SO4', 1, 1.45), ZnSO4: pair88('Zn', 'SO4', 1, 1.45), CaCO3: pair88('Ca', 'CO3', 1, 1.45), CuCO3: pair88('Cu', 'CO3', 1, 1.45),
  KClO3: pair88('K', 'ClO3', 1, 1.45), NH4Cl: pair88('NH4', 'Cl', 1, 1.4), Zn: { a: [['Zn', 0, 0, 0]], b: [] }, Cu: { a: [['Cu', 0, 0, 0]], b: [] }, K: { a: [['K', 0, 0, 0]], b: [] } });
