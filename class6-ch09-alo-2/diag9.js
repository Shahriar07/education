/* Chapter 9, video 2: the 2D diagrams of scene 6 (why it happens), drawn on the SVG and HTML layers. Every ray is computed
   with the law of reflection, r = d - 2 (d.n) n, in screen coordinates (x to the right, y down). Rule 07: words and point
   names at least 56 px, lines at least 6 px. Colours as in the plan: light yellow, normal white dashed, distance green. */
const D9 = {
  refl: (d, n) => { const k = d[0] * n[0] + d[1] * n[1]; return [d[0] - 2 * k * n[0], d[1] - 2 * k * n[1]]; },
  unit: v => { const l = Math.hypot(v[0], v[1]); return [v[0] / l, v[1] / l]; },
  dash: (x1, y1, x2, y2, o = 1, c = '#fff', w = 6) => o > 0 ? `<line x1="${F(x1)}" y1="${F(y1)}" x2="${F(x2)}" y2="${F(y2)}" stroke="${c}" stroke-width="${w}" stroke-dasharray="16 12" stroke-linecap="round" opacity="${cl(o).toFixed(2)}"/>` : '',
  dot: (x, y, o = 1, c = '#fff', r = 10) => o > 0 ? `<circle cx="${F(x)}" cy="${F(y)}" r="${r}" fill="${c}" stroke="#0f1b3d" stroke-width="4" opacity="${cl(o).toFixed(2)}"/>` : '',
  /* a point name in a dark pill, at least 56 px */
  name: (x, y, s, o = 1, c = '#fff', size = 58) => o > 0 ? `<div class="abs" style="left:${F(x - 60)}px;width:120px;top:${F(y)}px;transform:translateY(-50%);text-align:center;opacity:${cl(o).toFixed(2)};color:${c};font-weight:700;font-size:${size}px;font-family:Arial,sans-serif;text-shadow:0 3px 0 rgba(0,0,0,.5)">${s}</div>` : '',
  mirrorLine: (x1, y1, x2, y2, o = 1, side = 1) => {   /* a silver line with hatching on its back side (side = which side of the line, ±1) */
    if (o <= 0) return ''; const L = Math.hypot(x2 - x1, y2 - y1), u = [(x2 - x1) / L, (y2 - y1) / L], n = [-u[1] * side, u[0] * side];
    let s = `<line x1="${F(x1)}" y1="${F(y1)}" x2="${F(x2)}" y2="${F(y2)}" stroke="${COL9B.mirror}" stroke-width="10" stroke-linecap="round" opacity="${cl(o).toFixed(2)}"/>`;
    for (let k = 14; k < L - 6; k += 26) { const px = x1 + u[0] * k, py = y1 + u[1] * k; s += `<line x1="${F(px + n[0] * 6)}" y1="${F(py + n[1] * 6)}" x2="${F(px + n[0] * 26 - u[0] * 16)}" y2="${F(py + n[1] * 26 - u[1] * 16)}" stroke="#9fb2bd" stroke-width="5" stroke-linecap="round" opacity="${cl(o).toFixed(2)}"/>`; }
    return s;
  },
};

/* case 1: a smooth surface and a crumpled one, each in a box at (ox, oy) (the surface's middle), with the same five
   parallel rays at 40° from the vertical. q = {inP, normals, outP, o, k (scale)} */
function case1(ox, oy, rough, q) {
  const k = q.k || 1, o = q.o === undefined ? 1 : q.o, a = 40 * Math.PI / 180, d = [Math.sin(a), Math.cos(a)];
  /* the surface: smooth = a straight line; rough = a fixed zigzag (x, y) in px before scaling */
  const pts = rough ? [[-300, 0], [-230, -26], [-170, 18], [-110, -30], [-50, 22], [10, -24], [70, 20], [130, -28], [190, 16], [250, -20], [300, 0]] : [[-300, 0], [300, 0]];
  const P = p => [ox + p[0] * k, oy + p[1] * k];
  let s = `<polyline points="${pts.map(p => P(p).map(F).join(',')).join(' ')}" fill="none" stroke="${rough ? '#e8e2d2' : COL9B.mirror}" stroke-width="${F(10 * Math.max(0.7, k))}" stroke-linejoin="round" opacity="${cl(o).toFixed(2)}"/>`;
  const hits = rough ? [-250, -140, 260] : [-120, 0, 120];   /* on the crumpled surface: hit points whose rays leave straight up, 37° left and 84° right */
  hits.forEach(hx => {
    let hy = 0, n = [0, -1];
    if (rough) { for (let i = 0; i < pts.length - 1; i++) if (hx >= pts[i][0] && hx <= pts[i + 1][0]) { const [x1, y1] = pts[i], [x2, y2] = pts[i + 1]; hy = y1 + (y2 - y1) * (hx - x1) / (x2 - x1); n = D9.unit([y2 - y1, -(x2 - x1)]); if (n[1] > 0) n = [-n[0], -n[1]]; } }
    /* the incoming ray is aimed at the hit point, so the five rays stay parallel */
    const L = 260, A = [hx - d[0] * L, hy - d[1] * L], r = D9.refl(d, n), B = [hx + r[0] * 240, hy + r[1] * 240];
    const [ax, ay] = P(A), [hx2, hy2] = P([hx, hy]), [bx, by] = P(B);
    s += ray9b(ax, ay, hx2, hy2, q.inP === undefined ? 1 : q.inP, COL9B.light, Math.max(6, 8 * k), o);
    if ((q.inP === undefined ? 1 : q.inP) >= 1) s += ray9b(hx2, hy2, bx, by, q.outP === undefined ? 1 : q.outP, COL9B.light, Math.max(6, 8 * k), o);
    if (q.normals > 0) { const [nx, ny] = P([hx + n[0] * 110, hy + n[1] * 110]); s += D9.dash(hx2, hy2, hx2 + (nx - hx2) * cl(q.normals), hy2 + (ny - hy2) * cl(q.normals), o * cl(q.normals), '#fff', Math.max(6, 6 * k)); }
  });
  return s;
}

/* fig 9.9: the image of a point O in a plane mirror MM′. The mirror is the vertical line x = mx; I is O reflected in it;
   A and B are where the lines from I to the two edges of the eye's pupil (C, D) cross the mirror, so OA → AC and OB → BD
   obey the law of reflection. q = {inP, outP, back (dashed lines to I), I (its name and dot), dist (the two distances)} */
function fig99(q, k = 1, ox = 0, oy = 0) {
  const T = (x, y) => [ox + x * k, oy + y * k], mx = 1060, O = [690, 360], I = [2 * mx - O[0], O[1]], E = [690, 780], C = [E[0] + 70, E[1] - 62], Dp = [E[0] + 70, E[1] + 62];
  const onMirror = p => { const t = (mx - I[0]) / (p[0] - I[0]); return [mx, I[1] + (p[1] - I[1]) * t]; };
  const A = onMirror(C), B = onMirror(Dp), o = q.o === undefined ? 1 : q.o;
  const P = p => T(p[0], p[1]);
  let s = D9.mirrorLine(...P([mx, 200]), ...P([mx, 900]), o, 1), u = '';
  const w = Math.max(6, 9 * k);
  [[A, C], [B, Dp]].forEach(([M, Q]) => { s += ray9b(...P(O), ...P(M), q.inP === undefined ? 1 : q.inP, COL9B.light, w, o); if ((q.inP === undefined ? 1 : q.inP) >= 1) s += ray9b(...P(M), ...P(Q), q.outP === undefined ? 1 : q.outP, COL9B.light, w, o); });
  if (q.back > 0) [A, B].forEach(M => { const [x1, y1] = P(M), [x2, y2] = P(I); s += D9.dash(x1, y1, x1 + (x2 - x1) * cl(q.back), y1 + (y2 - y1) * cl(q.back), o, '#ffffff', Math.max(6, 6 * k)); });
  s += D9.dot(...P(O), o, Y) + eye(...P([E[0] - 36, E[1]]), 0.62 * k, 30, 0, o);
  if (q.I > 0) s += D9.dot(...P(I), o * cl(q.I), '#fff');
  if (q.dist > 0) { const yy = O[1] - 60, g = cl(q.dist); s += `<line x1="${F(P([mx, yy])[0])}" y1="${F(P([0, yy])[1])}" x2="${F(P([mx - (mx - O[0]) * g, yy])[0])}" y2="${F(P([0, yy])[1])}" stroke="#6BD66B" stroke-width="${F(w)}"/><line x1="${F(P([mx, yy])[0])}" y1="${F(P([0, yy])[1])}" x2="${F(P([mx + (I[0] - mx) * g, yy])[0])}" y2="${F(P([0, yy])[1])}" stroke="#6BD66B" stroke-width="${F(w)}"/>`; }
  const nm = (p, s2, dx, dy, op = 1) => { const [x, y] = P(p); return D9.name(x + dx * k, y + dy * k, s2, o * op, '#fff', 58 * Math.max(0.75, k)); };
  u += nm(O, 'O', -50, -40) + nm(A, 'A', 44, -30) + nm(B, 'B', 44, 30) + nm(C, 'C', 70, -30) + nm(Dp, 'D', 70, 40) + nm([mx, 200], 'M', 44, 0) + nm([mx, 900], 'M′', 54, 0);
  if (q.I > 0) u += nm(I, 'I', 44, -40, cl(q.I));
  return { svg: s, ui: u, pts: { O, I, A, B, C, D: Dp, mx } };
}

/* fig 9.10: a periscope. A Z-shaped tube; mirrors M (top) and N (bottom) at 45° to its walls, parallel ("\"). Light from O
   goes right into the opening A, M turns it down (45° in, 45° out: 90°), N turns it right again, out through B to the eye.
   A wall PQ stands in front of the eye. The eye sees the light coming along NB, so it sees O's image I on that line,
   behind PQ, as far from the eye as the light travelled (O→M + M→N + N→eye). q = {p (0..1 along the path), back, I, ang} */
function fig910(q, k = 1, ox = 0, oy = 0) {
  const T = (x, y) => [ox + x * k, oy + y * k], o = q.o === undefined ? 1 : q.o, w = Math.max(6, 9 * k);
  const yT = 330, yB = 760, xV = 1380, O = [760, yT], Mc = [xV, yT], Nc = [xV, yB], E = [1760, yB];
  const path = [O, Mc, Nc, E], lens = [Mc[0] - O[0], yB - yT, E[0] - Nc[0]], tot = lens[0] + lens[1] + lens[2], I = [E[0] - tot, yB];
  let s = '', u = '';
  /* the tube: two walls each, 90 px apart, and the openings A (left of the top) and B (right of the bottom) */
  const tw = '#c9b48a', g = (pts) => `<polyline points="${pts.map(p => T(...p).map(F).join(',')).join(' ')}" fill="none" stroke="${tw}" stroke-width="${F(Math.max(6, 10 * k))}" stroke-linejoin="round" opacity="${cl(o).toFixed(2)}"/>`;
  s += g([[1080, yT - 45], [xV + 45, yT - 45], [xV + 45, yB - 45]]) + g([[1080, yT + 45], [xV - 45, yT + 45], [xV - 45, yB + 45], [1640, yB + 45]]) + g([[xV + 45, yB - 45], [1640, yB - 45]]);
  s += D9.mirrorLine(...T(xV - 45, yT - 45), ...T(xV + 45, yT + 45), o, -1) + D9.mirrorLine(...T(xV - 45, yB - 45), ...T(xV + 45, yB + 45), o, 1);
  /* the wall PQ, in front of the eye */
  s += `<rect x="${F(T(1150, 0)[0])}" y="${F(T(0, 560)[1])}" width="${F(26 * k)}" height="${F(330 * k)}" rx="${F(8 * k)}" fill="#2b2f36" stroke="#8a8f96" stroke-width="4" opacity="${cl(o).toFixed(2)}"/>`;
  /* the light along the path, drawn up to the fraction p of its length */
  let left = cl(q.p === undefined ? 1 : q.p) * tot;
  for (let i = 0; i < 3 && left > 0; i++) { const seg = Math.min(left, lens[i]), f = seg / lens[i]; s += ray9b(...T(...path[i]), ...T(...path[i + 1]), f, COL9B.light, w, o); left -= seg; }
  if (q.back > 0) { const [x1, y1] = T(...Nc), [x2, y2] = T(...I); s += D9.dash(x1, y1, x1 + (x2 - x1) * cl(q.back), y2, o * cl(q.back), '#fff', Math.max(6, 6 * k)); }
  /* the 45° angles at M: in and out, measured from the mirror's normal */
  if (q.ang > 0) { const [mx, my] = T(...Mc);     s += `<line x1="${F(mx)}" y1="${F(my)}" x2="${F(mx - 95 * k * 0.7071)}" y2="${F(my + 95 * k * 0.7071)}" stroke="#fff" stroke-width="${F(Math.max(6, 6 * k))}" stroke-dasharray="14 10" opacity="${cl(q.ang).toFixed(2)}"/>`;
    /* each label on the bisector of its angle: 22.5° and 67.5° below the leftward direction */
    u += D9.name(mx - 185 * k, my + 62 * k, '৪৫°', o * cl(q.ang), COL9B.inc, 56 * Math.max(0.8, k)) + D9.name(mx - 75 * k, my + 175 * k, '৪৫°', o * cl(q.ang), COL9B.ref, 56 * Math.max(0.8, k)); }
  s += D9.dot(...T(...O), o, Y) + eye(...T(E[0] + 50, E[1]), 0.6 * k, -30, 0, o);
  if (q.I > 0) s += D9.dot(...T(...I), o * cl(q.I), '#fff');
  const nm = (p, s2, dx, dy, op = 1) => { const [x, y] = T(p[0] + dx, p[1] + dy); return D9.name(x, y, s2, o * op, '#fff', 58 * Math.max(0.75, k)); };
  u += nm(O, 'O', -40, -60) + nm([1080, yT], 'A', -50, -80) + nm(Mc, 'M', 100, -90) + nm(Nc, 'N', -100, 100) + nm([1640, yB], 'B', 40, 100) + nm([1163, 560], 'P', -60, 0) + nm([1163, 890], 'Q', -60, 0);
  if (q.I > 0) u += nm(I, 'I', 0, -60, cl(q.I));
  return { svg: s, ui: u };
}
