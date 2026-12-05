/* Class 7 chapter 1 video 2: style set ক (07-screen-style.md). Video 1 was set খ; its helpers (micro71.js, h2.js) are redrawn here
   on navy with solid label pills, so the parts can call them by the same names. Loaded after micro71.js.
   One light colour per thing for the whole video (plan, 08 pattern 5): ছত্রাক light red, শৈবাল light green, অ্যামিবা light blue,
   এন্টামিবা light pink; yellow for the accent, food and the key idea. */
const KC1 = { g: '#7CE38B', b: '#7FD1FF', r: '#FF6B5E', p: '#FF8FD0', y: '#FFC83D', t: '#6FE0D2', v: '#B9A8FF', o: '#FFB070', w: '#ffffff' };
/* the four things of this video, by name */
const KK = { fun: 'r', alg: 'g', amo: 'b', ent: 'p' };
const k1 = k => KC1[KK[k] || k] || k;
/* navy ground of a 2D part */
function bg2() { return `<rect width="1920" height="1080" fill="${NAVY}"/>`; }
/* a solid label pill (set ক): the colour as fill, dark ink, a navy border */
function labK(x, y, s, k = 'y', o = 1, size = 42) {
  if (o <= 0) return ''; const c = k1(k);
  if (k === 'w') return `<div class="abs" style="left:${F(x)}px;top:${F(y)}px;opacity:${cl(o).toFixed(2)}"><span class="lab name" style="font-size:${size}px">${s}</span></div>`;   /* a name: navy with a yellow border */
  return `<div class="abs" style="left:${F(x)}px;top:${F(y)}px;opacity:${cl(o).toFixed(2)}"><span style="display:inline-block;transform:translate(-50%,-50%);background:${c};color:#1a1a2e;font-weight:700;font-size:${size}px;line-height:1;padding:14px 26px 10px;border-radius:32px;white-space:nowrap;border:3px solid #0f1b3d;box-shadow:0 6px 0 rgba(0,0,0,.25)">${s}</span></div>`;
}
/* a label with a pointer line from the pill to a point on the picture (labels of চিত্র ১.৬ to ১.৮) */
function labPt(px, py, lx, ly, s, k = 'w', o = 1, size = 42) {
  if (o <= 0) return { s: '', u: '' }; const c = k1(k);
  return { s: `<g opacity="${cl(o).toFixed(2)}"><line x1="${F(px)}" y1="${F(py)}" x2="${F(lx)}" y2="${F(ly)}" stroke="#0f1b3d" stroke-width="10" stroke-linecap="round"/><line x1="${F(px)}" y1="${F(py)}" x2="${F(lx)}" y2="${F(ly)}" stroke="${c}" stroke-width="6" stroke-linecap="round"/><circle cx="${F(px)}" cy="${F(py)}" r="10" fill="${c}" stroke="#0f1b3d" stroke-width="3"/></g>`,
    u: labK(lx, ly, s, k, o, size) };
}
/* a navy panel */
function panel(x, y, w, h, o = 1) { return o > 0 ? `<div class="abs" style="left:${F(x)}px;top:${F(y)}px;width:${F(w)}px;height:${F(h)}px;background:rgba(15,27,61,.94);border:3px solid #33488c;border-radius:36px;box-shadow:0 12px 0 rgba(0,0,0,.25);opacity:${cl(o).toFixed(2)}"></div>` : ''; }
/* one term of a definition: coloured outline chip on navy; b = brightness (1 being spoken, about 0.4 dimmed) */
function chip2(s, k = 'w', size = 56, b = 1) { const c = k1(k); return `<span style="display:inline-block;color:${c};border:5px solid ${c};border-radius:22px;padding:8px 22px 2px;font-weight:700;font-size:${size}px;line-height:1.25;opacity:${b};white-space:nowrap;background:rgba(15,27,61,.75)">${s}</span>`; }
const opK = (s, size = 60) => `<span style="font-weight:700;font-size:${size}px;color:#fff;padding:0 8px">${s}</span>`;
/* a navy row with a number circle in the row's colour (recap, lists, hints) */
function prow(y, n, html, k = 'w', o = 1, x = 210, w = 1500, size = 50) {
  if (o <= 0) return ''; const c = k1(k), bc = k === 'w' ? '#33488c' : c;
  return `<div class="abs" style="left:${x}px;top:${y}px;width:${w}px;box-sizing:border-box;display:flex;align-items:center;gap:30px;background:#1b2b5c;border:4px solid ${bc};border-radius:34px;padding:20px 36px 14px;color:#fff;font-size:${size}px;font-weight:600;line-height:1.35;opacity:${cl(o).toFixed(2)}">` +
    (n !== null ? `<span style="flex:none;display:inline-flex;width:80px;height:80px;border-radius:50%;background:${k === 'w' ? Y : c};color:#0f1b3d;align-items:center;justify-content:center;font-size:52px;font-weight:700;padding-top:6px;box-sizing:border-box">${n}</span>` : '') + `<span>${html}</span></div>`;
}
/* banner (yellow, set ক) with a small icon in a navy circle */
function banner2(s, p, o = 1, y = 110, icon = '✎') { if (p <= 0 || o <= 0) return ''; return `<div class="abs" style="left:0;width:1920px;top:${y}px;display:flex;justify-content:center;opacity:${cl(o).toFixed(2)}"><div class="banner" style="display:flex;align-items:center;gap:24px;transform:scale(${back(p).toFixed(3)})"><span style="display:inline-flex;width:80px;height:80px;border-radius:50%;background:#0f1b3d;color:${Y};align-items:center;justify-content:center;font-size:48px">${icon}</span>${s}</div></div>`; }
/* a word in its thing's light colour, for sentences on navy cards */
const cwK = (s, k) => `<span style="color:${k1(k)};font-weight:700">${s}</span>`;
/* the title card of this video (set ক): navy, faint white rays, three chips, the title with its key words in yellow, a yellow line */
function titleCard7(t, title) {
  let s = bg(NAVY), u = '';
  for (let i = 0; i < 16; i++) { const q = d => `${F(960 + 1500 * Math.cos((i * 22.5 + t * 3) * Math.PI / 180 + d))},${F(560 + 1500 * Math.sin((i * 22.5 + t * 3) * Math.PI / 180 + d))}`; s += `<polygon points="960,560 ${q(-0.05)} ${q(0.05)}" fill="#fff" opacity=".035"/>`; }
  const up = k => `opacity:${cl(k).toFixed(2)};transform:translateY(${F(30 * (1 - ease(cl(k))))}px)`;
  u += `<div class="abs trow" style="${up(pr(t, 0.3, 0.9))}"><span class="tchip">সপ্তম শ্রেণি</span><span class="tchip o">বিজ্ঞান</span><span class="tchip">অধ্যায় ১: নিম্নশ্রেণির জীব</span></div>`;
  u += `<div class="abs title" style="${up(pr(t, 0.7, 1.4))};font-size:100px;top:250px">${title}</div>`;
  const lw = 1500 * ease(pr(t, 1.3, 2.3)); s += `<rect x="${F(960 - lw / 2)}" y="425" width="${F(lw)}" height="12" rx="6" fill="${Y}"/>`;
  return { s, u };
}
const TITLE72 = '<b>ছত্রাক</b>, <b>শৈবাল</b>, অ্যামিবা ও এন্টামিবা';
/* a tag that says which group a thing in "around us" belongs to */
function kindTag72(x, y, kind, o = 1) { const n = { fun: 'ছত্রাক', alg: 'শৈবাল', amo: 'অ্যামিবা' }[kind]; return labK(x, y, n, kind, o, 44); }
/* a hint row for ভেবে বলো: the question in white, the hint in yellow (never the answer) */
function hintRow(y, n, q, h, o = 1) { return prow(y, n, `${q}<br><span style="font-size:44px;color:${Y}">হিন্ট: ${h}</span>`, 'w', o, 180, 1560, 50); }

/* a numbered case heading (scene 6): yellow circle with a Bangla numeral, then the case name, centred at x */
function caseHd(x, y, n, txt, o = 1, size = 52) { if (o <= 0) return ''; return `<div class="abs" style="left:${F(x - 700)}px;width:1400px;top:${F(y)}px;display:flex;justify-content:center;align-items:center;gap:22px;opacity:${cl(o).toFixed(2)}"><span style="display:inline-flex;align-items:center;justify-content:center;width:${F(size * 1.45)}px;height:${F(size * 1.45)}px;border-radius:50%;background:${Y};color:#1a1a2e;font-weight:700;font-size:${F(size)}px">${n}</span><span style="color:#fff;font-weight:700;font-size:${F(size)}px">${txt}</span></div>`; }
