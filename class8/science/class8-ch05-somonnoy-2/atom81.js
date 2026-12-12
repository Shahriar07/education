/* Class 8 chapter 6 video 1: 2D pictures of atoms and the diagrams of this video, in style set খ (h2.js gives K2C, bg2, labK,
   panel, chip2, prow, banner2, termK, qcard2; micro71.js gives defs71 / G71, the sphere gradients, and the bacteria pictures).
   One colour for each part of the atom, in every class (rule 07): প্রোটন and পারমাণবিক সংখ্যা red, নিউট্রন blue, ইলেকট্রন and its
   কক্ষপথ green, ভরসংখ্যা orange, নিউক্লিয়াস violet, তেজস্ক্রিয় রশ্মি yellow. The + and − signs stay on the particles as in the book. */
const AK = { p: 'r', n: 'b', e: 'g', A: 'o', nuc: 'v', ray: 'y', Z: 'r' };
const ak = k => K2C[AK[k] || k];
const cw = (s, k) => `<span style="color:${ak(k).t};font-weight:700">${s}</span>`;
const op8 = o => `opacity="${cl(o).toFixed(2)}"`;
/* "স্কেল অনুযায়ী নয়" (rule 03), small, at a corner of a picture */
const scaleNote = (x, y, o = 1) => o > 0 ? `<div class="abs" style="left:${F(x)}px;top:${F(y)}px;opacity:${cl(o).toFixed(2)}"><span style="font-weight:700;font-size:40px;color:#55607a;background:rgba(255,255,255,.88);border-radius:16px;padding:8px 18px 4px;white-space:nowrap">স্কেল অনুযায়ী নয়</span></div>` : '';

/* one particle: a shaded ball in its colour, with + (proton) or − (electron) as in the book */
function part2(x, y, r, kind, o = 1) {
  if (o <= 0 || r <= 0) return ''; const k = AK[kind], c = K2C[k];
  let s = `<g ${op8(o)}><circle cx="${F(x)}" cy="${F(y + r * 0.1)}" r="${F(r)}" fill="#000" opacity=".12"/><circle cx="${F(x)}" cy="${F(y)}" r="${F(r)}" fill="${G71(k)}" stroke="${c.t}" stroke-width="${F(Math.max(2, r * 0.09))}"/>`;
  if (kind === 'p' || kind === 'e') { const w = Math.max(3, r * 0.2), L = r * 0.55;
    s += `<line x1="${F(x - L)}" y1="${F(y)}" x2="${F(x + L)}" y2="${F(y)}" stroke="${c.t}" stroke-width="${F(w)}" stroke-linecap="round"/>`;
    if (kind === 'p') s += `<line x1="${F(x)}" y1="${F(y - L)}" x2="${F(x)}" y2="${F(y + L)}" stroke="${c.t}" stroke-width="${F(w)}" stroke-linecap="round"/>`; }
  return s + '</g>';
}
/* 2D packing of N nucleons: the N points of a hexagonal grid nearest the middle (spacing 1.9 r), centred */
const _pk2 = {};
function pack2(N) {
  if (_pk2[N]) return _pk2[N];
  const P = []; for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) P.push([i + (j % 2 ? 0.5 : 0), j * 0.866]);
  P.sort((a, b) => (a[0] * a[0] + a[1] * a[1]) - (b[0] * b[0] + b[1] * b[1]) || a[1] - b[1] || a[0] - b[0]);
  /* full rings first; the last, partly filled ring takes its balls evenly spread round it, so the heap stays round (2026-12-12) */
  const d2 = p => Math.round((p[0] * p[0] + p[1] * p[1]) * 1000);
  let Q = []; for (let k = 0; k < P.length && Q.length < N;) { let e = k; while (e < P.length && d2(P[e]) === d2(P[k])) e++;
    const g = P.slice(k, e).sort((a, b) => Math.atan2(a[1], a[0]) - Math.atan2(b[1], b[0])), need = N - Q.length;
    Q = Q.concat(g.length <= need ? g : Array.from({ length: need }, (_, i) => g[Math.floor(i * g.length / need)])); k = e; }
  const c = [Q.reduce((s, p) => s + p[0], 0) / N, Q.reduce((s, p) => s + p[1], 0) / N];
  return (_pk2[N] = Q.map(p => [p[0] - c[0], p[1] - c[1]]));
}
/* a nucleus of np protons and nn neutrons, nucleon radius r; halo = the violet glow of the nucleus (0..1); app = how many have come in (for building it) */
function nuc2(x, y, np, nn, r, o = 1, halo = 0, app = 999) {
  if (o <= 0) return ''; const N = np + nn, pk = pack2(N), kinds = nucKinds(np, nn);
  let s = ''; const R = r * (1.2 + Math.sqrt(N) * 1.0);
  if (halo > 0) s += `<circle cx="${F(x)}" cy="${F(y)}" r="${F(R)}" fill="${K2C.v.f}" stroke="${K2C.v.b}" stroke-width="5" opacity="${(cl(halo) * cl(o)).toFixed(2)}"/>`;
  /* draw from the back row to the front row, so the balls overlap as a heap does */
  pk.map((p, i) => [p, i]).sort((a, b) => a[0][1] - b[0][1]).forEach(([p, i]) => { const a = cl(app - i); if (a <= 0) return; const fly = (1 - ease(a)) * 3;
    s += part2(x + p[0] * 1.9 * r * (1 + fly), y + p[1] * 1.9 * r * (1 + fly), r, kinds[i], o * a); });
  return s;
}
/* an atom like the book's figures: nucleus, orbit circles, electrons. A = {np, nn, shells, radii, r (nucleon), re (electron), ph (turn), orb 0..1, el 0..1, halo, app} */
function atom2(x, y, A, o = 1) {
  if (o <= 0) return ''; const sh = A.shells || [A.np], radii = A.radii || [150, 240], orb = A.orb === undefined ? 1 : A.orb, el = A.el === undefined ? 1 : A.el;
  let s = `<g ${op8(o)}>`;
  sh.forEach((n, i) => { const R = radii[i]; if (orb > 0) { const L = 2 * Math.PI * R; s += `<circle cx="${F(x)}" cy="${F(y)}" r="${F(R)}" fill="none" stroke="${K2C.g.b}" stroke-width="6" stroke-dasharray="${F(L * cl(orb))} ${F(L)}" transform="rotate(-90 ${F(x)} ${F(y)})"/>`; } });
  s += nuc2(x, y, A.np, A.nn, A.r || 22, 1, A.halo || 0, A.app === undefined ? 999 : A.app);
  sh.forEach((n, i) => { const R = radii[i]; for (let j = 0; j < n; j++) { const a = (A.ph || 0) * (i ? 0.75 : 1) + j * 2 * Math.PI / n - Math.PI / 2; s += part2(x + R * Math.cos(a), y + R * Math.sin(a), A.re || 20, 'e', cl(el * n - j)); } });
  return s + '</g>';
}
/* the key box of চিত্র ৬.২ (সংকেত): proton, neutron, electron, each with its sign and colour */
function keyBox(x, y, o = 1, w = 400) {
  if (o <= 0) return { s: '', u: '' };
  let s = `<rect x="${F(x + 2)}" y="${F(y + 2)}" width="${w - 4}" height="296" rx="28" fill="#fff" stroke="#e6dcc6" stroke-width="4" opacity="${cl(o).toFixed(2)}"/>`, u = '';
  u += `<div class="abs" style="left:${F(x)}px;width:${w}px;top:${F(y + 16)}px;text-align:center;font-weight:700;font-size:44px;color:#0f1b3d;opacity:${cl(o).toFixed(2)}">সংকেত</div>`;
  [['p', 'প্রোটন'], ['n', 'নিউট্রন'], ['e', 'ইলেকট্রন']].forEach(([k, n], i) => { const yy = y + 110 + i * 64; s += part2(x + 60, yy, 22, k, o);
    u += `<div class="abs" style="left:${F(x + 100)}px;top:${F(yy - 26)}px;font-weight:700;font-size:44px;line-height:1.2;color:${ak(k).t};opacity:${cl(o).toFixed(2)}">${n}</div>`; });
  return { s, u };
}

/* ---------- water: a drop, molecules (H–O–H at 104.5°, as in class 7), one oxygen atom as a solid ball ---------- */
const WAT = { O: '#7d8aa6', Od: '#3d4a66', H: '#ffffff', Hd: '#4a5568' };
function ballSvg(x, y, r, c, cd, o = 1, id = 'wb') {
  if (o <= 0) return ''; return `<g ${op8(o)}><defs><radialGradient id="${id}" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#ffffff"/><stop offset=".3" stop-color="${c}"/><stop offset="1" stop-color="${cd}"/></radialGradient></defs>` +
    `<circle cx="${F(x)}" cy="${F(y + r * 0.12)}" r="${F(r)}" fill="#000" opacity=".14"/><circle cx="${F(x)}" cy="${F(y)}" r="${F(r)}" fill="url(#${id})" stroke="${cd}" stroke-width="${F(Math.max(2, r * 0.05))}"/></g>`;
}
function molecule(x, y, s, rot, o = 1) {
  if (o <= 0) return ''; const a = 104.5 * Math.PI / 360, L = 0.62 * s, r = rot * Math.PI / 180;
  const h1 = [x + L * Math.sin(r - a), y + L * Math.cos(r - a)], h2 = [x + L * Math.sin(r + a), y + L * Math.cos(r + a)];
  return `<g ${op8(o)}><circle cx="${F(h1[0])}" cy="${F(h1[1])}" r="${F(0.36 * s)}" fill="${WAT.H}" stroke="${WAT.Hd}" stroke-width="${F(Math.max(3, s * 0.06))}"/><circle cx="${F(h2[0])}" cy="${F(h2[1])}" r="${F(0.36 * s)}" fill="${WAT.H}" stroke="${WAT.Hd}" stroke-width="${F(Math.max(3, s * 0.06))}"/>` +
    `<circle cx="${F(x)}" cy="${F(y)}" r="${F(0.58 * s)}" fill="${WAT.O}" stroke="${WAT.Od}" stroke-width="3"/><circle cx="${F(x - 0.18 * s)}" cy="${F(y - 0.2 * s)}" r="${F(0.16 * s)}" fill="#fff" opacity=".45"/></g>`;
}
/* a round magnifier view (like a microscope field, cream inside) */
function lens(cx, cy, r, inner, o = 1, id = 'ln') {
  if (o <= 0) return ''; return `<g ${op8(o)}><defs><clipPath id="${id}"><circle cx="${F(cx)}" cy="${F(cy)}" r="${F(r)}"/></clipPath></defs>` +
    `<circle cx="${F(cx)}" cy="${F(cy)}" r="${F(r + 18)}" fill="#3FB8A8"/><circle cx="${F(cx)}" cy="${F(cy)}" r="${F(r)}" fill="#fbf8f0"/><g clip-path="url(#${id})">${inner}</g>` +
    `<circle cx="${F(cx)}" cy="${F(cy)}" r="${F(r)}" fill="none" stroke="#145C54" stroke-width="6"/></g>`;
}
/* the water picture at zoom level z: 0 = a drop, 1 = molecules, 2 = one molecule, 3 = its oxygen atom alone (a solid grey ball) */
function waterZoom(cx, cy, R, z, t) {
  let s = '';
  /* stage 0 to 1: the drop grows and fades into a crowd of molecules */
  const d = 1 - cl(z), m = cl(z) * (1 - cl(z - 1.2) * 0.9);
  if (d > 0) s += `<g ${op8(d)}><path d="M${F(cx)} ${F(cy - 260)} C${F(cx + 60)} ${F(cy - 150)} ${F(cx + 170)} ${F(cy - 20)} ${F(cx + 170)} ${F(cy + 80)} A170 170 0 1 1 ${F(cx - 170)} ${F(cy + 80)} C${F(cx - 170)} ${F(cy - 20)} ${F(cx - 60)} ${F(cy - 150)} ${F(cx)} ${F(cy - 260)} Z" fill="#bfe3f5" stroke="#5AA9DE" stroke-width="8"/><ellipse cx="${F(cx - 70)}" cy="${F(cy + 20)}" rx="34" ry="60" fill="#fff" opacity=".6"/></g>`;
  if (m > 0) { const sc = 1 + 2.6 * cl(z - 1), fx = cx - 0 * sc, fy = cy;
    for (let j = -3; j <= 3; j++) for (let i = -4; i <= 4; i++) { const k = (i + 7) * 13 + (j + 5) * 7, px = cx + (i * 120 + (j % 2) * 60 + 14 * Math.sin(t * 1.7 + k)) * sc, py = fy + (j * 112 + 12 * Math.cos(t * 1.3 + k * 1.3)) * sc;
      const isMid = i === 0 && j === 0; s += molecule(isMid ? cx : px, isMid ? cy : py, 62 * sc, (k * 47 + t * 25) % 360, m * (isMid ? 1 : 1 - cl(z - 1.6))); } }
  /* stage 2 to 3: the oxygen atom alone, as a solid ball */
  const b = cl(z - 2);
  if (b > 0) s += ballSvg(cx, cy, 70 + 160 * ease(b), WAT.O, WAT.Od, b, 'oxb');
  return s;
}

/* ---------- title card for class 8 (set খ) ---------- */
function titleCard8(t, title) {
  let s = bg2(), u = '';
  for (let i = 0; i < 16; i++) { const q = d => `${F(960 + 1500 * Math.cos((i * 22.5 + t * 3) * Math.PI / 180 + d))},${F(560 + 1500 * Math.sin((i * 22.5 + t * 3) * Math.PI / 180 + d))}`; s += `<polygon points="960,560 ${q(-0.05)} ${q(0.05)}" fill="#e3d6b8" opacity=".35"/>`; }
  const up = k => `opacity:${cl(k).toFixed(2)};transform:translateY(${F(30 * (1 - ease(cl(k))))}px)`;
  u += `<div class="abs trow" style="${up(pr(t, 0.3, 0.9))}"><span class="tchip">অষ্টম শ্রেণি</span><span class="tchip o">বিজ্ঞান</span><span class="tchip">অধ্যায় ৬: পরমাণুর গঠন</span></div>`;
  u += `<div class="abs title" style="${up(pr(t, 0.7, 1.4))};font-size:100px;top:250px">${title}</div>`;
  const lw = 1400 * ease(pr(t, 1.3, 2.3)); s += `<rect x="${F(960 - lw / 2)}" y="560" width="${F(lw)}" height="12" rx="6" fill="#3FB8A8"/>`;
  return { s, u };
}
const TITLE81 = '<b>পরমাণুর গঠন</b>, পারমাণবিক সংখ্যা<br>ও আইসোটোপ';

/* a calculation written as at school (rule 08, pattern 8): lines [[left, right, p]], the '=' signs under one another at x = ex */
function calc(y, lines, ex = 900, size = 60, o = 1, lh = 96) {
  if (o <= 0) return ''; let u = '';
  lines.forEach(([L, R, p], i) => { const q = cl(p); if (q <= 0) return; const yy = y + i * lh, st = `opacity:${(q * cl(o)).toFixed(2)};transform:translateX(${F(20 * (1 - ease(q)))}px)`;
    if (L) u += `<div class="abs" style="left:0;width:${ex - 20}px;top:${yy}px;text-align:right;font-weight:700;font-size:${size}px;line-height:1.2;color:#0f1b3d;${st}">${L}</div>`;
    u += `<div class="abs" style="left:${ex - 20}px;width:60px;top:${yy}px;text-align:center;font-weight:700;font-size:${size}px;line-height:1.2;color:#55607a;${st}">=</div>`;
    u += `<div class="abs" style="left:${ex + 40}px;top:${yy}px;white-space:nowrap;font-weight:700;font-size:${size}px;line-height:1.2;color:#0f1b3d;${st}">${R}</div>`; });
  return u;
}
/* a coloured value box (a count that goes up): k colour key, v text */
function valBox(x, y, label, v, k, o = 1, size = 52) {
  if (o <= 0) return ''; const c = ak(k);
  return `<div class="abs" style="left:${F(x)}px;top:${F(y)}px;transform:translate(-50%,0);opacity:${cl(o).toFixed(2)};display:flex;align-items:center;gap:18px;background:${c.f};border:5px solid ${c.b};border-radius:26px;padding:14px 28px 8px;color:${c.t};font-weight:700;font-size:${size}px;line-height:1.2;white-space:nowrap;box-shadow:0 8px 20px rgba(15,27,61,.1)">${label}<span style="background:#fff;border-radius:16px;padding:4px 20px 0;min-width:70px;text-align:center">${v}</span></div>`;
}
/* a yellow wave (তেজস্ক্রিয় রশ্মি, গামা রশ্মি) from (x1,y1) to (x2,y2), drawn up to p, phase t */
function rayWave(x1, y1, x2, y2, p, t = 0, o = 1, amp = 16, wl = 46, w = 7) {
  if (p <= 0 || o <= 0) return ''; const L = Math.hypot(x2 - x1, y2 - y1) * cl(p), ux = (x2 - x1) / Math.hypot(x2 - x1, y2 - y1), uy = (y2 - y1) / Math.hypot(x2 - x1, y2 - y1);
  let d = ''; for (let s = 0; s <= L; s += 4) { const a = amp * Math.sin(s / wl * 2 * Math.PI - t * 8); d += (d ? 'L' : 'M') + F(x1 + ux * s - uy * a) + ' ' + F(y1 + uy * s + ux * a); }
  const ex = x1 + ux * L, ey = y1 + uy * L, ang = Math.atan2(uy, ux) * 180 / Math.PI;
  return `<g opacity="${cl(o).toFixed(2)}"><path d="${d}" fill="none" stroke="#6E4C00" stroke-width="${w + 5}" stroke-linecap="round" opacity=".35"/><path d="${d}" fill="none" stroke="#FFC83D" stroke-width="${w}" stroke-linecap="round"/>` +
    `<polygon points="0,0 -30,-16 -30,16" fill="#FFC83D" stroke="#6E4C00" stroke-width="3" transform="translate(${F(ex)},${F(ey)}) rotate(${F(ang)})"/></g>`;
}
/* the path of a positive particle past a nucleus at (nx, ny), coming from the left along y = ny + b (pixels), turning by
   θ = 2 atan(D / 2b) on a hyperbola (repulsion ∝ 1/r²): 1/r = sin φ / b + D (cos φ − 1) / (2 b²), φ measured from the incoming
   direction's far end. Returns screen points from x0 to the exit at distance Rout. */
function hyperPath(nx, ny, b, D, x0, Rout) {
  const sg = Math.sign(b) || 1, B = Math.abs(b), th = 2 * Math.atan(D / (2 * B)), pts = [];
  /* φ runs from 0 (far away, incoming from −x) to π − θ (far away, outgoing) */
  const phMax = Math.PI - th;
  for (let i = 1; i < 200; i++) { const ph = phMax * i / 200, inv = Math.sin(ph) / B + D * (Math.cos(ph) - 1) / (2 * B * B); if (inv <= 0) continue; const r = 1 / inv; if (r > Rout) { if (pts.length) break; else continue; }
    /* the incoming asymptote along −x: a point at angle φ from the −x axis, on the side of b */
    pts.push([nx - r * Math.cos(ph), ny - sg * r * Math.sin(ph)]); }
  if (!pts.length) return [[x0, ny - sg * B], [nx + Rout, ny - sg * B]];
  const first = pts[0]; pts.unshift([x0, first[1]]);
  return pts;
}
const ptsD = pts => pts.map((p, i) => (i ? 'L' : 'M') + F(p[0]) + ' ' + F(p[1])).join(' ');
/* how far along a polyline (0..1) */
function cutPts(pts, k) { if (k >= 1) return pts; const L = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(l); tot += l; }
  let d = tot * cl(k); const out = [pts[0]]; for (let i = 1; i < pts.length; i++) { if (d <= L[i - 1]) { const q = d / L[i - 1]; out.push([pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * q, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * q]); return out; } d -= L[i - 1]; out.push(pts[i]); } return out; }
/* a small yellow particle with its track */
function track(pts, k, o = 1, c = '#E9B12E') {
  if (k <= 0 || o <= 0) return ''; const q = cutPts(pts, k), e = q[q.length - 1];
  return `<g ${op8(o)}><path d="${ptsD(q)}" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>${k < 1 ? `<circle cx="${F(e[0])}" cy="${F(e[1])}" r="12" fill="#FFC83D" stroke="#6E4C00" stroke-width="3"/>` : ''}</g>`;
}
/* the timeline of 2ক: a line with dated cards */
function tline(y, items, o = 1) {
  if (o <= 0) return { s: '', u: '' };
  let s = `<line x1="160" y1="${y}" x2="1760" y2="${y}" stroke="#55607a" stroke-width="8" stroke-linecap="round" opacity="${cl(o).toFixed(2)}"/>`, u = '';
  items.forEach(([x, yr, name, said, k, p, b]) => { const q = cl(p); if (q <= 0) return; const c = K2C[k];
    s += `<circle cx="${x}" cy="${y}" r="${F(18 * back(q))}" fill="${c.b}" stroke="#fff" stroke-width="5" opacity="${(q * b).toFixed(2)}"/>`;
    u += `<div class="abs" style="left:${x - 250}px;width:500px;top:${y + 50}px;opacity:${(q * b).toFixed(2)};transform:translateY(${F(30 * (1 - ease(q)))}px);text-align:center"><div style="display:inline-block;box-sizing:border-box;width:460px;height:270px;background:${c.f};border:5px solid ${c.b};border-radius:30px;padding:18px 20px 10px;color:${c.t};box-shadow:0 8px 20px rgba(15,27,61,.1)">` +
      `<div style="font-weight:700;font-size:44px;line-height:1.2">${yr}</div><div style="font-weight:700;font-size:56px;line-height:1.25">${name}</div><div style="font-weight:600;font-size:44px;line-height:1.3">${said}</div></div></div>`; });
  return { s, u };
}
/* a big tick or cross badge (set খ) */
function tickBig(x, y, p, o = 1) { return o > 0 ? `<g opacity="${cl(o).toFixed(2)}">${tick(x, y, 34, p)}</g>` : ''; }
function crossBig(x, y, p, o = 1) { return o > 0 ? `<g opacity="${cl(o).toFixed(2)}">${cross(x, y, 44, p)}</g>` : ''; }
/* a white card with a title and lines, fixed size (cases side by side, rule 07) */
function caseCard(x, y, w, h, n, title, body, k, o = 1, b = 1) {
  if (o <= 0) return ''; const c = K2C[k];
  return `<div class="abs" style="left:${F(x)}px;top:${F(y)}px;width:${w}px;height:${h}px;box-sizing:border-box;opacity:${(cl(o) * (0.35 + 0.65 * b)).toFixed(2)};transform:scale(${(0.92 + 0.08 * back(cl(o))).toFixed(3)});background:${c.f};border:6px solid ${c.b};border-radius:32px;padding:22px 26px 16px;color:${c.t};box-shadow:0 8px 20px rgba(15,27,61,.1)">` +
    `<div style="display:flex;align-items:center;gap:18px"><span style="flex:none;display:inline-flex;width:76px;height:76px;border-radius:50%;background:${c.b};color:#fff;align-items:center;justify-content:center;font-size:50px;font-weight:700;padding-top:6px;box-sizing:border-box">${n}</span><span style="font-weight:700;font-size:52px;line-height:1.2">${title}</span></div>` +
    `<div style="margin-top:14px;font-weight:600;font-size:44px;line-height:1.35">${body}</div></div>`;
}
