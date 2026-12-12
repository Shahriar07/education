/* Pouring water, computed (user's note, 2026-12-04, ৪ক: the water must lie level in the tipped glass, gather at its lower side
   and leave from the very edge of the lip, curving a little outward and then down into the glass below).

   1. Water in a tipped cylinder keeps a level surface (gravity). In the cylinder's own frame the world "up" is
      u = (sin rz, cos rz, 0) for a turn rz about z, and the water is the part of the inside with p·u <= c.
      The inside is a convex prism (N sides), so cutting it by that plane is a convex clip; its volume comes from the
      divergence theorem (sum of a·(b×c)/6 over the outward triangles), and c is found by bisection.
   2. The glass holds at most the water below its lowest lip point; tipping it further, the rest spills:
      remaining = min(V0, capacity(θ)), so the pour follows the tilt as it does in the hand.
   3. The water leaves the lowest lip point with a small horizontal speed v0 and falls freely:
      x = x_lip + d v0 τ, y = y_lip − ½ g τ²  (g = 9.8 m/s²). The glass is held so that this curve lands in the middle
      of the glass below, its lip POUR.above above that glass's rim.
   4. The stream thins as it speeds up (flow = area × speed): r = r0 √(v0 / v), v = √(v0² + (g τ)²). */
const POUR = { g: 9.8, v0: 0.10, above: 0.03, N: 40, thMax: 1.75 };
/* the sources: inner radius r, inner bottom b, top H (all in the container's own frame, bottom at 0), lip radius lipR */
const PSRC = {
  wide: { r: GLS.wide.R - 0.0003, b: GLS.B, H: GLS.wide.H, lipR: GLS.wide.R + 0.002 },
  narrow: { r: GLS.narrow.R - 0.0003, b: GLS.B, H: GLS.narrow.H, lipR: GLS.narrow.R + 0.002 },
  jar0: { r: 0.022 - 0.0003, b: 0.008, H: 0.246, lipR: 0.0235 }
};

/* the inside of the container as outward-wound polygons */
function pPrism(s) {
  const N = POUR.N, P = (k, y) => { const a = 2 * Math.PI * k / N; return [s.r * Math.cos(a), y, s.r * Math.sin(a)]; }, f = [], bot = [], top = [];
  for (let k = 0; k < N; k++) { f.push([P(k, s.b), P(k, s.H), P(k + 1, s.H), P(k + 1, s.b)]); bot.push(P(k, s.b)); top.push(P(N - k, s.H)); }
  f.push(bot, top); return f;
}
const pDot = (p, u) => p[0] * u[0] + p[1] * u[1] + p[2] * u[2];
/* keep the side p·u <= c of every face; return the kept faces and the points on the cut */
function pClip(faces, u, c) {
  const out = [], cut = [];
  faces.forEach(f => { const q = [];
    for (let i = 0; i < f.length; i++) { const A = f[i], B = f[(i + 1) % f.length], da = pDot(A, u) - c, db = pDot(B, u) - c;
      if (da <= 0) q.push(A);
      if ((da < 0 && db > 0) || (da > 0 && db < 0)) { const k = da / (da - db), X = [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k, A[2] + (B[2] - A[2]) * k]; q.push(X); cut.push(X); } }
    if (q.length >= 3) out.push(q); });
  /* the water surface: the cut points in order round their middle, wound so its normal is +u */
  if (cut.length >= 3) { const e1 = [0, 0, 1], e2 = [u[1], -u[0], 0], m = [0, 1, 2].map(j => cut.reduce((a, p) => a + p[j], 0) / cut.length);
    const srt = cut.map(p => [Math.atan2(pDot([p[0] - m[0], p[1] - m[1], p[2] - m[2]], e2), pDot([p[0] - m[0], p[1] - m[1], p[2] - m[2]], e1)), p]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
    const cap = []; srt.forEach(p => { const l = cap[cap.length - 1]; if (!l || Math.hypot(p[0] - l[0], p[1] - l[1], p[2] - l[2]) > 1e-7) cap.push(p); });
    if (cap.length >= 3) out.push(cap); }
  return out;
}
const pVol = faces => Math.abs(faces.reduce((s, f) => { for (let i = 1; i + 1 < f.length; i++) { const a = f[0], b = f[i], c = f[i + 1];
  s += a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0]); } return s; }, 0) / 6);
const pUp = rz => [Math.sin(rz), Math.cos(rz), 0];
/* the lowest lip point gives the most the tipped container can hold (ml) */
function pCap(s, rz) { const u = pUp(rz), c = s.H * u[1] - s.r * Math.abs(u[0]); return pVol(pClip(pPrism(s), u, c)) * 1e6; }
/* the water body (outward polygons, container frame) for ml millilitres at a turn rz */
function pWater(s, rz, ml) {
  const u = pUp(rz), pr = pPrism(s), V = ml * 1e-6; let lo = -1, hi = 1;
  for (let i = 0; i < 40; i++) { const c = (lo + hi) / 2; if (pVol(pClip(pr, u, c)) < V) lo = c; else hi = c; }
  return pClip(pr, u, (lo + hi) / 2);
}
/* the angle where the water first reaches the lip */
function pSpill(s, ml) { let lo = 0, hi = Math.PI / 2; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (pCap(s, -m) > ml) lo = m; else hi = m; } return lo; }
const _spill = {};
/* the tilt for a pour progress g (0..1): quickly to just before spilling, then steadily on to POUR.thMax, so the water goes over in the last 70 % */
function pTilt(src, ml, g) { const k = src + ml, s = _spill[k] !== undefined ? _spill[k] : (_spill[k] = pSpill(PSRC[src], ml)), a = Math.max(0, s - 0.1);
  return a * ease(cl(g / 0.3)) + (POUR.thMax - a) * ease(cl((g - 0.3) / 0.7)); }

/* one pour. o = { src: 'wide'|'narrow'|'jar0', V0 (ml in the source), d (+1 pours towards +x, −1 towards −x),
     th (tilt shown, rad), thR (tilt reached so far: sets what is left), thP (thR one frame earlier, for the flow rate), k (0 on the bench .. 1 held at the pour),
     rest: {x, z}, tgt: {x, z, top (rim height above the bench), ml0 (water already there), lvl: ml => water height above the bench}, flowing (false while being put back) }
   returns { pose: {x, y, z, rz, tilt: {src, ml}}, left, poured, stream } (bench-local) */
function pourSim(o) {
  const s = PSRC[o.src], rz = -o.d * o.th;
  const left = Math.min(o.V0, pCap(s, -o.d * o.thR)), leftP = Math.min(o.V0, pCap(s, -o.d * o.thP)), poured = o.V0 - left, rate = (leftP - left) * 30;
  const yW = o.tgt.lvl(o.tgt.ml0 + poured), yL = o.tgt.top + POUR.above, T = Math.sqrt(2 * Math.max(yL - yW, 0.001) / POUR.g);
  const L = [o.tgt.x - o.d * POUR.v0 * T, yL, o.tgt.z];
  const c = Math.cos(rz), sn = Math.sin(rz), lx = o.d * s.lipR, ly = s.H, lip = [lx * c - ly * sn, lx * sn + ly * c];
  const k = cl(o.k), bx = L[0] - lip[0], by = L[1] - lip[1];
  const pose = { x: o.rest.x + (bx - o.rest.x) * k, y: by * k, z: o.rest.z + (L[2] - o.rest.z) * k, rz, tilt: { src: o.src, ml: left } };
  let stream = null;
  if (o.flowing !== false && k > 0.999 && rate > 1 && left > 0.05) {
    const r0 = 0.0016 + 0.0028 * Math.sqrt(Math.min(1, rate / 120)), pts = [], r = [];
    for (let i = 0; i <= 20; i++) { const tau = T * i / 20; pts.push([L[0] + o.d * POUR.v0 * tau, yL - 0.5 * POUR.g * tau * tau, L[2]]); r.push(Math.max(0.0013, r0 * Math.sqrt(POUR.v0 / Math.hypot(POUR.v0, POUR.g * tau)))); }
    stream = { pts, r };
  }
  return { pose, left, poured, stream };
}
/* a pour driven by a progress f (0..1) through its window and the same one frame earlier (fP): lift and tip over 0..0.85
   (the water goes over in the last 70 % of that), then the empty container is set back on the bench over 0.88..1 */
function pourAt(o, f, fP) {
  const g = cl(f / 0.85), gP = cl(fP / 0.85), back = ease(cl((f - 0.88) / 0.12)), thR = pTilt(o.src, o.V0, g);
  const r = pourSim(Object.assign({}, o, { th: thR * (1 - back), thR, thP: pTilt(o.src, o.V0, gP), k: ease(cl(g / 0.25)) * (1 - back), flowing: back === 0 }));
  r.pose.y += 0.1 * Math.sin(Math.PI * back);   // carried back over the other glass's rim, not through it
  return r;
}
/* progress through a share [a, b] of sentence i, as a function of time */
const pWin = (S, i, a, b) => tt => { const A = S.A(i), D = S.A(i + 1) - A; return cl((tt - A - a * D) / ((b - a) * D)); };
/* rim heights and water levels of the targets */
const MC_TOP = cap => MC.Y0 + mlH(cap, MC[cap].TOP) + 0.012;
const mcLvl = cap => ml => MC.Y0 + mlH(cap, ml);
const glLvl = kind => ml => GLS.B + ml * 1e-6 / (Math.PI * GLS[kind].R * GLS[kind].R);
