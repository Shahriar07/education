/* Chapter 1 video 2: 2D helpers in style set খ (07-screen-style.md): cream ground, white panels, each quantity a pastel fill
   with a border of its mid shade and deep text (rule 08, pattern 5). Quantities of this video: length green, mass pink,
   time blue, area and volume (derived) red; numbers and the key idea yellow; terms and banners teal. */
const K2C = {
  g: { f: '#E4F5E3', b: '#5DBE6C', t: '#1F6B2E' }, b: { f: '#E2F1FB', b: '#5AA9DE', t: '#174F7A' },
  r: { f: '#FDE6E3', b: '#F0705F', t: '#9B2A1F' }, p: { f: '#FCE5F3', b: '#E57DB8', t: '#8E2463' },
  y: { f: '#FFF4D6', b: '#E9B12E', t: '#6E4C00' }, t: { f: '#DDF4F1', b: '#3FB8A8', t: '#145C54' },
  v: { f: '#EEEAFD', b: '#8C7AE6', t: '#3F2E8C' }, o: { f: '#FFE9DA', b: '#F2965A', t: '#8A3A0E' }, w: { f: '#ffffff', b: '#e6dcc6', t: '#0f1b3d' } };
/* the seven fundamental quantities, each its own colour, the same wherever it appears (my note 2026-12-03); derived quantities orange */
const QK = { len: 'g', mass: 'p', time: 'b', temp: 'r', cur: 't', lum: 'y', amt: 'v', der: 'o', num: 'y' };
const SEVEN = [['দৈর্ঘ্য', 'মিটার', 'g'], ['ভর', 'কিলোগ্রাম', 'p'], ['সময়', 'সেকেন্ড', 'b'], ['তাপমাত্রা', 'কেলভিন', 'r'], ['বিদ্যুৎ প্রবাহ', 'অ্যাম্পিয়ার', 't'], ['আলোক ঔজ্জ্বল্য', 'ক্যান্ডেলা', 'y'], ['পদার্থের পরিমাণ', 'মোল', 'v']];
const CREAM = '#F6F1E6';
/* the cream ground of a 2D part */
function bg2() { return `<rect width="1920" height="1080" fill="${CREAM}"/>`; }
/* a pastel pill label on the picture: k = colour key, with a dot of the mid shade before the word */
function labK(x, y, s, k = 'b', o = 1, size = 40) {
  if (o <= 0) return ''; const c = K2C[k];
  return `<div class="abs" style="left:${F(x)}px;top:${F(y)}px;opacity:${cl(o).toFixed(2)}"><span style="display:inline-flex;align-items:center;gap:12px;transform:translate(-50%,-50%);background:${c.f};color:${c.t};border:4px solid ${c.b};font-weight:700;font-size:${size}px;line-height:1;padding:12px 24px 8px 16px;border-radius:30px;white-space:nowrap;box-shadow:0 6px 16px rgba(0,0,0,.22)"><span style="width:18px;height:18px;border-radius:50%;background:${c.b};margin-top:-4px"></span>${s}</span></div>`;
}
/* a white panel with a soft shadow */
function panel(x, y, w, h, o = 1) { return o > 0 ? `<div class="abs" style="left:${F(x)}px;top:${F(y)}px;width:${F(w)}px;height:${F(h)}px;background:#fff;border:3px solid #e6dcc6;border-radius:36px;box-shadow:0 12px 30px rgba(15,27,61,.12);opacity:${cl(o).toFixed(2)}"></div>` : ''; }
/* one term of a formula as a pastel chip (k colour key); b = brightness: 1 = being spoken, about 0.45 = dimmed */
function chip2(s, k = 'w', size = 56, b = 1) { const c = K2C[k]; return `<span style="display:inline-block;background:${c.f};color:${c.t};border:5px solid ${c.b};border-radius:22px;padding:10px 24px 4px;font-weight:700;font-size:${size}px;line-height:1.25;opacity:${b};white-space:nowrap">${s}</span>`; }
const op2 = (s, size = 60) => `<span style="font-weight:700;font-size:${size}px;color:#55607a;padding:0 8px">${s}</span>`;
/* a centred row of formula pieces, appearing one by one: parts = [[html, p]] */
function eqRow(y, parts, o = 1, x = 0, w = 1920) {
  return o > 0 ? `<div class="abs" style="left:${x}px;width:${w}px;top:${y}px;display:flex;justify-content:center;align-items:center;gap:10px;opacity:${cl(o).toFixed(2)}">` +
    parts.map(([h, p]) => `<span style="opacity:${cl(p).toFixed(2)};transform:scale(${(0.85 + 0.15 * back(cl(p))).toFixed(3)});display:inline-block">${h}</span>`).join('') + `</div>` : '';
}
/* a pastel row (recap, lists): number circle in the mid shade */
function prow(y, n, html, k = 'w', o = 1, x = 210, w = 1500, size = 50) {
  if (o <= 0) return ''; const c = K2C[k];
  return `<div class="abs" style="left:${x}px;top:${y}px;width:${w}px;box-sizing:border-box;display:flex;align-items:center;gap:30px;background:${c.f};border:5px solid ${c.b};border-radius:34px;padding:20px 36px 14px;color:${c.t};font-size:${size}px;font-weight:600;line-height:1.35;box-shadow:0 8px 20px rgba(15,27,61,.08);opacity:${cl(o).toFixed(2)}">` +
    (n !== null ? `<span style="flex:none;display:inline-flex;width:80px;height:80px;border-radius:50%;background:${k === 'w' ? '#3FB8A8' : c.b};color:#fff;align-items:center;justify-content:center;font-size:52px;font-weight:700;padding-top:6px;box-sizing:border-box">${n}</span>` : '') + `<span>${html}</span></div>`;
}
/* the title card in set খ: cream with faint warm rays, three chips, the title with its key word in teal, a line that draws itself */
function titleCard2(t, title) {
  let s = bg2(), u = '';
  for (let i = 0; i < 16; i++) { const q = d => `${F(960 + 1500 * Math.cos((i * 22.5 + t * 3) * Math.PI / 180 + d))},${F(560 + 1500 * Math.sin((i * 22.5 + t * 3) * Math.PI / 180 + d))}`; s += `<polygon points="960,560 ${q(-0.05)} ${q(0.05)}" fill="#e3d6b8" opacity=".35"/>`; }
  const up = k => `opacity:${cl(k).toFixed(2)};transform:translateY(${F(30 * (1 - ease(cl(k))))}px)`;
  u += `<div class="abs trow" style="${up(pr(t, 0.3, 0.9))}"><span class="tchip">ষষ্ঠ শ্রেণি</span><span class="tchip o">বিজ্ঞান</span><span class="tchip">অধ্যায় ১: বৈজ্ঞানিক প্রক্রিয়া ও পরিমাপ</span></div>`;
  u += `<div class="abs title" style="${up(pr(t, 0.7, 1.4))};font-size:104px;top:250px">${title}</div>`;
  const lw = 1400 * ease(pr(t, 1.3, 2.3)); s += `<rect x="${F(960 - lw / 2)}" y="560" width="${F(lw)}" height="12" rx="6" fill="#3FB8A8"/>`;
  return { s, u };
}
/* a long term card that stays on one line (set খ colours come from the .term class) */
function termK(bn, en, p, o = 1, x = 960, y = 420, k = 1) { return termCardW(bn, en, p, o, x, y, k); }
/* a question card at the top */
function qcard2(s, p, o = 1, y = 150, w = 1300, size = 58) { return card(s, p, o, y, w, size); }
/* banner with a small icon in a teal circle */
function banner2(s, p, o = 1, y = 110, icon = '✎') { if (p <= 0 || o <= 0) return ''; return `<div class="abs" style="left:0;width:1920px;top:${y}px;display:flex;justify-content:center;opacity:${cl(o).toFixed(2)}"><div class="banner" style="display:flex;align-items:center;gap:24px;transform:scale(${back(p).toFixed(3)})"><span style="display:inline-flex;width:80px;height:80px;border-radius:50%;background:#3FB8A8;color:#fff;align-items:center;justify-content:center;font-size:48px">${icon}</span>${s}</div></div>`; }
