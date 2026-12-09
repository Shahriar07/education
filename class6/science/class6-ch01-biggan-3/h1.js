/* Chapter 1 video 1: 2D helpers (style set ক, rule 07). One colour per quantity (rule 08, pattern 5), used alike in the
   picture, its labels and its terms: warm water light red, cold water light blue, time light green, length light pink. */
const Q1 = { warm: '#FF6B5E', cold: '#7FD1FF', time: '#7CE38B', len: '#FF8FD0', num: '#FFC83D' };

/* steam rising from a hot surface at screen point (x, y): three soft wavy white wisps, w px apart */
function steam(x, y, t, o = 1, w = 26, h = 120) {
  if (o <= 0) return '';
  let s = '';
  for (let i = 0; i < 3; i++) {
    const ph = t * 1.3 + i * 2.1, x0 = x + (i - 1) * w, rise = ((t * 0.35 + i * 0.33) % 1);
    let d = ''; for (let k = 0; k <= 12; k++) { const f = k / 12, yy = y - f * h - rise * 18, xx = x0 + 9 * Math.sin(ph + f * 5); d += (k ? 'L' : 'M') + F(xx) + ' ' + F(yy); }
    const op = cl(o) * (1 - 0.6 * rise);
    s += `<path d="${d}" fill="none" stroke="#8a97a8" stroke-width="12" stroke-linecap="round" opacity="${(0.25 * op).toFixed(2)}"/><path d="${d}" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round" opacity="${(0.7 * op).toFixed(2)}"/>`;
  }
  return s;
}
/* the title card of this video (rotating faint rays, three chips, the title with its key word in yellow, a line that draws itself) */
function titleCard(t, extra = '') {
  let s = bg(NAVY), u = '';
  for (let i = 0; i < 16; i++) { const q = d => `${F(960 + 1500 * Math.cos((i * 22.5 + t * 3) * Math.PI / 180 + d))},${F(560 + 1500 * Math.sin((i * 22.5 + t * 3) * Math.PI / 180 + d))}`; s += `<polygon points="960,560 ${q(-0.05)} ${q(0.05)}" fill="#fff" opacity=".035"/>`; }
  const up = k => `opacity:${cl(k).toFixed(2)};transform:translateY(${F(30 * (1 - ease(cl(k))))}px)`;
  u += `<div class="abs trow" style="${up(pr(t, 0.3, 0.9))}"><span class="tchip">ষষ্ঠ শ্রেণি</span><span class="tchip o">বিজ্ঞান</span><span class="tchip">অধ্যায় ১: বৈজ্ঞানিক প্রক্রিয়া ও পরিমাপ</span></div>`;
  u += `<div class="abs title" style="${up(pr(t, 0.7, 1.4))};font-size:128px"><b>বিজ্ঞান</b>, পরীক্ষণ ও পরিমাপের একক</div>`;
  const lw = 1300 * ease(pr(t, 1.3, 2.3)); s += `<rect x="${F(960 - lw / 2)}" y="470" width="${F(lw)}" height="12" rx="6" fill="${Y}"/>`;
  return { s, u: u + extra };
}

/* the Sun over Dhaka (latitude 23.8° N) on an equinox day, at solar hour h: elevation and azimuth (from north, clockwise),
   sin e = cos(lat) cos H. Returns {el, az (rad), sun: offset for W3.frame o.sun, tip: shadow tip of the 1 m stick [x, 0, z]} */
function sunAt(h) {
  const lat = ST1.LAT * Math.PI / 180, H = (h - 12) * 15 * Math.PI / 180;
  const el = Math.asin(Math.cos(lat) * Math.cos(H)), az = Math.atan2(Math.sin(H), Math.cos(H) * Math.sin(lat)) + Math.PI;
  const d = [Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)];      // towards the sun: east = +x, north = -z. W3.frame puts the sun at (look x + o.sun[0], o.sun[1], o.sun[2]) and aims it at (look x, 0, -4), so z is given less 4
  const L = ST1.H / Math.tan(el);                                                              // shadow length
  return { el, az, sun: [d[0] * 50, d[1] * 50, d[2] * 50 - 4], tip: [ST1.X - d[0] / Math.hypot(d[0], d[2]) * L, 0, ST1.Z - d[2] / Math.hypot(d[0], d[2]) * L], L };
}
/* rain: slanted streaks over the whole frame, falling; k = strength 0..1 */
function rain(t, k = 1) {
  if (k <= 0) return '';
  let s = `<rect width="1920" height="1080" fill="#2b3444" opacity="${(0.32 * k).toFixed(2)}"/>`;
  for (let i = 0; i < 170; i++) {
    const x0 = (Math.sin(i * 91.7) * 0.5 + 0.5) * 2100 - 90, sp = 1400 + (i % 7) * 90, y = ((t * sp + i * 137) % 1250) - 120, x = x0 - y * 0.12;
    s += `<line x1="${F(x)}" y1="${F(y)}" x2="${F(x - 7)}" y2="${F(y + 58)}" stroke="#dfe9f5" stroke-width="3" stroke-linecap="round" opacity="${(0.55 * k).toFixed(2)}"/>`;
  }
  return s;
}
/* a small icon above a card: book (তথ্য), table (উপাত্ত), tools (দক্ষতা), bulb (উপলব্ধি) */
function icon1(kind, x, y, s = 1) {
  const st = `stroke="#0f1b3d" stroke-width="${F(5 / s)}" stroke-linejoin="round" stroke-linecap="round"`;
  const k = {
    book: `<path d="M-46 -30 Q-23 -40 0 -30 Q23 -40 46 -30 L46 32 Q23 22 0 32 Q-23 22 -46 32 Z" fill="#7FD1FF" ${st}/><line x1="0" y1="-30" x2="0" y2="32" ${st}/>`,
    table: `<rect x="-46" y="-34" width="92" height="68" rx="6" fill="#7CE38B" ${st}/><line x1="-46" y1="-12" x2="46" y2="-12" ${st}/><line x1="-46" y1="10" x2="46" y2="10" ${st}/><line x1="-12" y1="-34" x2="-12" y2="34" ${st}/>`,
    tools: `<rect x="-10" y="-44" width="20" height="88" rx="8" fill="#FF8FD0" stroke="#0f1b3d" stroke-width="5" transform="rotate(45)"/><circle cx="-30" cy="-30" r="20" fill="#FF8FD0" stroke="#0f1b3d" stroke-width="5"/><circle cx="-30" cy="-30" r="8" fill="#0f1b3d"/>`,
    bulb: `<path d="M0 -44 A30 30 0 0 1 18 10 L14 22 L-14 22 L-18 10 A30 30 0 0 1 0 -44 Z" fill="#FFC83D" ${st}/><line x1="-12" y1="32" x2="12" y2="32" ${st}/><line x1="-8" y1="40" x2="8" y2="40" ${st}/>`
  }[kind];
  return `<g transform="translate(${F(x)},${F(y)}) scale(${s})">${k}</g>`;
}

/* a term card for a long term: the same card as termCard, in a wider box so the term stays on one line */
function termCardW(bn, en, p, o = 1, x = 960, y = 420, k = 1) { if (p <= 0 || o <= 0) return ''; return `<div class="abs" style="left:${x - 800}px;width:1600px;top:${y - 150}px;display:flex;justify-content:center;opacity:${cl(o).toFixed(2)}"><div class="term" style="white-space:nowrap;transform:scale(${(back(p) * k).toFixed(3)})"><div class="tb">${bn}</div><div class="te">${en}</div></div></div>`; }

/* two water glasses on the table (part 4 on): cold at x -0.10, warm at x +0.10 (indices 1 and 2 of k1.glasses).
   rc, rw = sugar left in each (0..1); stir = spoon angle (rad) in the warm glass, or undefined */
const TW = { XC: -0.10, XW: 0.10, H: 0.074 };   // 200 ml in the glass: mean inner radius 0.031 m, pi 0.031^2 (0.074 - 0.008) = 199 ml
function twoGlasses(t, rc, rw, extra = {}) {
  const k1 = { glasses: [null, { x: TW.XC, z: 0, h: TW.H, sugar: rc }, { x: TW.XW, z: 0, h: TW.H, sugar: rw }] };
  if (extra.stir !== undefined) { const a = extra.stir, r = 0.011; k1.spoon = { at: [TW.XW + r * Math.cos(a) - 0.005, 0.012, r * Math.sin(a)], tilt: 0, yaw: -a, lift: 1.32, heap: 0 }; }
  if (extra.spoon) k1.spoon = extra.spoon;
  if (extra.pour) k1.pour = extra.pour;
  if (extra.jug) k1.jug = extra.jug;
  return k1;
}
/* labels of the two glasses in their quantity colours, and steam over the warm one */
function twoLabels(P, t, o = 1, warmSteam = true) {
  const [cx, cy] = kp(P, TW.XC, 0.0, 0.05), [wx, wy] = kp(P, TW.XW, 0.0, 0.05), [sx, sy] = kp(P, TW.XW, TW.H + 0.01, 0);
  return { svg: warmSteam ? steam(sx, sy, t, o, 22, 100) : '', ui: labQ(cx, cy + 60, 'ঠান্ডা পানি', Q1.cold, o) + labQ(wx, wy + 60, 'গরম পানি', Q1.warm, o) };
}

/* ---- the flowchart of the scientific method (book p. 2): 5 boxes left to right, down, then 3 boxes right to left ---- */
const FLOW = ['প্রশ্ন/সমস্যা নির্বাচন', 'বিদ্যমান তথ্য সংগ্রহ', 'সম্ভাব্য ফলাফল অনুমান', 'পরীক্ষা ও পর্যবেক্ষণের পরিকল্পনা এবং উপাত্ত সংগ্রহের উপকরণ তৈরি',
  'পর্যবেক্ষণ ও উপাত্ত সংগ্রহ', 'প্রাপ্ত উপাত্ত বিশ্লেষণ', 'সম্ভাব্য ফলাফল গ্রহণ বা বর্জন', 'ফল প্রকাশ'];
const FLOW_SHORT = ['প্রশ্ন', 'তথ্য সংগ্রহ', 'অনুমান', 'পরিকল্পনা', 'উপাত্ত সংগ্রহ', 'বিশ্লেষণ', 'গ্রহণ/বর্জন', 'ফল প্রকাশ'];
function flowBox(i) { const W = 316, G = 60; if (i < 5) return { x: 60 + i * (W + G), y: 250, w: W, h: 270 }; const j = i - 5; return { x: 60 + (4 - j) * (W + G), y: 640, w: W, h: 190 }; }
/* p[i] = appearance of box i (0..1); hi = index of the box being spoken (bright), others done are dimmed to 0.55 */
function flowchart(p, hi = -1) {
  let s = '', u = '';
  for (let i = 0; i < 8; i++) {
    const b = flowBox(i), o = cl(p[i] || 0); if (o <= 0) continue;
    const br = hi < 0 || i === hi ? 1 : 0.55;
    u += `<div class="abs" style="left:${b.x}px;top:${b.y}px;width:${b.w}px;height:${b.h}px;box-sizing:border-box;padding:16px 18px;background:${i === hi ? '#fff6d8' : '#fff'};border:5px solid ${i === hi ? Y : '#0f1b3d'};border-radius:22px;display:flex;align-items:center;justify-content:center;text-align:center;color:#0f1b3d;font-size:40px;font-weight:700;line-height:1.25;opacity:${(o * br).toFixed(2)};transform:scale(${(0.9 + 0.1 * back(o)).toFixed(3)})">${FLOW[i]}</div>`;
    u += `<div class="abs" style="left:${b.x - 26}px;top:${b.y - 30}px;opacity:${(o * br).toFixed(2)}"><div class="num" style="width:64px;height:64px;font-size:42px;margin:0">${BN(i + 1)}</div></div>`;
    if (i > 0) { const a = flowBox(i - 1); let x1, y1, x2, y2;
      if (i < 5) { x1 = a.x + a.w + 6; y1 = a.y + a.h / 2; x2 = b.x - 8; y2 = y1; }
      else if (i === 5) { x1 = a.x + a.w / 2; y1 = a.y + a.h + 6; x2 = x1; y2 = b.y - 34; }
      else { x1 = a.x - 6; y1 = a.y + a.h / 2; x2 = b.x + b.w + 8; y2 = y1; }
      s += arrow2(x1, y1, x1 + (x2 - x1) * ease(o), y1 + (y2 - y1) * ease(o), o * br, '#ffffff'); }
  }
  return { s, u };
}
/* the small flowchart kept at the right while the experiment runs: 8 numbered pills, lit = boxes of the current step */
function flowMini(lit, done = 0, o = 1) {
  let u = `<div class="abs" style="left:1500px;top:140px;width:390px;opacity:${cl(o).toFixed(2)}">`;
  FLOW_SHORT.forEach((w, i) => { const on = lit.includes(i), d = i < done;
    u += `<div style="display:flex;align-items:center;gap:14px;margin:0 0 12px;padding:10px 16px 6px 10px;border-radius:40px;background:${on ? Y : d ? '#1b2b5c' : 'rgba(15,27,61,.82)'};border:3px solid ${on ? '#fff' : '#33488c'};color:${on ? '#0f1b3d' : '#fff'};font-size:40px;font-weight:700;opacity:${on || d ? 1 : 0.6}">` +
      `<span style="display:inline-flex;width:52px;height:52px;border-radius:50%;background:${on ? '#0f1b3d' : Y};color:${on ? Y : '#0f1b3d'};align-items:center;justify-content:center;font-size:36px;padding-top:4px;box-sizing:border-box">${BN(i + 1)}</span>${w}</div>`; });
  return u + `</div>`;
}
/* the experiment's own step (book p. 3) as a banner at the top left: "ধাপ ৪: পরীক্ষার পরিকল্পনা" */
function stepTag(n, w, p = 1) { return p > 0 ? `<div class="abs" style="left:60px;top:150px;opacity:${cl(p).toFixed(2)}"><span class="lab move" style="transform:none;font-size:48px;padding:18px 30px 12px">ধাপ ${BN(n)}: ${w}</span></div>` : ''; }
/* a phone showing a stopwatch at (x, y); sec = seconds shown, blur = digits spinning too fast to read */
function phoneWatch(x, y, sec, blur = false, o = 1) {
  if (o <= 0) return '';
  const m = Math.floor(sec / 60), s2 = Math.floor(sec % 60), txt = BN(String(m).padStart(2, '0') + ':' + String(s2).padStart(2, '0'));
  return `<div class="abs" style="left:${x - 110}px;top:${y - 190}px;width:220px;height:380px;border-radius:34px;background:#15181d;border:6px solid #3a3f47;box-sizing:border-box;opacity:${cl(o).toFixed(2)};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px">` +
    `<div style="color:#9fb0c2;font-size:40px;font-weight:600">স্টপওয়াচ</div><div style="color:#fff;font-size:58px;font-weight:700;filter:${blur ? 'blur(5px)' : 'none'}">${txt}</div>` +
    `<div style="width:84px;height:84px;border-radius:50%;background:#2a9d5c;border:5px solid #fff;box-sizing:border-box"></div></div>`;
}

/* measuring the rope with a forearm (হাত = elbow to fingertip): rope 20 ft = 6.096 m (K2.RL). Yours: 6.096 / 16 = 0.381 m,
   your friend's: 6.096 / 17 = 0.359 m. Marks at every হাত, yours on the near side of the rope, your friend's on the far side. */
const HAT = { you: K2.RL / 16, fr: K2.RL / 17 };
function ropeMarks(P, L, n, side, o = 1) {
  let s = ''; const z = K2.RZ + side * 0.05;
  for (let k = 1; k <= n; k++) { const x = K2.X + K2.R0 + k * L; s += path3(P, [[x, 0.003, K2.RZ + side * 0.012], [x, 0.003, z + side * 0.07]], Q1.len, 8, '', o); }
  return s;
}
/* the forearm lying on the rope with its fingertip at distance d from the rope's start (the 'mouse' hand: flat, forearm in line) */
function ropeHand(d) { return { n: 'mouse', at: [K2.X + K2.R0 + d - 0.085, 0.022, K2.RZ], y: [1, 0, 0], z: [0, 1, 0] }; }
/* "ঘটনা ১" chip at the top right for the three cases of scene 6 */
function badgeCase(n, p = 1) { return p > 0 ? `<div class="abs" style="right:50px;top:40px;opacity:${cl(p).toFixed(2)}"><span class="lab name" style="transform:none;font-size:46px;padding:16px 28px 12px">ঘটনা ${BN(n)}</span></div>` : ''; }
