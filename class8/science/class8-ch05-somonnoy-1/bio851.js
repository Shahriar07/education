/* Class 8 chapter 5 video 1 (উদ্ভিদে সমন্বয় ও হরমোন): 2D pictures and cards, style set খ (h2.js: K2C, bg2, labK, panel, chip2,
   prow, banner2, termK, qcard2; atom81.js: cw, caseCard, valBox, tickBig, crossBig).
   One colour per hormone and stimulus, the same in every picture, label and card of this video (rule 08, pattern 5):
   আলো yellow, অক্সিন green, জিব্বেরেলিন teal, সাইটোকাইনিন blue, ফ্লোরিজেন pink, ইথিলিন red, অ্যাবসাইসিক এসিড orange,
   অভিকর্ষ violet, পানি blue. Bright line colours over a 3D picture: HL. */
const HK = { aux: 'g', gib: 't', cyt: 'b', flo: 'p', eth: 'r', aba: 'o', light: 'y', grav: 'v', water: 'b' };
const HL = { aux: '#7CE38B', gib: '#5FE0CF', flo: '#FF8FD0', eth: '#FF6B5E', light: '#FFC83D', grav: '#B9A8FF', water: '#7FD1FF' };
const hw = (s, k) => cw(s, HK[k] || k);
const sst = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };

/* ---------- title card (set খ), chapter 5 ---------- */
function titleCard85(t, title) {
  let s = bg2(), u = '';
  for (let i = 0; i < 16; i++) { const q = d => `${F(960 + 1500 * Math.cos((i * 22.5 + t * 3) * Math.PI / 180 + d))},${F(560 + 1500 * Math.sin((i * 22.5 + t * 3) * Math.PI / 180 + d))}`; s += `<polygon points="960,560 ${q(-0.05)} ${q(0.05)}" fill="#e3d6b8" opacity=".35"/>`; }
  const up = k => `opacity:${cl(k).toFixed(2)};transform:translateY(${F(30 * (1 - ease(cl(k))))}px)`;
  u += `<div class="abs trow" style="${up(pr(t, 0.3, 0.9))}"><span class="tchip">অষ্টম শ্রেণি</span><span class="tchip o">বিজ্ঞান</span><span class="tchip">অধ্যায় ৫: সমন্বয় ও নিঃসরণ</span></div>`;
  u += `<div class="abs title" style="${up(pr(t, 0.7, 1.4))};font-size:120px;top:290px">${title}</div>`;
  const lw = 1300 * ease(pr(t, 1.3, 2.3)); s += `<rect x="${F(960 - lw / 2)}" y="500" width="${F(lw)}" height="12" rx="6" fill="#3FB8A8"/>`;
  return { s, u };
}
const TITLE851 = '<b>উদ্ভিদে সমন্বয়</b> ও হরমোন';

/* ---------- stimulus icons: আলো (sun), পানি (drop), অভিকর্ষ (arrow down to the ground) ---------- */
function stimIcon(x, y, kind, o = 1, r = 70, t = 0) {
  if (o <= 0) return ''; let g = '';
  if (kind === 'light') { for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 + t * 0.3; g += `<line x1="${F(x + 1.25 * r * Math.cos(a))}" y1="${F(y + 1.25 * r * Math.sin(a))}" x2="${F(x + 1.6 * r * Math.cos(a))}" y2="${F(y + 1.6 * r * Math.sin(a))}" stroke="#E9B12E" stroke-width="9" stroke-linecap="round"/>`; }
    g += `<circle cx="${x}" cy="${y}" r="${r}" fill="#FFC83D" stroke="#E9B12E" stroke-width="6"/>`; }
  if (kind === 'water') g += `<path d="M${x} ${y - 1.5 * r} C${x + 0.4 * r} ${y - 0.8 * r} ${x + r} ${y - 0.2 * r} ${x + r} ${y + 0.35 * r} A${r} ${r} 0 1 1 ${x - r} ${y + 0.35 * r} C${x - r} ${y - 0.2 * r} ${x - 0.4 * r} ${y - 0.8 * r} ${x} ${y - 1.5 * r} Z" fill="#7FD1FF" stroke="#5AA9DE" stroke-width="6"/><ellipse cx="${F(x - 0.4 * r)}" cy="${F(y + 0.2 * r)}" rx="${F(0.16 * r)}" ry="${F(0.32 * r)}" fill="#fff" opacity=".7"/>`;
  if (kind === 'grav') g += `<path d="M${F(x - 1.3 * r)} ${F(y + 1.25 * r)} Q${x} ${F(y + 0.95 * r)} ${F(x + 1.3 * r)} ${F(y + 1.25 * r)}" fill="none" stroke="#8C7AE6" stroke-width="10" stroke-linecap="round"/>` +
    `<line x1="${x}" y1="${F(y - 1.3 * r)}" x2="${x}" y2="${F(y + 0.35 * r)}" stroke="#8C7AE6" stroke-width="18" stroke-linecap="round"/><polygon points="${x},${F(y + 0.95 * r)} ${F(x - 0.45 * r)},${F(y + 0.25 * r)} ${F(x + 0.45 * r)},${F(y + 0.25 * r)}" fill="#8C7AE6"/>`;
  return `<g opacity="${cl(o).toFixed(2)}">${g}</g>`;
}

/* ---------- the two groups of phytohormones (২গ, ৯খ): two cards of one size ---------- */
const HELP851 = [['অক্সিন', 'aux'], ['জিব্বেরেলিন', 'gib'], ['সাইটোকাইনিন', 'cyt']];
const INH851 = [['অ্যাবসাইসিক এসিড', 'aba'], ['ইথিলিন', 'eth']];
/* pa, pb: the two cards appear; pn(i) the i-th name (0..4) appears; br(i) brightness of name i (1 = lit, 0.4 = dim) */
function groupCards(y, pa, pb, pn, br = () => 1, h = 560) {
  let u = '';
  [[pa, 'বৃদ্ধি সহায়ক', 'g', HELP851, 0, 180], [pb, 'বৃদ্ধি প্রতিবন্ধক', 'r', INH851, 3, 1000]].forEach(([p, title, k, names, i0, x]) => {
    if (p <= 0) return; const c = K2C[k];
    u += `<div class="abs" style="left:${x}px;top:${y}px;width:740px;height:${h}px;box-sizing:border-box;opacity:${cl(p).toFixed(2)};transform:scale(${(0.92 + 0.08 * back(cl(p))).toFixed(3)});background:#fff;border:6px solid ${c.b};border-radius:36px;padding:26px 30px;box-shadow:0 10px 26px rgba(15,27,61,.12)">` +
      `<div style="text-align:center;font-weight:700;font-size:58px;color:${c.t};margin-bottom:22px">${title}</div>` +
      `<div style="display:flex;flex-direction:column;align-items:center;gap:22px">` +
      names.map(([n, hk], j) => { const q = cl(pn(i0 + j)); return `<span style="opacity:${(q * br(i0 + j)).toFixed(2)};transform:scale(${(0.85 + 0.15 * back(q)).toFixed(3)})">${chip2(n, HK[hk], 54)}</span>`; }).join('') + `</div></div>`; });
  return u;
}

/* ---------- a bending shoot in 2D (৬ক): from the base (x0, y0) upwards, length L px; the bend k (radians) towards −x is in the
   growing upper part only; returns the points ---------- */
function shoot2(x0, y0, L, k, n = 40) {
  const pts = [[x0, y0]]; let x = x0, y = y0;
  for (let i = 0; i < n; i++) { const s = (i + 0.5) / n, a = k * sst(0.35, 1, s); x -= Math.sin(a) * L / n; y -= Math.cos(a) * L / n; pts.push([x, y]); }
  return pts;
}
const ptsAt = (pts, s) => { const f = cl(s) * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(f)), q = f - i; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * q, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * q]; };
/* a coleoptile: a thick pale green sheath with a rounded tip, along pts; w px wide */
function coleo2(pts, w = 34, o = 1) {
  if (o <= 0) return ''; const d = pts.map((p, i) => (i ? 'L' : 'M') + F(p[0]) + ' ' + F(p[1])).join(' ');
  return `<g opacity="${cl(o).toFixed(2)}"><path d="${d}" fill="none" stroke="#5f8f3a" stroke-width="${w + 8}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#b9db8a" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#e2f2c8" stroke-width="${w * 0.25}" stroke-linecap="round" stroke-linejoin="round" transform="translate(${F(w * 0.18)},0)" opacity=".8"/></g>`;
}
/* a leaf in 2D: from (x, y), pointing at angle a (radians, 0 = right), length L */
function leaf2(x, y, a, L, o = 1, c = '#3d8f3a') {
  if (o <= 0) return ''; const ex = x + L * Math.cos(a), ey = y + L * Math.sin(a), nx = -Math.sin(a) * L * 0.32, ny = Math.cos(a) * L * 0.32, mx = x + L * 0.45 * Math.cos(a), my = y + L * 0.45 * Math.sin(a);
  return `<g opacity="${cl(o).toFixed(2)}"><path d="M${F(x)} ${F(y)} Q${F(mx + nx)} ${F(my + ny)} ${F(ex)} ${F(ey)} Q${F(mx - nx)} ${F(my - ny)} ${F(x)} ${F(y)} Z" fill="${c}" stroke="#1f5a22" stroke-width="4"/><line x1="${F(x)}" y1="${F(y)}" x2="${F(ex)}" y2="${F(ey)}" stroke="#bfe3a8" stroke-width="4"/></g>`;
}
/* a stem with leaves (৫.১ in 2D, ৬ক): pts from the base, two leaves near the tip */
function stem2(pts, o = 1) {
  if (o <= 0) return ''; const d = pts.map((p, i) => (i ? 'L' : 'M') + F(p[0]) + ' ' + F(p[1])).join(' '); let g = '';
  g += `<path d="${d}" fill="none" stroke="#2f6b26" stroke-width="22" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#6aa84f" stroke-width="14" stroke-linecap="round"/>`;
  [[0.62, -1], [0.8, 1], [0.95, -1]].forEach(([s, sd]) => { const [x, y] = ptsAt(pts, s), [x2, y2] = ptsAt(pts, Math.min(1, s + 0.02)), a = Math.atan2(y2 - y, x2 - x); g += leaf2(x, y, a + sd * 0.9, 95 - 25 * s); });
  return `<g opacity="${cl(o).toFixed(2)}">${g}</g>`;
}
/* parallel light rays coming from the left (rule 03): n arrows at angle a below the horizontal */
function rays2(x0, y0, len, n, gap, p, o = 1, a = 0.25) {
  if (o <= 0 || p <= 0) return ''; let g = '';
  for (let i = 0; i < n; i++) { const x1 = x0, y1 = y0 + i * gap, x2 = x1 + len * p * Math.cos(a), y2 = y1 + len * p * Math.sin(a); g += arrow2(x1, y1, x2, y2, o, '#FFC83D'); }
  return g;
}
/* hormone dots travelling along a path pts from s0 to s1 (0..1), m dots, phase ph; colour c */
function dots2(pts, s0, s1, m, ph, c, o = 1, r = 13) {
  if (o <= 0) return ''; let g = '';
  for (let i = 0; i < m; i++) { const f = ((ph + i / m) % 1 + 1) % 1, [x, y] = ptsAt(pts, s0 + (s1 - s0) * f), fade = Math.min(1, f * 6, (1 - f) * 6);
    g += `<circle cx="${F(x)}" cy="${F(y)}" r="${r}" fill="${c}" stroke="#0f1b3d" stroke-width="3" opacity="${(cl(o) * fade).toFixed(2)}"/>`; }
  return g;
}

/* ---------- the next-video card (set খ) ---------- */
function nextCard(x, y, w, lines, p) {
  if (p <= 0) return '';
  return `<div class="abs" style="left:${x}px;top:${y}px;width:${w}px;opacity:${cl(p * 2).toFixed(2)};transform:scale(${back(cl(p)).toFixed(3)})"><div style="background:#DDF4F1;border:6px solid #3FB8A8;border-radius:40px;padding:30px 40px 24px;text-align:center;color:#145C54;box-shadow:0 14px 30px rgba(15,27,61,.14)">` +
    `<div style="font-weight:700;font-size:56px">পরের ভিডিও</div><div style="font-weight:700;font-size:54px;line-height:1.35;margin-top:10px">${lines}</div></div></div>`;
}

/* a white panel drawn in the SVG layer, so the drawings on it show (an HTML panel would cover the SVG) */
function panelS(x, y, w, h, o = 1) { return o > 0 ? `<g opacity="${cl(o).toFixed(2)}"><rect x="${x}" y="${y + 10}" width="${w}" height="${h}" rx="36" fill="#0f1b3d" opacity=".07"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="36" fill="#fff" stroke="#e6dcc6" stroke-width="3"/></g>` : ''; }
