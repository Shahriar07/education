/* Class 7 chapter 1 video 2: 2D pictures of this video, coloured as in a coloured textbook (rule 04, 2026-12-05), drawn
   in the book figures' own arrangement. Sizes are not to scale ("আকার অনুযায়ী নয়").
   ছত্রাক: bread mould under the microscope (threads, upright stalks with round black heads).
   অ্যামিবা (চিত্র ১.৬, light blue): body with ক্ষণপদ, ectoplasm, plasmagel and plasmasol, nucleus, food, water and contractile vacuoles,
   uroid. The outline is a polar function r(a) of lobes; the area is kept when a lobe grows (amoArea), so the body only flows.
   এন্টামিবা (চিত্র ১.৭, light pink): oval body, ectoplasm and endoplasm, a nucleus with its ring of chromatin and a central dot,
   food vacuoles holding bacteria and red blood cells, a blunt ক্ষণপদ. The cyst (round, thick wall) and the four steps of চিত্র ১.৮.
   শৈবাল: green (spirogyra, from micro71.js), red (fine branched fronds) and brown (a long blade). */
const AM = { f: '#E2F1FB', band: '#cfe6f6', in: '#d8ecf8', mem: '#3f8fc8', deep: '#174F7A', dot: '#8fb8d6' };
const EN = { f: '#FCE5F3', band: '#f9d3ea', in: '#f7dcee', mem: '#d3609f', deep: '#8E2463', dot: '#d9a0c2' };
const NUC = { a: '#cfc4ff', b: '#8C7AE6', c: '#3F2E8C' };
const FOOD = '#C9D94A', FOODD = '#7d8a1c';
const wrapA = a => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };
/* polar radius of an amoeboid outline: lobes = [[angle, height, width]], plus a slow ripple */
function amoR(a, lobes, t = 0, rip = 0.035) {
  let r = 1; lobes.forEach(([c, h, w]) => r += h * Math.exp(-((wrapA(a - c) / w) ** 2)));
  return r + rip * Math.sin(7 * a + t * 0.9) + rip * 0.6 * Math.sin(11 * a - t * 1.3);
}
/* area of the outline for radius 1 (squash sy), so a part can keep the body's area while lobes grow */
function amoArea(lobes, sy = 0.85) { let A = 0; const n = 180; for (let i = 0; i < n; i++) { const r = amoR(i / n * 2 * Math.PI, lobes, 0, 0); A += 0.5 * r * r * (2 * Math.PI / n); } return A * sy; }
function amoPath(cx, cy, R, lobes, t, inset = 0, sy = 0.85) {
  let p = ''; for (let i = 0; i <= 144; i++) { const a = i / 144 * 2 * Math.PI, r = Math.max(R * 0.2, R * amoR(a, lobes, t) - inset);
    p += (i ? ' L ' : 'M ') + F(cx + r * Math.cos(a)) + ' ' + F(cy + sy * r * Math.sin(a)); } return p + ' Z';
}
/* a point at angle a, at fraction f of the outline radius (minus inset) */
function amoPt(cx, cy, R, lobes, a, f = 1, inset = 0, t = 0, sy = 0.85) { const r = (R * amoR(a, lobes, t) - inset) * f; return [cx + r * Math.cos(a), cy + sy * r * Math.sin(a)]; }
/* granules for a cytoplasm, seeded, inside radius fraction */
function granules(cx, cy, R, lobes, n, col, seed, t, inset, sy = 0.85) {
  let s = '', sd = seed; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < n; i++) { const a = rnd() * 6.283, f = Math.sqrt(rnd()) * 0.92, [x, y] = amoPt(cx, cy, R, lobes, a, f, inset, t, sy);
    s += `<circle cx="${F(x + 3 * Math.sin(t * 0.7 + i))}" cy="${F(y + 3 * Math.cos(t * 0.6 + i))}" r="${F(2.5 + rnd() * 3)}" fill="${col}" opacity=".8"/>`; }
  return s;
}
/* food particle (yellow-green) and vacuoles */
const foodBit = (x, y, r) => `<circle cx="${F(x)}" cy="${F(y)}" r="${F(r)}" fill="${FOOD}" stroke="${FOODD}" stroke-width="3"/><circle cx="${F(x - r * 0.3)}" cy="${F(y - r * 0.3)}" r="${F(r * 0.3)}" fill="#fff" opacity=".5"/>`;
const foodVac = (x, y, r, c = AM) => `<circle cx="${F(x)}" cy="${F(y)}" r="${F(r)}" fill="#fbfdff" stroke="${c.mem}" stroke-width="3" opacity=".95"/>` + foodBit(x + r * 0.08, y + r * 0.05, r * 0.55);
const waterVac = (x, y, r, c = AM) => `<circle cx="${F(x)}" cy="${F(y)}" r="${F(r)}" fill="#ffffff" stroke="${c.mem}" stroke-width="2.5" opacity=".9"/>`;
const nucleus = (x, y, r) => `<circle cx="${F(x)}" cy="${F(y)}" r="${F(r)}" fill="${NUC.a}" stroke="${NUC.c}" stroke-width="4"/><circle cx="${F(x)}" cy="${F(y)}" r="${F(r * 0.72)}" fill="none" stroke="${NUC.b}" stroke-width="3" stroke-dasharray="4 6"/>` +
  [[-0.3, -0.2], [0.25, 0.15], [0.05, -0.35], [-0.15, 0.3], [0.35, -0.2]].map(([a, b]) => `<circle cx="${F(x + a * r)}" cy="${F(y + b * r)}" r="${F(r * 0.09)}" fill="${NUC.c}"/>`).join('');

/* ---------- চিত্র ১.৬ অ্যামিবা ----------
   opt: lobes, t, cv (contractile vacuole 0..1 full), food: [[angle, f, r]] extra food vacuoles, uroid true/false.
   returns { s, P } with P the points the labels point at */
const AMO_LOBES = [[-0.95, 0.42, 0.32], [-0.15, 0.55, 0.3], [0.75, 0.38, 0.3], [1.9, 0.22, 0.35], [-2.0, 0.2, 0.3]];
function amoebaFig(cx, cy, R, opt = {}) {
  const L = opt.lobes || AMO_LOBES, t = opt.t || 0, sy = 0.85, o = opt.o === undefined ? 1 : opt.o;
  if (o <= 0) return { s: '', P: {} };
  const ecto = R * 0.11, gel = R * 0.22;
  let s = `<g opacity="${cl(o).toFixed(2)}"><path d="${amoPath(cx, cy + R * 0.05, R, L, t, 0, sy)}" fill="#000" opacity=".1"/>`;
  s += `<path d="${amoPath(cx, cy, R, L, t, 0, sy)}" fill="#f7fbfe" stroke="${AM.mem}" stroke-width="6"/>`;                     /* ectoplasm: clear outer layer */
  s += `<path d="${amoPath(cx, cy, R, L, t, ecto, sy)}" fill="${AM.band}" stroke="${AM.mem}" stroke-width="2" stroke-dasharray="6 6" opacity=".95"/>`;   /* plasmagel */
  s += `<path d="${amoPath(cx, cy, R, L, t, gel, sy)}" fill="${AM.in}"/>`;                                                       /* plasmasol */
  s += granules(cx, cy, R, L, 90, AM.dot, 11, t, gel, sy);
  /* uroid: a wrinkled knob at the back (angle pi) */
  const [ux, uy] = amoPt(cx, cy, R, L, Math.PI, 1, 0, t, sy);
  if (opt.uroid !== false) for (let i = 0; i < 4; i++) s += `<path d="M ${F(ux + 10)} ${F(uy - 26 + i * 16)} q -14 6 -2 12" fill="none" stroke="${AM.mem}" stroke-width="3"/>`;
  const P = {};
  P.nuc = [cx - R * 0.12, cy + R * 0.05]; s += nucleus(P.nuc[0], P.nuc[1], R * 0.17);
  P.food = [cx + R * 0.3, cy - R * 0.22]; s += foodVac(P.food[0], P.food[1], R * 0.12);
  s += foodVac(cx + R * 0.05, cy + R * 0.35, R * 0.1);
  (opt.food || []).forEach(([a, f, r]) => { const [x, y] = amoPt(cx, cy, R, L, a, f, 0, t, sy); s += foodVac(x, y, R * r); });
  P.water = [cx - R * 0.38, cy - R * 0.25]; s += waterVac(P.water[0], P.water[1], R * 0.07) + waterVac(cx + R * 0.15, cy + R * 0.05, R * 0.055) + waterVac(cx - R * 0.15, cy - R * 0.42, R * 0.05);
  const cv = opt.cv === undefined ? 0.8 : cl(opt.cv), cvr = R * (0.05 + 0.11 * cv);
  P.cv = [cx - R * 0.55, cy + R * 0.2]; s += `<circle cx="${F(P.cv[0])}" cy="${F(P.cv[1])}" r="${F(cvr)}" fill="#ffffff" stroke="${AM.deep}" stroke-width="4"/>`;
  for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; s += `<line x1="${F(P.cv[0] + cvr * 1.1 * Math.cos(a))}" y1="${F(P.cv[1] + cvr * 1.1 * Math.sin(a))}" x2="${F(P.cv[0] + (cvr + R * 0.06) * Math.cos(a))}" y2="${F(P.cv[1] + (cvr + R * 0.06) * Math.sin(a))}" stroke="${AM.mem}" stroke-width="3" opacity="${(0.3 + 0.7 * cv).toFixed(2)}"/>`; }
  P.pseudo = amoPt(cx, cy, R, L, L[1][0], 0.93, 0, t, sy);
  P.ecto = amoPt(cx, cy, R, L, -1.5, 1, ecto * 0.5, t, sy);
  P.gel = amoPt(cx, cy, R, L, 2.6, 1, ecto + (gel - ecto) * 0.5, t, sy);
  P.sol = [cx + R * 0.05, cy - R * 0.05 - R * 0.0]; P.sol = amoPt(cx, cy, R, L, 1.25, 0.55, 0, t, sy);
  P.mem = amoPt(cx, cy, R, L, 0.35, 1, 0, t, sy);
  P.uroid = [ux, uy];
  return { s: s + '</g>', P };
}

/* ---------- চিত্র ১.৭ এন্টামিবা ---------- an oval body with a blunt pseudopod to the right; returns { s, P } */
function entaFig(cx, cy, R, opt = {}) {
  const t = opt.t || 0, o = opt.o === undefined ? 1 : opt.o; if (o <= 0) return { s: '', P: {} };
  const L = opt.lobes || [[0.0, 0.32, 0.38], [Math.PI, -0.05, 0.6], [1.57, -0.12, 0.5], [-1.57, -0.12, 0.5]], sy = 0.68, ecto = R * 0.16;
  let s = `<g opacity="${cl(o).toFixed(2)}"><path d="${amoPath(cx, cy + R * 0.05, R, L, t, 0, sy)}" fill="#000" opacity=".1"/>`;
  s += `<path d="${amoPath(cx, cy, R, L, t * 0.6, 0, sy)}" fill="#fff8fc" stroke="${EN.mem}" stroke-width="7"/>`;
  s += `<path d="${amoPath(cx, cy, R, L, t * 0.6, ecto, sy)}" fill="${EN.in}" stroke="${EN.mem}" stroke-width="2.5" stroke-dasharray="7 6"/>`;
  s += granules(cx, cy, R, L, 110, EN.dot, 23, t * 0.6, ecto, sy);
  const P = {};
  /* the nucleus: a ring of chromatin beads on its edge, a central dot, fine spokes (as drawn in the book) */
  P.nuc = [cx - R * 0.42, cy - R * 0.08]; const nr = R * 0.17;
  s += `<circle cx="${F(P.nuc[0])}" cy="${F(P.nuc[1])}" r="${F(nr)}" fill="#fdf3fa" stroke="${NUC.c}" stroke-width="4"/>`;
  for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; s += `<line x1="${F(P.nuc[0])}" y1="${F(P.nuc[1])}" x2="${F(P.nuc[0] + nr * 0.85 * Math.cos(a))}" y2="${F(P.nuc[1] + nr * 0.85 * Math.sin(a))}" stroke="${NUC.b}" stroke-width="2"/><circle cx="${F(P.nuc[0] + nr * 0.88 * Math.cos(a))}" cy="${F(P.nuc[1] + nr * 0.88 * Math.sin(a))}" r="${F(nr * 0.1)}" fill="${NUC.c}"/>`; }
  s += `<circle cx="${F(P.nuc[0])}" cy="${F(P.nuc[1])}" r="${F(nr * 0.18)}" fill="${NUC.c}"/>`;
  /* food vacuoles: with red blood cells (red discs, pale centre) and with bacteria (small teal rods) */
  const rbc = (x, y, r) => `<circle cx="${F(x)}" cy="${F(y)}" r="${F(r)}" fill="#d63a3a" stroke="#8b1d1d" stroke-width="3"/><circle cx="${F(x)}" cy="${F(y)}" r="${F(r * 0.45)}" fill="#ef8a8a"/>`;
  const fv = (x, y, r) => `<circle cx="${F(x)}" cy="${F(y)}" r="${F(r)}" fill="#fffafd" stroke="${EN.mem}" stroke-width="3"/>`;
  P.rbc = [cx + R * 0.15, cy + R * 0.25]; s += fv(P.rbc[0], P.rbc[1], R * 0.14) + rbc(P.rbc[0], P.rbc[1], R * 0.09);
  s += fv(cx - R * 0.05, cy - R * 0.3, R * 0.12) + rbc(cx - R * 0.05, cy - R * 0.3, R * 0.075);
  P.food = [cx + R * 0.45, cy - R * 0.2]; s += fv(P.food[0], P.food[1], R * 0.14);
  P.bact = [cx - R * 0.15, cy + R * 0.35]; s += fv(P.bact[0], P.bact[1], R * 0.13);
  [[P.food, 0.3], [P.bact, -0.6]].forEach(([q, a0]) => { for (let i = 0; i < 3; i++) { const a = a0 + i * 1.1; s += `<rect x="${F(q[0] + R * 0.06 * Math.cos(a) - R * 0.045)}" y="${F(q[1] + R * 0.06 * Math.sin(a) - R * 0.016)}" width="${F(R * 0.09)}" height="${F(R * 0.032)}" rx="${F(R * 0.016)}" fill="#3FB8A8" stroke="#145C54" stroke-width="2" transform="rotate(${F(a * 57)},${F(q[0] + R * 0.06 * Math.cos(a))},${F(q[1] + R * 0.06 * Math.sin(a))})"/>`; } });
  P.pseudo = amoPt(cx, cy, R, L, 0, 0.92, 0, t * 0.6, sy);
  P.mem = amoPt(cx, cy, R, L, -1.2, 1, 0, t * 0.6, sy);
  P.ecto = amoPt(cx, cy, R, L, 2.3, 1, ecto * 0.5, t * 0.6, sy);
  P.endo = amoPt(cx, cy, R, L, 1.0, 0.5, 0, t * 0.6, sy);
  return { s: s + '</g>', P };
}

/* ---------- the cyst: round, a thick hard wall (two rings), nuclei inside (n), w = wall 0..1 ---------- */
function cystPic(cx, cy, R, n = 1, w = 1, o = 1) {
  if (o <= 0) return ''; let s = `<g opacity="${cl(o).toFixed(2)}"><circle cx="${F(cx)}" cy="${F(cy + R * 0.06)}" r="${F(R)}" fill="#000" opacity=".1"/>`;
  s += `<circle cx="${F(cx)}" cy="${F(cy)}" r="${F(R)}" fill="${EN.in}" stroke="${EN.mem}" stroke-width="5"/>` + granules(cx, cy, R * 0.82, [], 50, EN.dot, 31, 0, 0, 1);
  if (w > 0) s += `<circle cx="${F(cx)}" cy="${F(cy)}" r="${F(R + 10)}" fill="none" stroke="${EN.deep}" stroke-width="${F(4 + 14 * w)}" opacity="${cl(w).toFixed(2)}"/><circle cx="${F(cx)}" cy="${F(cy)}" r="${F(R + 10)}" fill="none" stroke="#f3b6d8" stroke-width="${F(3 * w)}" opacity="${cl(w).toFixed(2)}"/>`;
  const pos = [[0, 0], [-0.35, -0.2], [0.35, 0.2], [-0.2, 0.35]];
  for (let i = 0; i < n; i++) { const [a, b] = n === 1 ? [0, 0] : pos[i]; s += `<circle cx="${F(cx + a * R)}" cy="${F(cy + b * R)}" r="${F(R * 0.17)}" fill="#fdf3fa" stroke="${NUC.c}" stroke-width="3"/><circle cx="${F(cx + a * R)}" cy="${F(cy + b * R)}" r="${F(R * 0.04)}" fill="${NUC.c}"/>`; }
  return s + '</g>';
}

/* ---------- চিত্র ১.৮ বহুভাজন: one picture at stage k (0..3) ----------
   0..1: the amoeboid cell rounds up and its nucleus breaks into many chromatin grains;
   1..2: each grain gathers a little cytoplasm round it: a spore (অণুবীজ);
   2..3: the wall opens and the spores come out as small entamoebae. returns { s, P } */
const SPN = 13, SPP = [...Array(SPN)].map((_, i) => { const r = Math.sqrt((i + 0.5) / SPN) * 0.72, a = i * 2.39996; return [r * Math.cos(a), r * Math.sin(a)]; });
function fissionPic(cx, cy, R, k, t = 0, o = 1) {
  if (o <= 0) return { s: '', P: {} }; const P = {};
  const a = cl(k), b = cl(k - 1), c = cl(k - 2);
  let s = `<g opacity="${cl(o).toFixed(2)}">`;
  if (c < 1) {
    const L = [[0.0, 0.45 * (1 - a), 0.4], [-2.2, 0.35 * (1 - a), 0.4], [2.1, 0.3 * (1 - a), 0.35]];
    const op = 1 - ease(cl(c * 1.6));
    s += `<g opacity="${op.toFixed(2)}"><path d="${amoPath(cx, cy, R, L, t, 0, 0.9)}" fill="${EN.in}" stroke="${EN.mem}" stroke-width="6"/>` + granules(cx, cy, R, L, 50, EN.dot, 41, t, R * 0.1, 0.9);
    if (a > 0.2) s += `<circle cx="${F(cx)}" cy="${F(cy)}" r="${F(R * 1.02 + 6)}" fill="none" stroke="${EN.deep}" stroke-width="${F(3 + 6 * a)}" opacity="${(cl((a - 0.2) / 0.5) * (1 - c)).toFixed(2)}" stroke-dasharray="${c > 0 ? '30 22' : 'none'}"/>`;
    s += '</g>';
    if (a < 0.4) { const f = 1 - a / 0.4; P.nuc = [cx - R * 0.1, cy]; s += `<g opacity="${f.toFixed(2)}">` + nucleus(P.nuc[0], P.nuc[1], R * 0.24) + '</g>'; }
  }
  /* chromatin grains spread from the centre, then become spores; then the spores leave as small entamoebae */
  P.grain = [cx + SPP[5][0] * R, cy + SPP[5][1] * R]; P.spore = P.grain;
  SPP.forEach(([u, v], i) => { const sp = ease(cl((a - 0.25) / 0.75)); if (sp <= 0) return;
    let x = cx + u * R * sp, y = cy + v * R * sp;
    if (c > 0) { const ang = Math.atan2(v, u) || i, d = ease(c) * R * (0.9 + 0.5 * (i % 3) / 2); x += d * Math.cos(ang); y += d * Math.sin(ang); }
    if (b > 0) { const rr = R * 0.12 * ease(b) * (1 + 0.35 * c);
      if (c > 0.3) s += `<path d="${amoPath(x, y, rr * 1.15, [[Math.atan2(v, u), 0.5 * c, 0.5]], t + i, 0, 0.85)}" fill="${EN.in}" stroke="${EN.mem}" stroke-width="3"/>`;
      else s += `<circle cx="${F(x)}" cy="${F(y)}" r="${F(rr)}" fill="${EN.f}" stroke="${EN.mem}" stroke-width="3"/>`; }
    s += `<circle cx="${F(x)}" cy="${F(y)}" r="${F(R * 0.045)}" fill="${NUC.c}"/>`;
    if (i === 5) P.spore = [x, y]; if (i === 0) P.baby = [x, y]; });
  return { s: s + '</g>', P };
}

/* ---------- ছত্রাক under the microscope: bread mould. grow 0..1: threads spread, stalks rise, black heads swell ---------- */
function mouldPic(cx, cy, R, grow = 1, t = 0, o = 1) {
  if (o <= 0) return ''; let s = `<g opacity="${cl(o).toFixed(2)}">`, sd = 17; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const g1 = ease(cl(grow / 0.5)), g2 = ease(cl((grow - 0.35) / 0.4)), g3 = ease(cl((grow - 0.6) / 0.4));
  /* the threads: a wavy web along the bottom third */
  const base = cy + R * 0.45;
  for (let i = 0; i < 9; i++) { const y0 = base + (rnd() - 0.5) * R * 0.35, x0 = cx - R, L = 2 * R; let p = '';
    for (let j = 0; j <= 40; j++) { const u = j / 40; p += (j ? ' L ' : 'M ') + F(x0 + u * L * g1) + ' ' + F(y0 + 18 * Math.sin(u * 9 + i * 2) + 10 * Math.sin(u * 23 + i)); }
    s += `<path d="${p}" fill="none" stroke="#9a9378" stroke-width="9" stroke-linecap="round" opacity=".55"/><path d="${p}" fill="none" stroke="#f6f2e4" stroke-width="5" stroke-linecap="round"/>`; }
  /* upright stalks with round heads full of black spores */
  for (let i = 0; i < 8; i++) { const x = cx - R * 0.8 + i * R * 0.23 + (rnd() - 0.5) * 30, h = R * (0.45 + 0.4 * rnd()) * g2, y0 = base + (rnd() - 0.5) * R * 0.2, sw = 8 * Math.sin(t * 0.5 + i);
    if (h <= 2) continue;
    s += `<path d="M ${F(x)} ${F(y0)} Q ${F(x + sw)} ${F(y0 - h * 0.5)} ${F(x + sw * 0.5)} ${F(y0 - h)}" fill="none" stroke="#9a9378" stroke-width="10" opacity=".55"/><path d="M ${F(x)} ${F(y0)} Q ${F(x + sw)} ${F(y0 - h * 0.5)} ${F(x + sw * 0.5)} ${F(y0 - h)}" fill="none" stroke="#f6f2e4" stroke-width="6"/>`;
    for (let k = -2; k <= 2; k++) s += `<line x1="${F(x)}" y1="${F(y0)}" x2="${F(x + k * 12)}" y2="${F(y0 + 22)}" stroke="#d9d3bf" stroke-width="3"/>`;
    const hr = R * 0.085 * g3; if (hr > 1) { const hx = x + sw * 0.5, hy = y0 - h - hr * 0.8;
      s += `<circle cx="${F(hx)}" cy="${F(hy)}" r="${F(hr)}" fill="#2a2a2e" stroke="#0d0d10" stroke-width="3"/><circle cx="${F(hx - hr * 0.35)}" cy="${F(hy - hr * 0.35)}" r="${F(hr * 0.28)}" fill="#7d8796" opacity=".7"/>`;
      for (let d = 0; d < 6; d++) { const a = rnd() * 6.28, r = hr * (0.4 + 0.5 * rnd()); s += `<circle cx="${F(hx + r * Math.cos(a))}" cy="${F(hy + r * Math.sin(a))}" r="${F(hr * 0.1)}" fill="#55595f"/>`; } } }
  return s + '</g>';
}

/* ---------- শৈবাল of three colours ---------- */
/* red: fine branched fronds from one point at the bottom */
function redAlga(x, y, s, t = 0, o = 1) {
  if (o <= 0) return ''; let out = `<g opacity="${cl(o).toFixed(2)}">`;
  const br = (x0, y0, a, L, d) => { if (d > 4 || L < 6) return; const x1 = x0 + L * Math.cos(a), y1 = y0 + L * Math.sin(a);
    out += `<line x1="${F(x0)}" y1="${F(y0)}" x2="${F(x1)}" y2="${F(y1)}" stroke="${d < 2 ? '#8e1f33' : '#c23b4e'}" stroke-width="${F(Math.max(2.5, 9 - 2 * d))}" stroke-linecap="round"/>`;
    br(x1, y1, a - 0.45 + 0.05 * Math.sin(t + d), L * 0.72, d + 1); br(x1, y1, a + 0.4 + 0.05 * Math.cos(t + d), L * 0.68, d + 1); };
  [-0.35, 0, 0.35].forEach(da => br(x, y, -Math.PI / 2 + da, s * 0.36, 0));
  return out + '</g>';
}
/* brown: a long wavy blade on a short stalk with a holdfast (a sea plant drawn as the alga itself) */
function brownAlga(x, y, s, t = 0, o = 1) {
  if (o <= 0) return ''; let L = '', Rt = '';
  for (let i = 0; i <= 30; i++) { const u = i / 30, yy = y - s * 0.15 - u * s * 0.85, w = s * 0.13 * Math.sin(Math.PI * Math.min(1, u * 1.15)) + 2, sw = s * 0.06 * Math.sin(u * 4 + t * 0.6);
    L += (i ? ' L ' : 'M ') + F(x + sw - w * (1 + 0.15 * Math.sin(u * 30))) + ' ' + F(yy); Rt = ` L ${F(x + sw + w * (1 + 0.15 * Math.cos(u * 30)))} ${F(yy)}` + Rt; }
  return `<g opacity="${cl(o).toFixed(2)}"><path d="M ${F(x - 18)} ${F(y)} q 18 -16 36 0" fill="#5a4a1e" stroke="#3b3012" stroke-width="3"/><line x1="${F(x)}" y1="${F(y - 6)}" x2="${F(x)}" y2="${F(y - s * 0.16)}" stroke="#6d5a22" stroke-width="8"/>` +
    `<path d="${L}${Rt} Z" fill="#8a7a2e" stroke="#4f4314" stroke-width="4"/><path d="M ${F(x)} ${F(y - s * 0.16)} L ${F(x + s * 0.03)} ${F(y - s * 0.95)}" stroke="#b8a65a" stroke-width="3" opacity=".7"/></g>`;
}
/* a 2D mushroom (the part of a ছত্রাক we see), for the end card */
function mushPic(x, y, s, o = 1) {
  if (o <= 0) return '';
  return `<g opacity="${cl(o).toFixed(2)}"><path d="M ${F(x - s * 0.12)} ${F(y)} L ${F(x - s * 0.09)} ${F(y - s * 0.45)} L ${F(x + s * 0.09)} ${F(y - s * 0.45)} L ${F(x + s * 0.12)} ${F(y)} Z" fill="#efe7d6" stroke="#9a8a6a" stroke-width="4"/>` +
    `<path d="M ${F(x - s * 0.5)} ${F(y - s * 0.42)} Q ${F(x - s * 0.48)} ${F(y - s * 0.95)} ${F(x)} ${F(y - s * 0.95)} Q ${F(x + s * 0.48)} ${F(y - s * 0.95)} ${F(x + s * 0.5)} ${F(y - s * 0.42)} Z" fill="#f6f1e6" stroke="#9a8a6a" stroke-width="5"/>` +
    `<path d="M ${F(x - s * 0.5)} ${F(y - s * 0.42)} L ${F(x + s * 0.5)} ${F(y - s * 0.42)}" stroke="#b8a27a" stroke-width="8"/><ellipse cx="${F(x - s * 0.15)}" cy="${F(y - s * 0.78)}" rx="${F(s * 0.12)}" ry="${F(s * 0.05)}" fill="#fff" opacity=".7"/></g>`;
}
