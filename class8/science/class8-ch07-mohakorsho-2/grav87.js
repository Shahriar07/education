/* Class 8 chapter 7 videos 1 and 2: 2D pictures and cards for either style set. Video 1 loads h72.js (set ক: navy, KC1), video 2
   does not (set খ: cream, K2C); every helper asks which set it is in (SETK of nerve85.js).
   One colour per quantity, the same in both videos and in the picture, the labels and every formula (rule 08, pattern 5; plan):
   ভর (m, m₁, m₂, M) green, দূরত্ব (d, R, height) blue, বল and ওজন (F, W) pink, অভিকর্ষজ ত্বরণ g red, G yellow (the accent). */
const GK = { m: 'g', d: 'b', F: 'p', W: 'p', g: 'r', G: 'y', air: 'o', v: 'v' };
const gk = k => GK[k] || k;
/* colours: a line or fill on the 2D ground; text on a panel; a line over a 3D picture (always the bright light shade, rule 07) */
const GCl = k => SETK ? KC1[gk(k)] : K2C[gk(k)].b;
const GCt = k => SETK ? KC1[gk(k)] : K2C[gk(k)].t;
const GL = k => ({ g: '#7CE38B', b: '#7FD1FF', p: '#FF8FD0', r: '#FF6B5E', y: '#FFC83D', o: '#FFB070', v: '#B9A8FF', t: '#6FE0D2', w: '#ffffff' })[gk(k)];
const INKG = SETK ? '#ffffff' : '#0f1b3d', INK2G = SETK ? '#cfd8ee' : '#55607a';
/* a word in its quantity's colour, bold */
const cqG = (s, k) => `<span style="color:${GCt(k)};font-weight:700">${s}</span>`;
const lab7 = (x, y, s, k, o = 1, size = 42) => labK(x, y, s, gk(k), o, size);
/* a fraction set as at school: numerator over a bar over the denominator */
const frac = (a, b, size = 60) => `<span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.05;margin:0 6px"><span style="padding:0 8px">${a}</span><span style="align-self:stretch;height:${Math.max(4, Math.round(size / 14))}px;background:${INKG};margin:4px 0"></span><span style="padding:0 8px">${b}</span></span>`;
/* the title card: rays, three chips (class, subject, chapter 7), the title with its key words in the accent, a line that draws itself */
function titleCardG(t, title) {
  let s = bg2(), u = '';
  for (let i = 0; i < 16; i++) { const q = d => `${F(960 + 1500 * Math.cos((i * 22.5 + t * 3) * Math.PI / 180 + d))},${F(560 + 1500 * Math.sin((i * 22.5 + t * 3) * Math.PI / 180 + d))}`; s += `<polygon points="960,560 ${q(-0.05)} ${q(0.05)}" fill="${SETK ? '#ffffff' : '#e3d6b8'}" opacity="${SETK ? 0.035 : 0.35}"/>`; }
  const up = k => `opacity:${cl(k).toFixed(2)};transform:translateY(${F(30 * (1 - ease(cl(k))))}px)`;
  u += `<div class="abs trow" style="${up(pr(t, 0.3, 0.9))}"><span class="tchip">অষ্টম শ্রেণি</span><span class="tchip o">বিজ্ঞান</span><span class="tchip">অধ্যায় ৭: পৃথিবী ও মহাকর্ষ</span></div>`;
  u += `<div class="abs title" style="${up(pr(t, 0.7, 1.4))};font-size:96px;top:250px">${title}</div>`;
  const lw = 1500 * ease(pr(t, 1.3, 2.3)); s += `<rect x="${F(960 - lw / 2)}" y="505" width="${F(lw)}" height="12" rx="6" fill="${SETK ? Y : '#3FB8A8'}"/>`;
  return { s, u };
}
/* a panel that holds formulas (navy in set ক, white in set খ) */
function fpanel(x, y, w, h, o = 1) { if (o <= 0) return ''; return `<div class="abs" style="left:${F(x)}px;top:${F(y)}px;width:${F(w)}px;height:${F(h)}px;box-sizing:border-box;border-radius:34px;opacity:${cl(o).toFixed(2)};${SETK ? 'background:rgba(15,27,61,.95);border:4px solid #33488c;box-shadow:0 12px 0 rgba(0,0,0,.25)' : 'background:#fff;border:4px solid #e6dcc6;box-shadow:0 12px 30px rgba(15,27,61,.12)'}"></div>`; }
/* a formula: parts = [[html, p, b]] laid out on one line, centred in (x, w); p appears, b brightness (1 spoken, 0.85 dimmed: rule 08) */
function fline(x, w, y, parts, o = 1, size = 64) {
  if (o <= 0) return '';
  return `<div class="abs" style="left:${F(x)}px;width:${F(w)}px;top:${F(y)}px;display:flex;justify-content:center;align-items:center;gap:6px;color:${INKG};font-weight:700;font-size:${size}px;line-height:1.1;opacity:${cl(o).toFixed(2)}">` +
    parts.map(([h, p, b = 1]) => `<span style="opacity:${(cl(p) * b).toFixed(2)};display:inline-flex;align-items:center;transform:scale(${(0.85 + 0.15 * back(cl(p))).toFixed(3)})">${h}</span>`).join('') + `</div>`;
}
/* a calculation written as at school (rule 08, pattern 8): one step per line, the = signs one under another.
   lines = [[left, right, p, b]]; the left column is right-aligned at x0, '=' at x0, the right column starts after it */
function calc(x0, y, lines, o = 1, size = 58, lh = 1.6) {
  if (o <= 0) return '';
  return lines.map(([l, r, p, b = 1], i) => p <= 0 ? '' : `<div class="abs" style="left:${F(x0 - 1100)}px;width:2200px;top:${F(y + i * size * lh)}px;display:grid;grid-template-columns:1100px 70px 1030px;align-items:center;color:${INKG};font-weight:700;font-size:${size}px;line-height:1.1;opacity:${(cl(p) * b * cl(o)).toFixed(2)}">` +
    `<span style="text-align:right">${l}</span><span style="text-align:center">=</span><span>${r}</span></div>`).join('');
}
/* bars of proportion: rows = [[label, value (0..1 of full width), key]], each bar grows */
function bars(x, y, w, rows, o = 1, size = 46, gap = 110) {
  if (o <= 0) return { s: '', u: '' }; let s = '', u = '';
  rows.forEach(([lb, val, k, p = 1, txt = ''], i) => { if (p <= 0) return; const yy = y + i * gap, ww = w * val * ease(cl(p));
    s += `<rect x="${F(x)}" y="${F(yy)}" width="${F(Math.max(8, ww))}" height="60" rx="14" fill="${GCl(k)}" opacity="${cl(o).toFixed(2)}"/>`;
    u += `<div class="abs" style="left:${F(x - 470)}px;width:440px;top:${F(yy + 4)}px;text-align:right;color:${INKG};font-weight:700;font-size:${size}px;opacity:${cl(o * p).toFixed(2)}">${lb}</div>`;
    if (txt) u += `<div class="abs" style="left:${F(x + ww + 24)}px;top:${F(yy + 4)}px;color:${GCt(k)};font-weight:700;font-size:${size}px;white-space:nowrap;opacity:${cl(o * p).toFixed(2)}">${txt}</div>`; });
  return { s, u };
}
/* the Earth seen from space: ocean, land, clouds; the night half turned away from the Sun (sunA = direction to the Sun, radians, screen);
   flat = how much it is squashed at the poles (drawn larger than the real 0.3 %, with "স্কেল অনুযায়ী নয়"), rot = spin (land moves) */
function earth2D(cx, cy, r, sunA = Math.PI, flat = 0, rot = 0, o = 1, id = 'e') {
  if (o <= 0) return ''; const ry = r * (1 - flat);
  let s = `<defs><clipPath id="cp${id}"><ellipse cx="${F(cx)}" cy="${F(cy)}" rx="${F(r)}" ry="${F(ry)}"/></clipPath><radialGradient id="oc${id}" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#4f9de0"/><stop offset="1" stop-color="#1c4f8f"/></radialGradient></defs>`;
  s += `<g opacity="${cl(o).toFixed(2)}"><ellipse cx="${F(cx)}" cy="${F(cy)}" rx="${F(r)}" ry="${F(ry)}" fill="url(#oc${id})"/><g clip-path="url(#cp${id})">`;
  [[-0.35, -0.25, 0.32, 0.22], [0.25, 0.05, 0.28, 0.34], [-0.1, 0.45, 0.22, 0.14], [0.6, -0.45, 0.2, 0.16], [-0.75, 0.2, 0.16, 0.24]].forEach(([dx, dy, a, b], i) => {
    let x = ((dx + rot / Math.PI + 3) % 2) - 1; x = x * 1.4; s += `<ellipse cx="${F(cx + x * r)}" cy="${F(cy + dy * ry)}" rx="${F(a * r)}" ry="${F(b * ry)}" fill="#5d9a45" transform="rotate(${i * 23} ${F(cx + x * r)} ${F(cy + dy * ry)})"/>`; });
  s += `<rect x="${F(cx - r)}" y="${F(cy - ry)}" width="${F(2 * r)}" height="${F(ry * 0.14)}" fill="#f4f8fb"/><rect x="${F(cx - r)}" y="${F(cy + ry * 0.86)}" width="${F(2 * r)}" height="${F(ry * 0.14)}" fill="#f4f8fb"/>`;
  /* the night half: a dark half-disc on the side away from the Sun, with a soft edge */
  const nx = -Math.cos(sunA), ny = -Math.sin(sunA), a = Math.atan2(ny, nx) * 180 / Math.PI;
  s += `<g transform="rotate(${F(a)} ${F(cx)} ${F(cy)})"><rect x="${F(cx + r * 0.06)}" y="${F(cy - r * 1.1)}" width="${F(r * 1.2)}" height="${F(r * 2.2)}" fill="#020614" opacity=".62"/><rect x="${F(cx - r * 0.06)}" y="${F(cy - r * 1.1)}" width="${F(r * 0.12)}" height="${F(r * 2.2)}" fill="#020614" opacity=".3"/></g>`;
  s += `</g><ellipse cx="${F(cx)}" cy="${F(cy)}" rx="${F(r)}" ry="${F(ry)}" fill="none" stroke="#9fd3ff" stroke-width="5" opacity=".7"/></g>`;
  return s;
}
/* the Sun: a glowing disc */
function sun2D(cx, cy, r, o = 1) { if (o <= 0) return ''; return `<defs><radialGradient id="sg87"><stop offset="0" stop-color="#fff6c8"/><stop offset="0.6" stop-color="#ffd23f"/><stop offset="1" stop-color="#ff9f1c"/></radialGradient><radialGradient id="sh87"><stop offset="0.55" stop-color="#ffd23f" stop-opacity=".45"/><stop offset="1" stop-color="#ffd23f" stop-opacity="0"/></radialGradient></defs><g opacity="${cl(o).toFixed(2)}"><circle cx="${F(cx)}" cy="${F(cy)}" r="${F(r * 1.5)}" fill="url(#sh87)"/><circle cx="${F(cx)}" cy="${F(cy)}" r="${F(r)}" fill="url(#sg87)"/></g>`; }
/* the Moon in 2D, lit side towards sunA */
function moon2D(cx, cy, r, sunA = Math.PI, o = 1) { if (o <= 0) return ''; const a = Math.atan2(-Math.sin(sunA), -Math.cos(sunA)) * 180 / Math.PI;
  return `<defs><clipPath id="cm87"><circle cx="${F(cx)}" cy="${F(cy)}" r="${F(r)}"/></clipPath></defs><g opacity="${cl(o).toFixed(2)}"><circle cx="${F(cx)}" cy="${F(cy)}" r="${F(r)}" fill="#c9c7c2"/><g clip-path="url(#cm87)"><circle cx="${F(cx - r * 0.3)}" cy="${F(cy - r * 0.2)}" r="${F(r * 0.22)}" fill="#a9a6a0"/><circle cx="${F(cx + r * 0.35)}" cy="${F(cy + r * 0.3)}" r="${F(r * 0.15)}" fill="#a9a6a0"/><g transform="rotate(${F(a)} ${F(cx)} ${F(cy)})"><rect x="${F(cx)}" y="${F(cy - r)}" width="${F(r)}" height="${F(2 * r)}" fill="#020614" opacity=".6"/></g></g></g>`; }
/* a star field for space scenes (fixed by seed) */
function stars87(n = 140, o = 1) { let s = '', sd = 5; const r = () => (sd = (sd * 16807) % 2147483647) / 2147483647; for (let i = 0; i < n; i++) s += `<circle cx="${F(r() * 1920)}" cy="${F(r() * 1080)}" r="${F(1 + 2 * r())}" fill="#fff" opacity="${F(0.35 + 0.5 * r())}"/>`; return `<g opacity="${cl(o).toFixed(2)}">${s}</g>`; }
/* a space ground for 2D space parts */
function space87() { return `<rect width="1920" height="1080" fill="#050a1c"/>` + stars87(); }
/* a ball (a mass) in 2D with its name inside: k colour, r radius */
function mass2D(cx, cy, r, name, k = 'm', o = 1) { if (o <= 0) return ''; const c = GCl(k);
  return `<g opacity="${cl(o).toFixed(2)}"><circle cx="${F(cx)}" cy="${F(cy + r * 0.12)}" r="${F(r)}" fill="#000" opacity=".2"/><circle cx="${F(cx)}" cy="${F(cy)}" r="${F(r)}" fill="${c}" stroke="${SETK ? '#0f1b3d' : '#fff'}" stroke-width="5"/>` +
    `<circle cx="${F(cx - r * 0.3)}" cy="${F(cy - r * 0.3)}" r="${F(r * 0.25)}" fill="#fff" opacity=".35"/><text x="${F(cx)}" y="${F(cy + r * 0.28)}" text-anchor="middle" font-family="Hind Siliguri" font-weight="700" font-size="${F(Math.max(40, r * 0.75))}" fill="#1a1a2e">${name}</text></g>`; }
/* a force arrow on the 2D ground: from (x1,y1) to (x2,y2), the force colour */
const farrow = (x1, y1, x2, y2, o = 1, k = 'F') => arrow2(x1, y1, x2, y2, o, SETK ? GL(k) : GCl(k));
/* a speed meter: a vertical bar that fills to v of vmax, the value below */
function meter(x, y, h, v, vmax, label, k = 'v', o = 1) {
  if (o <= 0) return { s: '', u: '' }; const f = Math.max(0, Math.min(1, v / vmax));
  const s = `<g opacity="${cl(o).toFixed(2)}"><rect x="${F(x - 30)}" y="${F(y)}" width="60" height="${F(h)}" rx="18" fill="${SETK ? '#1b2b5c' : '#ffffff'}" stroke="${SETK ? '#33488c' : '#e6dcc6'}" stroke-width="4"/><rect x="${F(x - 22)}" y="${F(y + h - 8 - (h - 16) * f)}" width="44" height="${F((h - 16) * f)}" rx="12" fill="${GCl(k)}"/></g>`;
  return { s, u: `<div class="abs" style="left:${F(x - 200)}px;width:400px;top:${F(y + h + 14)}px;text-align:center;color:${INKG};font-weight:700;font-size:46px;opacity:${cl(o).toFixed(2)}">${label}</div>` };
}
/* a cross-section of the Earth (video 2, ৬গ): crust, mantle, core; a hill on top and a mine going down */
function earthCut(cx, cy, r, o = 1) {
  if (o <= 0) return ''; return `<g opacity="${cl(o).toFixed(2)}"><circle cx="${F(cx)}" cy="${F(cy)}" r="${F(r)}" fill="#7a5a3a"/><circle cx="${F(cx)}" cy="${F(cy)}" r="${F(r * 0.94)}" fill="#c4572a"/><circle cx="${F(cx)}" cy="${F(cy)}" r="${F(r * 0.55)}" fill="#e88b2e"/><circle cx="${F(cx)}" cy="${F(cy)}" r="${F(r * 0.3)}" fill="#ffd166"/>` +
    `<path d="M ${F(cx - r * 0.25)} ${F(cy - r * 0.968)} L ${F(cx - r * 0.06)} ${F(cy - r * 1.18)} L ${F(cx + r * 0.12)} ${F(cy - r * 0.99)} Z" fill="#7a5a3a"/></g>`;
}
const TITLE871 = '<b>মহাকর্ষ</b>, অভিকর্ষ ও<br><b>অভিকর্ষজ ত্বরণ</b>';
const TITLE872 = '<b>ভর</b>, <b>ওজন</b> ও ওজনহীনতা';
/* the hint row of ভেবে বলো, either set: the question, the hint below in the accent's deep shade */
function hint7(y, n, q, h, o = 1) { return prow(y, n, `${q}<br><span style="font-size:44px;color:${SETK ? Y : '#6E4C00'}">হিন্ট: ${h}</span>`, 'w', o, 180, 1560, 50); }
/* a case card, either set (scene 6) */
const case7 = (x, y, w, h, n, title, body, k, o = 1, b = 1) => caseN(x, y, w, h, n, title, body, gk(k), o, b);
