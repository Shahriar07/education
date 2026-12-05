/* Chapter 1 video 3: 2D helpers in style set ক (07-screen-style.md): navy panels, yellow term cards and banners, solid label pills.
   One colour per quantity (08, pattern 5), alike in the picture, its labels and its formula terms:
   length (দৈর্ঘ্য, প্রস্থ, উচ্চতা) light green, time light blue, temperature light red, area (derived) light orange,
   volume (derived; violet so it can be told from area, approved 2026-12-04) light violet; numbers and key ideas yellow. */
const Q3 = { len: '#7CE38B', time: '#7FD1FF', temp: '#FF6B5E', area: '#FFB070', vol: '#B9A8FF', num: '#FFC83D', w: '#ffffff' };
/* a solid label pill on the picture (set ক): fill = the quantity's colour, dark ink text */
function labQ(x, y, s, c = Q3.num, o = 1, size = 44) {
  if (o <= 0) return '';
  return `<div class="abs" style="left:${F(x)}px;top:${F(y)}px;opacity:${cl(o).toFixed(2)}"><span style="display:inline-block;transform:translate(-50%,-50%);background:${c};color:#1a1a2e;font-weight:700;font-size:${size}px;line-height:1;padding:14px 26px 10px;border-radius:32px;white-space:nowrap;border:3px solid #0f1b3d;box-shadow:0 6px 0 rgba(0,0,0,.25)">${s}</span></div>`;
}
/* a navy name label with a yellow border */
function labN(x, y, s, o = 1, size = 42) { return o > 0 ? `<div class="abs" style="left:${F(x)}px;top:${F(y)}px;opacity:${cl(o).toFixed(2)}"><span class="lab name" style="font-size:${size}px">${s}</span></div>` : ''; }
/* a navy panel to hold coloured text and formulas (light colours never sit on white, 08 pattern 5) */
function panelN(x, y, w, h, o = 1) { return o > 0 ? `<div class="abs" style="left:${F(x)}px;top:${F(y)}px;width:${F(w)}px;height:${F(h)}px;background:rgba(15,27,61,.94);border:3px solid #33488c;border-radius:36px;box-shadow:0 12px 0 rgba(0,0,0,.25);opacity:${cl(o).toFixed(2)}"></div>` : ''; }
/* one formula term in its quantity's colour on navy; b = brightness (1 = being spoken, 0.4 = dimmed) */
function chipQ(s, c = '#fff', size = 58, b = 1) { return `<span style="display:inline-block;color:${c};border:5px solid ${c};border-radius:22px;padding:8px 22px 2px;font-weight:700;font-size:${size}px;line-height:1.25;opacity:${b};white-space:nowrap;background:rgba(15,27,61,.6)">${s}</span>`; }
const opQ = (s, size = 62) => `<span style="font-weight:700;font-size:${size}px;color:#fff;padding:0 6px">${s}</span>`;
/* a centred row of formula pieces appearing one by one: parts = [[html, p]] */
function eqRow(y, parts, o = 1, x = 0, w = 1920) {
  return o > 0 ? `<div class="abs" style="left:${x}px;width:${w}px;top:${y}px;display:flex;justify-content:center;align-items:center;gap:10px;opacity:${cl(o).toFixed(2)}">` +
    parts.map(([h, p]) => `<span style="opacity:${cl(p).toFixed(2)};transform:scale(${(0.85 + 0.15 * back(cl(p))).toFixed(3)});display:inline-block">${h}</span>`).join('') + `</div>` : '';
}
/* a calculation written as at school (08 pattern 8): one step per line, the = signs one under another.
   rows = [[left html, right html, p]]; the left of a later row is usually '' */
function calc(x, y, rows, o = 1, size = 56, lw = 520) {
  if (o <= 0) return '';
  return `<div class="abs" style="left:${F(x)}px;top:${F(y)}px;opacity:${cl(o).toFixed(2)};font-weight:700;font-size:${size}px;color:#fff;line-height:1.5">` +
    rows.map(([l, r, p]) => `<div style="display:flex;align-items:baseline;opacity:${cl(p).toFixed(2)}"><span style="display:inline-block;width:${lw}px;text-align:right">${l}</span><span style="display:inline-block;width:70px;text-align:center">=</span><span>${r}</span></div>`).join('') + `</div>`;
}
/* coloured inline text */
const cq = (s, c) => `<span style="color:${c}">${s}</span>`;
/* a navy row with a yellow number circle (recap, cases) */
function rowN(y, n, html, o = 1, x = 210, w = 1500, size = 50) {
  if (o <= 0) return '';
  return `<div class="abs rrow" style="top:${y}px;left:${x}px;width:${w}px;font-size:${size}px;opacity:${cl(o).toFixed(2)}">` + (n !== null ? `<span class="num">${n}</span>` : '') + `<span>${html}</span></div>`;
}
/* the title card of this video */
function titleCard3(t) {
  let s = bg(NAVY), u = '';
  for (let i = 0; i < 16; i++) { const q = d => `${F(960 + 1500 * Math.cos((i * 22.5 + t * 3) * Math.PI / 180 + d))},${F(560 + 1500 * Math.sin((i * 22.5 + t * 3) * Math.PI / 180 + d))}`; s += `<polygon points="960,560 ${q(-0.05)} ${q(0.05)}" fill="#fff" opacity=".035"/>`; }
  const up = k => `opacity:${cl(k).toFixed(2)};transform:translateY(${F(30 * (1 - ease(cl(k))))}px)`;
  u += `<div class="abs trow" style="${up(pr(t, 0.3, 0.9))}"><span class="tchip">ষষ্ঠ শ্রেণি</span><span class="tchip o">বিজ্ঞান</span><span class="tchip">অধ্যায় ১: বৈজ্ঞানিক প্রক্রিয়া ও পরিমাপ</span></div>`;
  u += `<div class="abs title" style="${up(pr(t, 0.7, 1.4))};font-size:116px;top:280px"><b>ক্ষেত্রফল</b>, <b>আয়তন</b> ও <b>তাপমাত্রার</b> পরিমাপ</div>`;
  const lw = 1500 * ease(pr(t, 1.3, 2.3)); s += `<rect x="${F(960 - lw / 2)}" y="470" width="${F(lw)}" height="12" rx="6" fill="${Y}"/>`;
  return { s, u };
}
/* a navy hint card: a question from the book's exercises and its hint (never the answer) */
function hintCard(y, q, h, o = 1) {
  return o > 0 ? `<div class="abs" style="left:160px;width:1600px;top:${y}px;box-sizing:border-box;background:#1b2b5c;border:3px solid #33488c;border-radius:34px;padding:24px 40px 18px;color:#fff;opacity:${cl(o).toFixed(2)}"><div style="font-size:48px;font-weight:700;line-height:1.3">${q}</div><div style="font-size:46px;font-weight:600;line-height:1.35;color:${Y};margin-top:8px">ইঙ্গিত: ${h}</div></div>` : '';
}
/* water level (m above the zero mark) in a measuring cylinder of capacity cap holding V0 ml, while an upright prism of
   cross-section Ap (m²) and height H hangs with its bottom yb above the zero mark: the water it pushes aside lifts the level.
   Not touching the water: V0 / Ac. Partly in: Ac y = V0 + Ap (y − yb), so y = (V0 − Ap yb) / (Ac − Ap). Wholly in: (V0 + Ap H) / Ac */
function sinkLevel(cap, V0ml, Ap, H, yb) {
  const Ac = Math.PI * MC[cap].RI * MC[cap].RI, V0 = V0ml * 1e-6, y0 = V0 / Ac;
  if (yb >= y0) return y0;
  const y = (V0 - Ap * Math.max(yb, 0)) / (Ac - Ap);
  return y - yb > H ? (V0 + Ap * H) / Ac : y;
}
/* the reading in ml for a level y */
const levelMl = (cap, y) => y / mlH(cap, 1);
/* a safety card (fire, glass, mercury): navy with a red border and a warning sign */
function safetyCard(lines, o = 1, y = 160, w = 1300) {
  return o > 0 ? `<div class="abs" style="left:${960 - w / 2}px;width:${w}px;top:${y}px;box-sizing:border-box;background:rgba(15,27,61,.96);border:6px solid #FF6B5E;border-radius:34px;padding:22px 40px 18px;color:#fff;opacity:${cl(o).toFixed(2)}">` +
    `<div style="font-size:56px;font-weight:700;color:#FF6B5E">⚠ সাবধান</div>` + lines.map(l => `<div style="font-size:48px;font-weight:600;line-height:1.4">${l}</div>`).join('') + `</div>` : '';
}
/* the thermometer lying on the bench, its scale turned up towards the viewer (fig 1.6 is a side view of it lying flat) */
const TH_BENCH = { x: -0.065, z: 0.05 };
const thOnBench = (T, roll = -0.55) => ({ at: [K6.X + TH_BENCH.x, K6.TY + TH.R + 0.0002, K6.Z + TH_BENCH.z], dir: [1, 0, 0], roll, T });
/* the body temperature while the thermometer is in the armpit: T(s) = 98 − 3 e^(−s / 15), s in seconds; 97.95 at 60 s */
const thT = s => 98 - 3 * Math.exp(-s / 15);
