/* Class 8 chapter 5 videos 2 and 3: 2D pictures and cards, for either style set. Video 2 loads h72.js (set ক: navy, KC1), video 3
   does not (set খ: cream, K2C); every helper here asks which set it is in. The pictures are coloured textbook pictures (rule 04,
   decision of 2026-12-12): a neuron (চিত্র ৫.২), the flow chart (৫.৩), a brain seen from the side, a cut brain, cells, the spinal cord
   cut across, the reflex arc (৫.৬), the excretory system (৫.৭), skin with its pores.
   One colour per thing, the same in both videos (plan): অনুভূতিবাহী (সংবেদী) পথ blue, আজ্ঞাবাহী পথ pink, সিন্যাপস yellow,
   গুরুমস্তিষ্ক green, মধ্যমস্তিষ্ক red, লঘুমস্তিষ্ক violet (video 2); ফুসফুস teal, চর্ম orange, বৃক্ক violet (video 3). */
const SETK = typeof KC1 !== 'undefined';
const NK85 = { sens: 'b', mot: 'p', syn: 'y', cer: 'g', mid: 'r', cbl: 'v', pons: 'v', med: 'v', lung: 't', skin: 'o', kid: 'v', heat: 'r', cord: 'y' };
const nkey = k => NK85[k] || k;
/* a line or fill colour on the 2D ground: the light shade on navy (set ক), the mid shade on cream (set খ) */
const NC = k => SETK ? KC1[nkey(k)] : K2C[nkey(k)].b;
/* text colour of a thing on its panel */
const NT = k => SETK ? KC1[nkey(k)] : K2C[nkey(k)].t;
/* the colour of a line drawn over a 3D picture: always the bright light shade (rule 07) */
const NL = k => ({ b: '#7FD1FF', p: '#FF8FD0', y: '#FFC83D', g: '#7CE38B', r: '#FF6B5E', v: '#B9A8FF', t: '#6FE0D2', o: '#FFB070', w: '#ffffff' })[nkey(k)];
const INKN = SETK ? '#ffffff' : '#0f1b3d', INK2N = SETK ? '#cfd8ee' : '#55607a', GROUNDN = SETK ? NAVY : '#F6F1E6';
const cwN = (s, k) => `<span style="color:${NT(k)};font-weight:700">${s}</span>`;
const labNv = (x, y, s, k, o = 1, size = 42) => labK(x, y, s, nkey(k), o, size);
/* a label with a pointer line from the label to a point of the picture */
function ptLab(px, py, lx, ly, s, k = 'w', o = 1, size = 40) {
  if (o <= 0) return { s: '', u: '' }; const c = k === 'w' ? (SETK ? '#ffffff' : '#55607a') : NC(k);
  return { s: `<g opacity="${cl(o).toFixed(2)}"><line x1="${F(px)}" y1="${F(py)}" x2="${F(lx)}" y2="${F(ly)}" stroke="${SETK ? '#0f1b3d' : '#ffffff'}" stroke-width="10" stroke-linecap="round"/><line x1="${F(px)}" y1="${F(py)}" x2="${F(lx)}" y2="${F(ly)}" stroke="${c}" stroke-width="5" stroke-linecap="round"/><circle cx="${F(px)}" cy="${F(py)}" r="9" fill="${c}" stroke="${SETK ? '#0f1b3d' : '#fff'}" stroke-width="3"/></g>`,
    u: labK(lx, ly, s, k === 'w' ? (SETK ? 'w' : 'w') : nkey(k), o, size) };
}
/* a panel in the SVG layer (drawings show on it) */
function panelNv(x, y, w, h, o = 1) { if (o <= 0) return ''; return SETK ? `<g opacity="${cl(o).toFixed(2)}"><rect x="${x}" y="${y + 10}" width="${w}" height="${h}" rx="36" fill="#000" opacity=".25"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="36" fill="#1b2b5c" stroke="#33488c" stroke-width="3"/></g>` : panelS(x, y, w, h, o); }
/* a numbered case card, either set */
function caseN(x, y, w, h, n, title, body, k, o = 1, b = 1) {
  if (!SETK) return caseCard(x, y, w, h, n, title, body, nkey(k), o, b);
  if (o <= 0) return ''; const c = NC(k);
  return `<div class="abs" style="left:${F(x)}px;top:${F(y)}px;width:${w}px;height:${h}px;box-sizing:border-box;opacity:${(cl(o) * (0.35 + 0.65 * b)).toFixed(2)};transform:scale(${(0.92 + 0.08 * back(cl(o))).toFixed(3)});background:#1b2b5c;border:6px solid ${c};border-radius:32px;padding:22px 26px 16px;color:#fff">` +
    `<div style="display:flex;align-items:center;gap:18px"><span style="flex:none;display:inline-flex;width:76px;height:76px;border-radius:50%;background:${c};color:#1a1a2e;align-items:center;justify-content:center;font-size:50px;font-weight:700;padding-top:6px;box-sizing:border-box">${n}</span><span style="font-weight:700;font-size:50px;line-height:1.2;color:${c}">${title}</span></div>` +
    `<div style="margin-top:14px;font-weight:600;font-size:44px;line-height:1.35">${body}</div></div>`;
}
/* the title card of these videos */
function titleCardN(t, title) {
  let s = bg2(), u = '';
  for (let i = 0; i < 16; i++) { const q = d => `${F(960 + 1500 * Math.cos((i * 22.5 + t * 3) * Math.PI / 180 + d))},${F(560 + 1500 * Math.sin((i * 22.5 + t * 3) * Math.PI / 180 + d))}`; s += `<polygon points="960,560 ${q(-0.05)} ${q(0.05)}" fill="${SETK ? '#fff' : '#e3d6b8'}" opacity="${SETK ? 0.035 : 0.35}"/>`; }
  const up = k => `opacity:${cl(k).toFixed(2)};transform:translateY(${F(30 * (1 - ease(cl(k))))}px)`;
  u += `<div class="abs trow" style="${up(pr(t, 0.3, 0.9))}"><span class="tchip">অষ্টম শ্রেণি</span><span class="tchip o">বিজ্ঞান</span><span class="tchip">অধ্যায় ৫: সমন্বয় ও নিঃসরণ</span></div>`;
  u += `<div class="abs title" style="${up(pr(t, 0.7, 1.4))};font-size:112px;top:290px">${title}</div>`;
  const lw = 1400 * ease(pr(t, 1.3, 2.3)); s += `<rect x="${F(960 - lw / 2)}" y="500" width="${F(lw)}" height="12" rx="6" fill="${SETK ? Y : '#3FB8A8'}"/>`;
  return { s, u };
}
function nextCardN(x, y, w, lines, p, head = 'পরের ভিডিও') {
  if (p <= 0) return '';
  const st = SETK ? 'background:#FFC83D;border:6px solid #fff;color:#0f1b3d;box-shadow:0 14px 0 rgba(0,0,0,.3)' : 'background:#DDF4F1;border:6px solid #3FB8A8;color:#145C54;box-shadow:0 14px 30px rgba(15,27,61,.14)';
  return `<div class="abs" style="left:${x}px;top:${y}px;width:${w}px;opacity:${cl(p * 2).toFixed(2)};transform:scale(${back(cl(p)).toFixed(3)})"><div style="${st};border-radius:40px;padding:30px 40px 24px;text-align:center">` +
    `<div style="font-weight:700;font-size:56px">${head}</div><div style="font-weight:700;font-size:54px;line-height:1.35;margin-top:10px">${lines}</div></div></div>`;
}
/* the definition built piece by piece: pieces = [[html, k, p]]; the piece being spoken bright, finished ones dimmed */
function defBox(y, head, pieces, o = 1, w = 1560, size = 50) {
  if (o <= 0) return '';
  const st = SETK ? 'background:#1b2b5c;border:4px solid #33488c;color:#fff' : 'background:#fff;border:4px solid #e6dcc6;color:#0f1b3d;box-shadow:0 10px 26px rgba(15,27,61,.1)';
  return `<div class="abs" style="left:${(1920 - w) / 2}px;top:${y}px;width:${w}px;box-sizing:border-box;${st};border-radius:34px;padding:26px 40px 20px;opacity:${cl(o).toFixed(2)}">` +
    (head ? `<div style="font-weight:700;font-size:${size}px;color:${SETK ? Y : '#145C54'};margin-bottom:10px">${head}</div>` : '') +
    `<div style="font-weight:600;font-size:${size - 4}px;line-height:1.5">` + pieces.map(([h, k, p, b = 1]) => `<span style="opacity:${(cl(p) * b).toFixed(2)};${k ? `color:${NT(k)};font-weight:700` : ''}">${h}</span>`).join(' ') + `</div></div>`;
}
/* a dot (a message) running along a polyline, k = 0..1 */
function runDot(pts, k, c, o = 1, r = 15) {
  if (o <= 0 || k <= 0 || k >= 1) return ''; const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const d = k * L[L.length - 1]; let i = 1; while (i < L.length - 1 && L[i] < d) i++; const q = (d - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]), x = pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * q, y = pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * q;
  return `<g opacity="${cl(o).toFixed(2)}"><circle cx="${F(x)}" cy="${F(y)}" r="${F(r * 1.9)}" fill="${c}" opacity=".3"/><circle cx="${F(x)}" cy="${F(y)}" r="${F(r)}" fill="${c}" stroke="${SETK ? '#0f1b3d' : '#fff'}" stroke-width="4"/></g>`;
}
const polyD = pts => pts.map((p, i) => (i ? 'L' : 'M') + F(p[0]) + ' ' + F(p[1])).join(' ');
/* a path drawn up to fraction k of its length (dash trick) */
function pathTo(pts, k, c, w = 8, o = 1, dash = '') {
  if (o <= 0 || k <= 0) return ''; let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const da = dash ? `stroke-dasharray="${dash}"` : `stroke-dasharray="${F(L * cl(k))} ${F(L + 10)}"`;
  return `<path d="${polyD(pts)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${da} opacity="${cl(o).toFixed(2)}"/>`;
}
/* an arrow head at the end of a polyline */
function headAt(pts, c, o = 1, s = 26) { if (o <= 0) return ''; const a = pts[pts.length - 2], b = pts[pts.length - 1], an = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI;
  return `<g opacity="${cl(o).toFixed(2)}" transform="translate(${F(b[0])},${F(b[1])}) rotate(${F(an)})"><polygon points="${s * 0.4},0 ${-s},${-s * 0.6} ${-s},${s * 0.6}" fill="${c}"/></g>`; }

/* ================= the neuron (চিত্র ৫.২): upright, cell body at the top, axon going down ================= */
/* key points of a neuron drawn at (x, y) = centre of the cell body, scale s: used for labels and for the message's path */
function neuronGeo(x, y, s = 1, L = 560) {
  const den = [], P = (a, r) => [x + r * s * Math.cos(a), y + r * s * Math.sin(a)];
  [[-2.6, 1], [-2.0, 1.1], [-1.45, 1.05], [-0.9, 1], [-0.35, 0.95], [0.4, 0.8], [2.7, 0.85]].forEach(([a, f], i) => {
    const b0 = P(a, 42), b1 = P(a + 0.08, 95 * f), b2 = P(a - 0.25, 150 * f), b3 = P(a + 0.3, 150 * f), b4 = P(a - 0.4, 190 * f), b5 = P(a - 0.1, 200 * f), b6 = P(a + 0.45, 185 * f);
    den.push({ main: [b0, b1], twigs: [[b1, b2], [b1, b3], [b2, b4], [b2, b5], [b3, b6]], tip: i === 1 ? b4 : null }); });
  const ax0 = [x, y + 40 * s], ax1 = [x, y + (40 + L) * s];
  const nodes = []; for (let i = 0; i < 6; i++) nodes.push(y + (95 + i * 82) * s);
  const term = [[ax1, [x - 70 * s, ax1[1] + 70 * s]], [ax1, [x - 10 * s, ax1[1] + 95 * s]], [ax1, [x + 60 * s, ax1[1] + 75 * s]]];
  const path = [den[1].twigs[2][1], den[1].twigs[0][0], den[1].main[0], [x, y], ax0, ax1, term[1][1]];
  return { den, ax0, ax1, nodes, term, path, x, y, s, L };
}
/* hi: brightness of each part, 0..1 extra glow: {den, mem, nuc, cyto, body, ranv, mye, axon}; dim: everything else faded */
function neuronV(x, y, s = 1, o = 1, hi = {}, L = 560, dim = 0) {
  if (o <= 0) return ''; const G = neuronGeo(x, y, s, L), body = '#f3a6b8', bodyD = '#b84a6e', axon = '#e78aa3', mye = '#fbe3a6', myeD = '#c9a24e', nuc = '#7a5cc7';
  const glow = (k, c) => (hi[k] || 0) > 0 ? `filter="url(#nglow)"` : '';
  const a = k => (dim && !(hi[k] > 0) ? 0.35 : 1);
  let g = `<defs><filter id="nglow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><g opacity="${cl(o).toFixed(2)}">`;
  /* dendrites */
  g += `<g opacity="${a('den')}" ${glow('den')}>`; G.den.forEach(d => { g += `<path d="${polyD(d.main)}" stroke="${bodyD}" stroke-width="${F(15 * s)}" stroke-linecap="round" fill="none"/><path d="${polyD(d.main)}" stroke="${body}" stroke-width="${F(10 * s)}" stroke-linecap="round" fill="none"/>`;
    d.twigs.forEach(t => { g += `<path d="${polyD(t)}" stroke="${bodyD}" stroke-width="${F(8 * s)}" stroke-linecap="round" fill="none"/><path d="${polyD(t)}" stroke="${body}" stroke-width="${F(5 * s)}" stroke-linecap="round" fill="none"/>`; }); });
  g += `</g>`;
  /* axon (a thin core) with the myelin sheath in segments and the nodes of Ranvier between them */
  g += `<g opacity="${a('axon')}" ${glow('axon')}><line x1="${F(G.ax0[0])}" y1="${F(G.ax0[1])}" x2="${F(G.ax1[0])}" y2="${F(G.ax1[1])}" stroke="${bodyD}" stroke-width="${F(13 * s)}"/><line x1="${F(G.ax0[0])}" y1="${F(G.ax0[1])}" x2="${F(G.ax1[0])}" y2="${F(G.ax1[1])}" stroke="${axon}" stroke-width="${F(8 * s)}"/></g>`;
  g += `<g opacity="${a('mye')}" ${glow('mye')}>`; G.nodes.forEach((ny, i) => { if (i === G.nodes.length - 1) return; g += `<rect x="${F(x - 17 * s)}" y="${F(ny + 6 * s)}" width="${F(34 * s)}" height="${F(70 * s)}" rx="${F(15 * s)}" fill="${mye}" stroke="${myeD}" stroke-width="${F(4 * s)}"/>`; }); g += `</g>`;
  if ((hi.ranv || 0) > 0) G.nodes.forEach((ny, i) => { if (i && i < G.nodes.length - 1) g += `<circle cx="${F(x)}" cy="${F(ny + 3 * s)}" r="${F(13 * s)}" fill="none" stroke="${Y}" stroke-width="${F(5 * s)}" opacity="${cl(hi.ranv).toFixed(2)}"/>`; });
  /* axon endings */
  g += `<g opacity="${a('axon')}">`; G.term.forEach(t => { g += `<path d="${polyD(t)}" stroke="${bodyD}" stroke-width="${F(8 * s)}" stroke-linecap="round" fill="none"/><path d="${polyD(t)}" stroke="${axon}" stroke-width="${F(5 * s)}" stroke-linecap="round" fill="none"/><circle cx="${F(t[1][0])}" cy="${F(t[1][1])}" r="${F(9 * s)}" fill="${axon}" stroke="${bodyD}" stroke-width="${F(3 * s)}"/>`; }); g += `</g>`;
  /* the cell body: membrane (outline), cytoplasm, nucleus */
  const bp = []; for (let i = 0; i <= 40; i++) { const t = i / 40 * Math.PI * 2, r = (52 + 9 * Math.sin(5 * t + 0.6)) * s; bp.push([x + r * Math.cos(t), y + r * 0.92 * Math.sin(t)]); }
  g += `<g opacity="${Math.min(a('body'), a('cyto'))}" ${glow('cyto')}><path d="${polyD(bp)} Z" fill="${body}"/></g>`;
  g += `<g opacity="${a('mem')}" ${glow('mem')}><path d="${polyD(bp)} Z" fill="none" stroke="${bodyD}" stroke-width="${F(6 * s)}"/></g>`;
  for (let i = 0; i < 9; i++) g += `<circle cx="${F(x + (24 * Math.cos(i * 2.1)) * s)}" cy="${F(y + (22 * Math.sin(i * 1.7) + 10) * s)}" r="${F(3 * s)}" fill="${bodyD}" opacity=".5"/>`;
  g += `<g opacity="${a('nuc')}" ${glow('nuc')}><circle cx="${F(x)}" cy="${F(y - 4 * s)}" r="${F(19 * s)}" fill="${nuc}" stroke="#3F2E8C" stroke-width="${F(4 * s)}"/><circle cx="${F(x + 5 * s)}" cy="${F(y - 8 * s)}" r="${F(6 * s)}" fill="#3F2E8C"/></g>`;
  return g + '</g>';
}
/* a small neuron lying flat, for the flow chart: dendrites at xa, axon ending at xb (either direction), at height y */
function neuronH(xa, xb, y, s = 0.6, o = 1, c = null) {
  if (o <= 0) return ''; const d = Math.sign(xb - xa), body = c || '#f3a6b8', bodyD = '#b84a6e', axc = c || '#e78aa3';
  const bx = xa + d * 70 * s; let g = `<g opacity="${cl(o).toFixed(2)}">`;
  [[-0.7, 1], [0, 1.1], [0.7, 1]].forEach(([a, f]) => { const p1 = [bx - d * 90 * s * Math.cos(a) * f, y + 90 * s * Math.sin(a) * f], p2 = [p1[0] - d * 30 * s, p1[1] - 22 * s], p3 = [p1[0] - d * 30 * s, p1[1] + 22 * s];
    g += `<path d="${polyD([[bx, y], p1, p2])} M${F(p1[0])} ${F(p1[1])} L${F(p3[0])} ${F(p3[1])}" stroke="${bodyD}" stroke-width="${F(9 * s)}" stroke-linecap="round" fill="none"/><path d="${polyD([[bx, y], p1, p2])} M${F(p1[0])} ${F(p1[1])} L${F(p3[0])} ${F(p3[1])}" stroke="${body}" stroke-width="${F(5 * s)}" stroke-linecap="round" fill="none"/>`; });
  g += `<line x1="${F(bx)}" y1="${F(y)}" x2="${F(xb)}" y2="${F(y)}" stroke="${bodyD}" stroke-width="${F(12 * s)}"/><line x1="${F(bx)}" y1="${F(y)}" x2="${F(xb)}" y2="${F(y)}" stroke="${axc}" stroke-width="${F(7 * s)}"/>`;
  for (let i = 0; i < 3; i++) { const cx = bx + d * (60 + i * 0.27 * (Math.abs(xb - bx) - 60)) * 1; void cx; }
  const n = Math.max(2, Math.floor(Math.abs(xb - bx) / (70 * s)) - 1); for (let i = 1; i < n; i++) { const cx = bx + (xb - bx) * (i / n); g += `<rect x="${F(cx - 24 * s)}" y="${F(y - 13 * s)}" width="${F(48 * s)}" height="${F(26 * s)}" rx="${F(12 * s)}" fill="#fbe3a6" stroke="#c9a24e" stroke-width="${F(3 * s)}"/>`; }
  [[-30, 1], [0, 1.2], [30, 1]].forEach(([dy]) => { const e = [xb + d * 34 * s, y + dy * s]; g += `<line x1="${F(xb)}" y1="${F(y)}" x2="${F(e[0])}" y2="${F(e[1])}" stroke="${axc}" stroke-width="${F(5 * s)}" stroke-linecap="round"/><circle cx="${F(e[0])}" cy="${F(e[1])}" r="${F(7 * s)}" fill="${axc}" stroke="${bodyD}" stroke-width="2"/>`; });
  g += `<ellipse cx="${F(bx)}" cy="${F(y)}" rx="${F(36 * s)}" ry="${F(30 * s)}" fill="${body}" stroke="${bodyD}" stroke-width="${F(5 * s)}"/><circle cx="${F(bx)}" cy="${F(y)}" r="${F(12 * s)}" fill="#7a5cc7" stroke="#3F2E8C" stroke-width="3"/>`;
  return g + '</g>';
}

/* ================= a brain seen from the side, face to the left (2D, textbook colours); hi = {cer, mid, cbl, pons, med} ================= */
function brainSide(x, y, s = 1, o = 1, hi = {}, dimOthers = 0) {
  if (o <= 0) return ''; const base = { cer: '#f0b9ad', mid: '#e3a294', cbl: '#e0aa9c', pons: '#e8b3a6', med: '#dea092' }, edge = '#a55a50';
  const col = k => (hi[k] || 0) > 0 ? NC(k) : base[k], op = k => dimOthers && !((hi[k] || 0) > 0) ? 0.35 : 1;
  const T = (px, py) => `${F(x + px * s)} ${F(y + py * s)}`;
  let g = `<g opacity="${cl(o).toFixed(2)}">`;
  /* cerebellum (back, below) */
  g += `<g opacity="${op('cbl')}"><path d="M${T(70, 40)} C${T(80, 10)} ${T(190, 0)} ${T(215, 45)} C${T(225, 90)} ${T(140, 110)} ${T(95, 95)} C${T(70, 85)} ${T(62, 60)} ${T(70, 40)} Z" fill="${col('cbl')}" stroke="${edge}" stroke-width="${F(5 * s)}"/>`;
  for (let i = 0; i < 6; i++) g += `<path d="M${T(80 + i * 4, 48 + i * 9)} C${T(120, 40 + i * 10)} ${T(170, 42 + i * 9)} ${T(208 - i * 6, 52 + i * 8)}" fill="none" stroke="${edge}" stroke-width="${F(2.5 * s)}" opacity=".55"/>`;
  g += `</g>`;
  /* brainstem: midbrain, pons, medulla */
  g += `<g opacity="${op('mid')}"><path d="M${T(-10, -30)} L${T(30, -30)} L${T(36, 8)} L${T(-2, 10)} Z" fill="${col('mid')}" stroke="${edge}" stroke-width="${F(4 * s)}"/></g>`;
  g += `<g opacity="${op('pons')}"><ellipse cx="${F(x + 14 * s)}" cy="${F(y + 34 * s)}" rx="${F(34 * s)}" ry="${F(28 * s)}" fill="${col('pons')}" stroke="${edge}" stroke-width="${F(4 * s)}"/></g>`;
  g += `<g opacity="${op('med')}"><path d="M${T(-2, 56)} L${T(34, 56)} L${T(36, 150)} L${T(8, 150)} Z" fill="${col('med')}" stroke="${edge}" stroke-width="${F(4 * s)}"/></g>`;
  /* cerebrum on top */
  const cp = `M${T(-250, 20)} C${T(-290, -60)} ${T(-230, -190)} ${T(-90, -205)} C${T(40, -220)} ${T(190, -170)} ${T(225, -60)} C${T(245, 0)} ${T(200, 40)} ${T(150, 20)} C${T(100, 0)} ${T(60, 10)} ${T(30, -8)} C${T(0, -20)} ${T(-40, 30)} ${T(-90, 40)} C${T(-150, 52)} ${T(-220, 60)} ${T(-250, 20)} Z`;
  g += `<g opacity="${op('cer')}"><path d="${cp}" fill="${col('cer')}" stroke="${edge}" stroke-width="${F(5 * s)}"/>`;
  [[-210, -40, -120, -120, -40, -170], [-160, 10, -80, -60, 20, -130], [-60, 20, 20, -80, 120, -140], [40, -10, 120, -60, 190, -90], [-230, -90, -170, -160, -110, -185], [70, -170, 120, -120, 200, -120], [-30, -190, -10, -140, 40, -110]].forEach(([a, b, c, d, e, f]) => {
    g += `<path d="M${T(a, b)} Q${T(c, d)} ${T(e, f)}" fill="none" stroke="${edge}" stroke-width="${F(3 * s)}" opacity=".55"/>`; });
  g += `<path d="M${T(-150, 30)} Q${T(-60, -10)} ${T(10, -10)}" fill="none" stroke="${edge}" stroke-width="${F(4 * s)}" opacity=".7"/></g>`;
  return g + '</g>';
}
/* label points of brainSide */
const BRAINPT = { cer: [-60, -110], mid: [12, -12], cbl: [150, 55], pons: [14, 34], med: [20, 120] };
/* the brain cut across (front view of a slice): grey outside, white inside, the two halves */
function brainCut(x, y, s = 1, o = 1, hiG = 0, hiW = 0) {
  if (o <= 0) return ''; let g = `<g opacity="${cl(o).toFixed(2)}">`;
  [-1, 1].forEach(d => { const P = (a, b) => `${F(x + d * a * s)} ${F(y + b * s)}`;
    const outer = `M${P(6, -150)} C${P(110, -160)} ${P(190, -80)} ${P(185, 20)} C${P(180, 110)} ${P(110, 150)} ${P(40, 130)} C${P(15, 120)} ${P(8, 60)} ${P(6, 20)} Z`;
    let wav = ''; for (let i = 0; i <= 60; i++) { const t = i / 60, a = -Math.PI / 2 + t * Math.PI * 0.95, r = 120 + 14 * Math.sin(t * 40); wav += (i ? 'L' : 'M') + P(30 + r * 0.95 * Math.cos(a), -10 + r * Math.sin(a)); }
    g += `<path d="${outer}" fill="${hiG ? '#9a9aa2' : '#b3a9a6'}" stroke="#6c6060" stroke-width="${F(4 * s)}"/>`;
    g += `<path d="${wav} L${P(20, 90)} L${P(20, -110)} Z" fill="${hiW ? '#ffffff' : '#f4efe8'}" stroke="#d8d0c8" stroke-width="${F(2 * s)}"/>`;
    if (hiG) g += `<path d="${outer}" fill="none" stroke="${Y}" stroke-width="${F(6 * s)}" opacity="${cl(hiG).toFixed(2)}"/>`; });
  return g + '</g>';
}
/* the spinal cord cut across: a butterfly of grey inside, white outside, the central canal; hiG/hiW glow */
function cordCut(x, y, s = 1, o = 1, hiG = 0, hiW = 0) {
  if (o <= 0) return ''; const P = (a, b) => `${F(x + a * s)} ${F(y + b * s)}`;
  let g = `<g opacity="${cl(o).toFixed(2)}"><ellipse cx="${F(x)}" cy="${F(y)}" rx="${F(190 * s)}" ry="${F(150 * s)}" fill="${hiW ? '#ffffff' : '#f4efe8'}" stroke="${hiW ? Y : '#c9bfb5'}" stroke-width="${F((hiW ? 8 : 5) * s)}"/>`;
  const wing = d => `M${P(0, -30)} C${P(d * 40, -60)} ${P(d * 70, -120)} ${P(d * 110, -110)} C${P(d * 130, -100)} ${P(d * 80, -40)} ${P(d * 60, 0)} C${P(d * 90, 40)} ${P(d * 150, 90)} ${P(d * 120, 110)} C${P(d * 80, 125)} ${P(d * 40, 50)} ${P(0, 30)} Z`;
  g += `<path d="${wing(-1)}" fill="#b0a3a8" stroke="${hiG ? Y : '#7d6f74'}" stroke-width="${F((hiG ? 7 : 4) * s)}"/><path d="${wing(1)}" fill="#b0a3a8" stroke="${hiG ? Y : '#7d6f74'}" stroke-width="${F((hiG ? 7 : 4) * s)}"/>`;
  g += `<rect x="${F(x - 18 * s)}" y="${F(y - 32 * s)}" width="${F(36 * s)}" height="${F(64 * s)}" fill="#b0a3a8"/><circle cx="${F(x)}" cy="${F(y)}" r="${F(11 * s)}" fill="#6fa8c8" stroke="#3d6f8a" stroke-width="${F(3 * s)}"/></g>`;
  return g;
}

/* ================= cells ================= */
/* an animal cell (round, membrane, cytoplasm, nucleus); cen = show its two centrioles (0..1); k = tint */
function cellA(x, y, r, o = 1, cen = 0, fill = '#f6d9c6', edge = '#b3684a') {
  if (o <= 0) return ''; let g = `<g opacity="${cl(o).toFixed(2)}"><ellipse cx="${F(x)}" cy="${F(y)}" rx="${F(r)}" ry="${F(r * 0.86)}" fill="${fill}" stroke="${edge}" stroke-width="5"/>`;
  for (let i = 0; i < 7; i++) g += `<ellipse cx="${F(x + r * 0.55 * Math.cos(i * 2.3))}" cy="${F(y + r * 0.45 * Math.sin(i * 1.9))}" rx="${F(r * 0.08)}" ry="${F(r * 0.045)}" fill="${edge}" opacity=".35"/>`;
  g += `<circle cx="${F(x - r * 0.1)}" cy="${F(y)}" r="${F(r * 0.3)}" fill="#a98bd8" stroke="#5b44a8" stroke-width="4"/><circle cx="${F(x - r * 0.05)}" cy="${F(y - r * 0.06)}" r="${F(r * 0.09)}" fill="#5b44a8"/>`;
  if (cen > 0) g += `<g opacity="${cl(cen).toFixed(2)}"><rect x="${F(x + r * 0.36)}" y="${F(y - r * 0.32)}" width="${F(r * 0.2)}" height="${F(r * 0.08)}" rx="4" fill="#E9B12E" stroke="#6E4C00" stroke-width="3"/><rect x="${F(x + r * 0.42)}" y="${F(y - r * 0.42)}" width="${F(r * 0.08)}" height="${F(r * 0.2)}" rx="4" fill="#E9B12E" stroke="#6E4C00" stroke-width="3"/></g>`;
  return g + '</g>';
}
/* a skin cell dividing: k = 0 one cell, 0.5 pinched in the middle, 1 two cells */
function cellDivide(x, y, r, k, o = 1, cen = 1) {
  if (o <= 0) return ''; const kk = ease(cl(k));
  if (kk < 0.02) return cellA(x, y, r, o, cen);
  const d = r * 0.62 * kk, rr = r * (1 - 0.22 * kk);
  return cellA(x - d, y, rr, o, cen) + cellA(x + d, y, rr, o, cen);
}
/* a tissue: many cells packed together */
function tissue(x, y, w, h, o = 1, c = '#f6d9c6', e = '#b3684a') {
  if (o <= 0) return ''; let g = `<g opacity="${cl(o).toFixed(2)}">`; const r = 30;
  for (let j = 0; j * r * 1.5 < h; j++) for (let i = 0; i * r * 1.75 < w; i++) { const cx = x - w / 2 + i * r * 1.75 + (j % 2) * r * 0.87, cy = y - h / 2 + j * r * 1.5;
    let p = ''; for (let a = 0; a < 6; a++) { const t = a * Math.PI / 3 + Math.PI / 6; p += (a ? 'L' : 'M') + F(cx + r * Math.cos(t)) + ' ' + F(cy + r * Math.sin(t)); }
    g += `<path d="${p}Z" fill="${c}" stroke="${e}" stroke-width="3"/><circle cx="${F(cx)}" cy="${F(cy)}" r="7" fill="#a98bd8" stroke="#5b44a8" stroke-width="2"/>`; }
  return g + '</g>';
}
/* the nervous system by its parts (চিত্র ৫.৫, rule 04): a brain above, the cord going down, nerves branching out (no body outline) */
function cnsPic(x, y, s = 1, o = 1, hiCord = 0, hiNerve = 0) {
  if (o <= 0) return ''; let g = `<g opacity="${cl(o).toFixed(2)}">` + brainSide(x, y, 0.42 * s);
  const top = y + 60 * s, bot = y + 470 * s, cc = hiCord ? NC('cord') : '#f1e3b8';
  g += `<line x1="${F(x + 8 * s)}" y1="${F(top)}" x2="${F(x + 8 * s)}" y2="${F(bot)}" stroke="#a08a5a" stroke-width="${F(18 * s)}" stroke-linecap="round"/><line x1="${F(x + 8 * s)}" y1="${F(top)}" x2="${F(x + 8 * s)}" y2="${F(bot)}" stroke="${cc}" stroke-width="${F(12 * s)}" stroke-linecap="round"/>`;
  for (let i = 0; i < 9; i++) { const yy = top + 30 * s + i * 42 * s; [-1, 1].forEach(d => { g += `<path d="M${F(x + 8 * s)} ${F(yy)} q${F(d * 60 * s)} ${F(10 * s)} ${F(d * 120 * s)} ${F(40 * s)}" fill="none" stroke="${hiNerve ? NC('y') : '#e0c25a'}" stroke-width="${F(5 * s)}" stroke-linecap="round"/>`; }); }
  return g + '</g>';
}
/* a single-celled living thing (an amoeba) */
const oneCell = (x, y, R, t = 0, o = 1) => amoeba(x, y, R, t, o);
/* tick and cross (atom81.js) */
const okN = (x, y, p, o = 1) => tickBig(x, y, p, o), noN = (x, y, p, o = 1) => crossBig(x, y, p, o);
/* a picture frame for a coloured picture (rule 04: shown as a picture): a panel with a thin border and a caption under it */
function picFrame(x, y, w, h, cap, o = 1, b = 1) {
  if (o <= 0) return { s: '', u: '' };
  const fill = SETK ? '#132554' : '#ffffff', edge = SETK ? '#4d64a8' : '#d9cdb2';
  return { s: `<g opacity="${(cl(o) * (0.35 + 0.65 * b)).toFixed(2)}"><rect x="${F(x - w / 2)}" y="${F(y - h / 2 + 8)}" width="${F(w)}" height="${F(h)}" rx="26" fill="#000" opacity=".2"/><rect x="${F(x - w / 2)}" y="${F(y - h / 2)}" width="${F(w)}" height="${F(h)}" rx="26" fill="${fill}" stroke="${edge}" stroke-width="5"/></g>`,
    u: cap ? labK(x, y + h / 2 + 52, cap, 'w', cl(o) * (0.35 + 0.65 * b), 42) : '' };
}
/* the title of video 2 */
const TITLE852 = 'স্নায়ুতন্ত্র, <b>নিউরন</b> ও মস্তিষ্ক';
/* the round field of a microscope with something inside it */
function scopeField(x, y, r, inner, o = 1) {
  if (o <= 0) return '';
  return `<defs><clipPath id="scf"><circle cx="${F(x)}" cy="${F(y)}" r="${F(r)}"/></clipPath></defs><g opacity="${cl(o).toFixed(2)}"><circle cx="${F(x)}" cy="${F(y)}" r="${F(r + 26)}" fill="#0b0f18"/><circle cx="${F(x)}" cy="${F(y)}" r="${F(r)}" fill="#f3efe4"/><g clip-path="url(#scf)">${inner}</g><circle cx="${F(x)}" cy="${F(y)}" r="${F(r)}" fill="none" stroke="#2a2f3a" stroke-width="10"/></g>`;
}
/* a heartbeat trace (about 70 beats a minute): a line that runs left to right, t in seconds */
function heartLine(x, y, w, h, t, c, o = 1) {
  if (o <= 0) return ''; const per = 60 / 70, px = w / 3.2; let d = '';
  for (let i = 0; i <= 160; i++) { const xx = i / 160 * w, ts = xx / px + t, ph = (ts % per) / per;
    const v = ph < 0.08 ? 0.12 * Math.sin(ph / 0.08 * Math.PI) : ph < 0.14 ? 0 : ph < 0.17 ? -0.15 : ph < 0.21 ? 1 : ph < 0.25 ? -0.3 : ph < 0.45 ? 0.2 * Math.sin((ph - 0.25) / 0.2 * Math.PI) : 0;
    d += (i ? 'L' : 'M') + F(x + xx) + ' ' + F(y - v * h); }
  return `<path d="${d}" fill="none" stroke="${c}" stroke-width="7" stroke-linejoin="round" opacity="${cl(o).toFixed(2)}"/>`;
}
