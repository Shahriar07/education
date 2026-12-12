/* Class 8 chapter 6 video 2 (ইলেকট্রন বিন্যাস ও আয়ন): 2D pictures in style set ক (navy; h72.js gives bg2, labK, labPt, panel,
   chip2, opK, prow, banner2, cwK, hintRow, caseHd). Loaded after atom81.js and h72.js.
   Colours (plan, rule 07 and 08 pattern 5): ইলেকট্রন, কক্ষপথ and the numbers of a বিন্যাস light green; প্রোটন and পারমাণবিক সংখ্যা
   light red; নিউক্লিয়াস (the symbol circle) light violet; n and 2n² yellow; ক্যাটায়ন light pink; অ্যানায়ন light blue. */
const C82 = { e: '#7CE38B', p: '#FF6B5E', nuc: '#B9A8FF', n: '#FFC83D', cat: '#FF8FD0', an: '#7FD1FF', ink: '#1a1a2e', dim: '#8a97b8' };
const NAMES = { H: 'হাইড্রোজেন', He: 'হিলিয়াম', Li: 'লিথিয়াম', C: 'কার্বন', N: 'নাইট্রোজেন', F: 'ফ্লোরিন', Na: 'সোডিয়াম', Cl: 'ক্লোরিন' };
const cfg = sh => sh.map(BN).join(', ');            /* [2, 8, 1] -> "২, ৮, ১" */
const sup = s => `<sup style="font-size:.6em;vertical-align:.75em">${s}</sup>`;
const sym = s => `<span style="font-family:'Times New Roman',serif;font-weight:700">${s}</span>`;
const ionS = (s, q) => sym(s) + sup(q);              /* Na⁺, F⁻ */

/* an electron as in the book: a small green ball with a − sign (the shading of video 1, on navy a light rim) */
function el2(x, y, r = 20, o = 1, glow = 0) {
  if (o <= 0) return ''; let s = `<g opacity="${cl(o).toFixed(2)}">`;
  if (glow > 0) s += `<circle cx="${F(x)}" cy="${F(y)}" r="${F(r * 1.9)}" fill="${C82.e}" opacity="${(0.28 * cl(glow)).toFixed(2)}"/>`;
  s += `<circle cx="${F(x)}" cy="${F(y)}" r="${F(r)}" fill="${G71('g')}" stroke="#ffffff" stroke-width="${F(Math.max(2, r * 0.1))}"/>`;
  s += `<line x1="${F(x - r * 0.52)}" y1="${F(y)}" x2="${F(x + r * 0.52)}" y2="${F(y)}" stroke="#1F6B2E" stroke-width="${F(Math.max(3, r * 0.2))}" stroke-linecap="round"/>`;
  return s + '</g>';
}
/* the angle of electron j (of n) on orbit i: when the orbit's seats are shown, the electron sits in seat floor(j * seats / n) and
   turns with the seats (2026-12-12: "kokkho pother electron holder ar electron gulo eksathe move korle valo hoy") */
const SEAT2 = [2, 8, 18];
function eAng(A, i, j, n) { const ph = (A.ph || 0) * (i ? 0.75 : 1);
  if (A.book && i === 0) return -Math.PI / 2 + j * Math.PI + (A.ph || 0);
  if (A.seats && A.seats[i]) return -Math.PI / 2 + Math.floor(j * SEAT2[i] / n) * 2 * Math.PI / SEAT2[i] + ph;
  return -Math.PI / 2 + j * 2 * Math.PI / n + ph; }
/* an atom drawn as the book draws figs ৬.৫ to ৬.৭: the element's symbol in a circle (the nucleus), then one circle per orbit with its
   electrons on it. A = {s: symbol, sh: [electrons per orbit], R: [radii], r0 (nucleus radius), orb 0..n (orbits drawn so far, fractional
   = the next one drawing), n (electrons shown, in fill order; fractional = the next one growing), ph (turn, radians), book (true: the
   book's positions: first orbit top and bottom, the others spaced from the top), hi (orbit index to brighten), seats [o per orbit]
   (faint empty seats for 2, 8, 18), q (the ion's charge shown at the top right: '+', '−'), qo, label (the name under it) } */
function batom(x, y, A, o = 1) {
  if (o <= 0) return ''; const sh = A.sh || [], R = A.R || [130, 210, 290], r0 = A.r0 || 62, ph = A.ph || 0;
  const orb = A.orb === undefined ? sh.length : A.orb, nShow = A.n === undefined ? sh.reduce((a, b) => a + b, 0) : A.n, re = A.re || 21;
  let s = `<g opacity="${cl(o).toFixed(2)}">`;
  const nO = Math.max(sh.length, A.seats ? A.seats.length : 0);
  for (let i = 0; i < nO; i++) { const g = cl(orb - i); if (g <= 0) continue; const L = 2 * Math.PI * R[i], w = A.hi === i ? 9 : 6;
    if (A.hi === i) s += `<circle cx="${F(x)}" cy="${F(y)}" r="${F(R[i])}" fill="none" stroke="${C82.e}" stroke-width="22" opacity=".22"/>`;
    s += `<circle cx="${F(x)}" cy="${F(y)}" r="${F(R[i])}" fill="none" stroke="${C82.e}" stroke-width="${w}" stroke-dasharray="${F(L * g)} ${F(L)}" transform="rotate(-90 ${F(x)} ${F(y)})" opacity="${A.dimO !== undefined && A.dimO !== i ? 0.35 : 0.95}"/>`; }
  const taken = SEAT2.map(() => new Set()); { let e0 = 0; sh.forEach((n, i) => { for (let j = 0; j < n; j++, e0++) if (cl(nShow - e0) > 0.5) taken[i].add(Math.floor(j * SEAT2[i] / n)); }); }
  if (A.seats) A.seats.forEach((so, i) => { if (!so) return; const n = SEAT2[i]; for (let j = 0; j < n; j++) { if (taken[i].has(j)) continue; const a = -Math.PI / 2 + j * 2 * Math.PI / n + ph * (i ? 0.75 : 1);
    s += `<circle cx="${F(x + R[i] * Math.cos(a))}" cy="${F(y + R[i] * Math.sin(a))}" r="${F(re * 0.8)}" fill="none" stroke="#ffffff" stroke-width="4" stroke-dasharray="6 6" opacity="${(0.55 * cl(so) * cl(orb - i)).toFixed(2)}"/>`; } });
  /* the nucleus: a violet circle with the symbol */
  /* A.nucl = {np, nn, k}: the nucleus opens (k 0..1) into its protons (red, +) and neutrons (blue), so they can be counted (2026-12-12) */
  const nk = A.nucl ? cl(A.nucl.k) : 0;
  if (nk < 1) { s += `<g opacity="${(1 - nk).toFixed(2)}"><circle cx="${F(x)}" cy="${F(y)}" r="${F(r0)}" fill="${C82.nuc}" stroke="#ffffff" stroke-width="5"/>`;
    s += `<text x="${F(x)}" y="${F(y + r0 * 0.36)}" text-anchor="middle" font-family="Times New Roman, serif" font-weight="700" font-size="${F(r0 * 1.05)}" fill="${C82.ink}">${A.s || ''}</text></g>`; }
  if (nk > 0) { const N = A.nucl.np + A.nucl.nn, rn = r0 / (1.2 + Math.sqrt(N));
    s += `<circle cx="${F(x)}" cy="${F(y)}" r="${F(r0 + 6)}" fill="${C82.nuc}" opacity="${(0.25 * nk).toFixed(2)}" stroke="${C82.nuc}" stroke-width="4"/>` + nuc2(x, y, A.nucl.np, A.nucl.nn, rn, nk); }
  let e = 0; sh.forEach((n, i) => { for (let j = 0; j < n; j++, e++) { const g = cl(nShow - e); if (g <= 0) continue;
    const a = eAng(A, i, j, n);
    s += el2(x + R[i] * Math.cos(a), y + R[i] * Math.sin(a), re * back(g), A.dimO !== undefined && A.dimO !== i ? 0.4 : 1, A.glow && A.glow[e] || 0); } });
  if (A.q) { const c = A.q === '+' ? C82.cat : C82.an, qd = (R[sh.length - 1] + 62) * 0.7071, qx = x + qd, qy = y - qd;   /* outside the last ring, clear of its electrons */
    s += `<g opacity="${cl(A.qo === undefined ? 1 : A.qo).toFixed(2)}"><circle cx="${F(qx)}" cy="${F(qy)}" r="40" fill="${c}" stroke="#fff" stroke-width="5"/><text x="${F(qx)}" y="${F(qy + 22)}" text-anchor="middle" font-family="Hind Siliguri" font-weight="700" font-size="66" fill="${C82.ink}">${A.q}</text></g>`; }
  return s + '</g>';
}
/* where electron j of orbit i of batom sits (for arrows and moving electrons) */
function bpos(x, y, A, i, j) { const R = A.R || [130, 210, 290];
  const a = eAng(A, i, j, A.sh[i]); return [x + R[i] * Math.cos(a), y + R[i] * Math.sin(a)]; }

/* a calculation as at school, white on navy (set ক; rule 08 pattern 8): lines [[left, right, p]], '=' under one another at x = ex */
function calcK(y, lines, ex = 900, size = 60, o = 1, lh = 96) {
  if (o <= 0) return ''; let u = '';
  lines.forEach(([L, R, p], i) => { const q = cl(p); if (q <= 0) return; const yy = y + i * lh, st = `opacity:${(q * cl(o)).toFixed(2)};transform:translateX(${F(20 * (1 - ease(q)))}px)`;
    if (L) u += `<div class="abs" style="left:0;width:${ex - 20}px;top:${yy}px;text-align:right;font-weight:700;font-size:${size}px;line-height:1.2;color:#fff;${st}">${L}</div>`;
    u += `<div class="abs" style="left:${ex - 20}px;width:60px;top:${yy}px;text-align:center;font-weight:700;font-size:${size}px;line-height:1.2;color:${C82.dim};${st}">=</div>`;
    u += `<div class="abs" style="left:${ex + 40}px;top:${yy}px;white-space:nowrap;font-weight:700;font-size:${size}px;line-height:1.2;color:#fff;${st}">${R}</div>`; });
  return u;
}
/* a value pill (set ক): a navy box with a coloured border, the label in the colour and the value in a filled chip; centred at x */
function valK(x, y, label, v, c, o = 1, size = 48) {
  if (o <= 0) return '';
  return `<div class="abs" style="left:${F(x)}px;top:${F(y)}px;transform:translate(-50%,0);opacity:${cl(o).toFixed(2)};display:flex;align-items:center;gap:16px;background:#1b2b5c;border:5px solid ${c};border-radius:26px;padding:12px 24px 8px;color:${c};font-weight:700;font-size:${size}px;line-height:1.2;white-space:nowrap">${label}<span style="background:${c};color:${C82.ink};border-radius:16px;padding:4px 18px 0;min-width:60px;text-align:center">${v}</span></div>`;
}
/* "স্কেল অনুযায়ী নয়" (rule 03), set ক */
const scaleNoteK = (x, y, o = 1) => o > 0 ? `<div class="abs" style="left:${F(x)}px;top:${F(y)}px;opacity:${cl(o).toFixed(2)}"><span style="font-weight:700;font-size:40px;color:#cfd8ee;background:rgba(15,27,61,.85);border:3px solid #33488c;border-radius:16px;padding:8px 18px 4px;white-space:nowrap">স্কেল অনুযায়ী নয়</span></div>` : '';
/* a case card of one fixed size (rule 07), set ক: navy, a border in the case's colour, the number circle in that colour; b brightness */
function caseK(x, y, w, h, n, title, body, c, o = 1, b = 1) {
  if (o <= 0) return '';
  return `<div class="abs" style="left:${F(x)}px;top:${F(y)}px;width:${w}px;height:${h}px;box-sizing:border-box;opacity:${(cl(o) * (0.35 + 0.65 * b)).toFixed(2)};transform:scale(${(0.92 + 0.08 * back(cl(o))).toFixed(3)});background:#1b2b5c;border:6px solid ${c};border-radius:32px;padding:22px 26px 16px;color:#fff">` +
    `<div style="display:flex;align-items:center;gap:18px"><span style="flex:none;display:inline-flex;width:76px;height:76px;border-radius:50%;background:${c};color:${C82.ink};align-items:center;justify-content:center;font-size:50px;font-weight:700;padding-top:6px;box-sizing:border-box">${n}</span><span style="font-weight:700;font-size:50px;line-height:1.2;color:${c}">${title}</span></div>` +
    `<div style="margin-top:14px;font-weight:600;font-size:44px;line-height:1.35">${body}</div></div>`;
}
/* an equation row of chips and operators, centred (Na → Na⁺ + e⁻); parts: [html, colour or null (operator), p, b] */
function eqK(y, parts, o = 1, size = 60) {
  if (o <= 0) return ''; let u = `<div class="abs" style="left:0;width:1920px;top:${F(y)}px;display:flex;justify-content:center;align-items:center;gap:18px;opacity:${cl(o).toFixed(2)}">`;
  parts.forEach(([h, c, p, b]) => { const q = cl(p === undefined ? 1 : p); const st = `opacity:${(q * (b === undefined ? 1 : b)).toFixed(2)};transform:translateY(${F(20 * (1 - ease(q)))}px)`;
    u += c ? `<span style="display:inline-block;color:${c};border:5px solid ${c};border-radius:22px;padding:8px 22px 2px;font-weight:700;font-size:${size}px;line-height:1.25;white-space:nowrap;background:rgba(15,27,61,.75);${st}">${h}</span>`
      : `<span style="font-weight:700;font-size:${size}px;color:#fff;padding:0 4px;${st}">${h}</span>`; });
  return u + '</div>';
}
/* the title card of this video */
function titleCard82(t, sub = true) {
  let s = bg(NAVY), u = '';
  for (let i = 0; i < 16; i++) { const q = d => `${F(960 + 1500 * Math.cos((i * 22.5 + t * 3) * Math.PI / 180 + d))},${F(560 + 1500 * Math.sin((i * 22.5 + t * 3) * Math.PI / 180 + d))}`; s += `<polygon points="960,560 ${q(-0.05)} ${q(0.05)}" fill="#fff" opacity=".035"/>`; }
  const up = k => `opacity:${cl(k).toFixed(2)};transform:translateY(${F(30 * (1 - ease(cl(k))))}px)`;
  u += `<div class="abs trow" style="${up(pr(t, 0.3, 0.9))}"><span class="tchip">অষ্টম শ্রেণি</span><span class="tchip o">বিজ্ঞান</span><span class="tchip">অধ্যায় ৬: পরমাণুর গঠন</span></div>`;
  u += `<div class="abs title" style="${up(pr(t, 0.7, 1.4))};font-size:104px;top:250px"><b>ইলেকট্রন বিন্যাস</b> ও <b>আয়ন</b></div>`;
  if (sub) u += `<div class="abs" style="left:0;width:1920px;top:430px;text-align:center;font-weight:700;font-size:56px;color:#cfd8ee;${up(pr(t, 1.1, 1.8))}">পর্ব ২/২</div>`;
  const lw = 1300 * ease(pr(t, 1.3, 2.3)); s += `<rect x="${F(960 - lw / 2)}" y="410" width="${F(lw)}" height="12" rx="6" fill="${Y}"/>`;
  s += batom(960, 790, { s: 'Na', sh: [2, 8, 1], R: [80, 125, 170], r0: 40, re: 13, ph: t * 0.5 }, pr(t, 1.6, 2.4));
  return { s, u };
}

/* the ladder of what the student has read (১খ, ৯ক, ৯গ): steps rising left to right; lit = the steps shown (fractional = growing),
   hi = the step being talked about, four = the faint fourth step (next class). x0, y0 the bottom left; s scale */
const LAD = [
  ['সপ্তম শ্রেণি', 'অণু, পরমাণু', '#7FD1FF'],
  ['অধ্যায়ের শুরু', 'প্রোটন, নিউট্রন, ইলেকট্রন', '#FF8FD0'],
  ['আজ', 'ইলেকট্রন বিন্যাস, আয়ন', Y]
];
function ladder(x0, y0, lit, hi = -1, sc = 1, four = 0, o = 1) {
  if (o <= 0) return ''; let u = ''; const W = 430 * sc, H = 150 * sc, dy = 140 * sc, dx = 450 * sc, fs = Math.max(40, 40 * sc);
  const box = (i, c, bb, q, dash, a, b) => `<div class="abs" style="left:${F(x0 + i * dx)}px;top:${F(y0 - H - i * dy)}px;width:${F(W)}px;height:${F(H)}px;box-sizing:border-box;opacity:${(q * bb * cl(o)).toFixed(2)};transform:translateY(${F(30 * (1 - ease(q)))}px);background:${dash ? 'transparent' : '#1b2b5c'};border:5px ${dash ? 'dashed' : 'solid'} ${c};border-radius:26px;padding:6px 14px;display:flex;flex-direction:column;justify-content:center;text-align:center">` +
    `<div style="font-weight:700;font-size:${F(fs)}px;line-height:1.15;color:${c}">${a}</div><div style="font-weight:600;font-size:${F(fs)}px;line-height:1.15;color:${dash ? c : '#fff'}">${b}</div></div>`;
  LAD.forEach(([a, b, c], i) => { const q = cl(lit - i); if (q <= 0) return; u += box(i, c, hi < 0 || hi === i ? 1 : 0.45, q, false, BN(i + 1) + '. ' + a, b); });
  if (four > 0) u += box(3, '#cfd8ee', 0.8, cl(four), true, 'পরের ক্লাসে', 'বন্ধন, যৌগের সংকেত');
  return u;
}
/* the ladder in one line (recap): three chips joined by arrows, 40 px and up */
function ladderLine(y, o = 1) {
  if (o <= 0) return ''; return `<div class="abs" style="left:0;width:1920px;top:${F(y)}px;display:flex;justify-content:center;align-items:center;gap:16px;opacity:${cl(o).toFixed(2)}">` +
    LAD.map(([a, b, c]) => `<span style="border:4px solid ${c};color:${c};border-radius:22px;padding:8px 20px 2px;font-weight:700;font-size:40px;background:#1b2b5c;white-space:nowrap">${a}</span>`).join(`<span style="color:#fff;font-weight:700;font-size:48px">→</span>`) + `</div>`;
}

/* the book's table of the first 18 elements (৫গ): columns মৌল, পারমাণবিক সংখ্যা, প্রতীক, ইলেকট্রন বিন্যাস. Two halves side by side
   (9 rows each) so every word stays at least 40 px. fill: row index -> 0..1 (how far its symbol and বিন্যাস are written); hi: row */
function elTable(y, fill, hi = -1, o = 1) {
  if (o <= 0) return ''; let u = '';
  const cols = [270, 170, 120, 240], W = cols.reduce((a, b) => a + b, 0), RH = 62, x0s = [960 - W - 30, 990];
  const cell = (x, yy, w, h, html, c, bg_, b = 1, al = 'center') => `<div class="abs" style="left:${F(x)}px;top:${F(yy)}px;width:${F(w)}px;height:${F(h)}px;box-sizing:border-box;border:2px solid #33488c;background:${bg_};display:flex;align-items:center;justify-content:${al === 'left' ? 'flex-start' : 'center'};padding:4px 12px 0;color:${c};font-weight:700;font-size:40px;line-height:1.1;opacity:${b};white-space:nowrap">${html}</div>`;
  x0s.forEach((x0, half) => { let x = x0;
    [['মৌল', '#fff'], ['প. সংখ্যা', C82.p], ['প্রতীক', '#fff'], ['বিন্যাস', C82.e]].forEach(([h, c], j) => { u += cell(x, y, cols[j], 70, h, c, '#24356b'); x += cols[j]; });
    for (let r = 0; r < 9; r++) { const i = half * 9 + r, [n, z, sy, cf] = EL18[i], yy = y + 70 + r * RH, f = cl(fill[i] || 0), bg_ = hi === i ? 'rgba(255,200,61,.22)' : '#16244f';
      let xx = x0; u += cell(xx, yy, cols[0], RH, n, '#fff', bg_, 1, 'left'); xx += cols[0]; u += cell(xx, yy, cols[1], RH, BN(z), C82.p, bg_); xx += cols[1];
      u += cell(xx, yy, cols[2], RH, sy && f > 0 ? `<span style="opacity:${f.toFixed(2)}">${sym(sy)}</span>` : '', '#fff', bg_); xx += cols[2];
      u += cell(xx, yy, cols[3], RH, cf && f > 0 ? `<span style="opacity:${cl(f * 2 - 1).toFixed(2)}">${cf}</span>` : '', C82.e, bg_); } });
  return `<div class="abs" style="left:0;top:0;opacity:${cl(o).toFixed(2)}">${u}</div>`;
}
/* the row of a table's cell centre (for a pointer): returns [x, y] of the বিন্যাস cell of element i */
function elCell(y, i) { const cols = [270, 170, 120, 240], W = 800, half = i < 9 ? 0 : 1, r = i % 9, x0 = half ? 990 : 960 - W - 30; return [x0 + W - 120, y + 70 + r * 62 + 31]; }

/* the electron moving from Na to F on a computed arc (৬গ): a quadratic Bézier lifted 140 px, eased in time */
function arcPt(a, b, k, lift = 140) { const m = [(a[0] + b[0]) / 2, Math.min(a[1], b[1]) - lift], u = 1 - k; return [u * u * a[0] + 2 * u * k * m[0] + k * k * b[0], u * u * a[1] + 2 * u * k * m[1] + k * k * b[1]]; }

/* the water molecule and the salt of class 7 (callbacks): small, with their names */
/* the water molecule with its atoms named (2026-12-12: "panir khetre H and O likha dekhale valo hoy"): video 1's molecule (H–O–H 104.5°),
   with O on the oxygen and H on each hydrogen, the same placement as molecule() */
function water7(x, y, s = 1, o = 1) { if (o <= 0) return ''; const S = 90 * s, a = 104.5 * Math.PI / 360, L = 0.8 * S, rO = 0.5 * S, rH = 0.34 * S;
  /* the hydrogens sit a little apart from the oxygen, so the letter on each ball shows whole */
  const hp = [[x + L * Math.sin(-a), y + L * Math.cos(-a)], [x + L * Math.sin(a), y + L * Math.cos(a)]];
  const t = (tx, ty, c, f) => `<text x="${F(tx)}" y="${F(ty + f * 0.35)}" text-anchor="middle" font-family="Times New Roman, serif" font-weight="700" font-size="${F(f)}" fill="${C82.ink}">${c}</text>`;
  let g = `<g opacity="${cl(o).toFixed(2)}">`;
  hp.forEach(([hx, hy]) => { g += `<circle cx="${F(hx)}" cy="${F(hy)}" r="${F(rH)}" fill="${WAT.H}" stroke="${WAT.Hd}" stroke-width="${F(Math.max(3, S * 0.05))}"/>`; });
  g += `<circle cx="${F(x)}" cy="${F(y)}" r="${F(rO)}" fill="${WAT.O}" stroke="${WAT.Od}" stroke-width="3"/>` + t(x, y, 'O', Math.max(40, 0.6 * S));
  hp.forEach(([hx, hy]) => { g += t(hx + (hx - x) * 0.12, hy + (hy - y) * 0.12, 'H', Math.max(40, 0.42 * S)); });
  return g + '</g>'; }
/* salt broken into its atoms as in class 7: NaCl → Na + Cl (two balls, then apart); k 0..1 apart */
function salt7(x, y, k, o = 1, r = 46) {
  if (o <= 0) return ''; const d = 50 + 120 * ease(cl(k));
  return `<g opacity="${cl(o).toFixed(2)}"><circle cx="${F(x - d / 2)}" cy="${F(y)}" r="${r * 0.8}" fill="#B9A8FF" stroke="#fff" stroke-width="4"/><circle cx="${F(x + d / 2)}" cy="${F(y)}" r="${r}" fill="#7CE38B" stroke="#fff" stroke-width="4"/>` +
    `<text x="${F(x - d / 2)}" y="${F(y + 14)}" text-anchor="middle" font-family="Times New Roman, serif" font-weight="700" font-size="40" fill="${C82.ink}">Na</text><text x="${F(x + d / 2)}" y="${F(y + 14)}" text-anchor="middle" font-family="Times New Roman, serif" font-weight="700" font-size="40" fill="${C82.ink}">Cl</text></g>`;
}
