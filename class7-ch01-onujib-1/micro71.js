/* Class 7 chapter 1 video 1: 2D pictures of microorganisms, coloured as in a coloured textbook (rule 04, 2026-12-05),
   and the diagrams of this video, in style set খ (h2.js gives K2C, bg2, labK, panel, chip2, prow, banner2, termK, qcard2).
   One colour per thing for the whole video (plan): virus and একারিওটা violet, nucleic acid yellow, bacteria and প্রোক্যারিওটা teal,
   ইউক্যারিওটা orange; the four bacteria shapes: কক্কাস green, ব্যাসিলাস blue, কমা red, স্পাইরিলাম pink.
   Every picture is drawn at a size that reads on a phone; sizes are not to scale ("আকার অনুযায়ী নয়"). */
const KC = { virus: 'v', na: 'y', bact: 't', euk: 'o', coc: 'g', bac: 'b', com: 'r', spi: 'p' };
const kc = k => K2C[KC[k] || k];
/* shared gradients: one sphere-like gradient per colour key (fill light in the upper left, mid shade, deep edge) */
function defs71() {
  let s = '<defs>';
  Object.entries(K2C).forEach(([k, c]) => {
    s += `<radialGradient id="g71${k}" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#ffffff"/><stop offset=".25" stop-color="${c.f}"/><stop offset=".7" stop-color="${c.b}"/><stop offset="1" stop-color="${c.t}"/></radialGradient>`;
    s += `<linearGradient id="l71${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.f}"/><stop offset=".45" stop-color="${c.b}"/><stop offset="1" stop-color="${c.t}"/></linearGradient>`;
  });
  s += `<radialGradient id="g71field" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="#fffdf2"/><stop offset=".8" stop-color="#f1ead2"/><stop offset="1" stop-color="#d9ceb0"/></radialGradient>`;
  s += `<radialGradient id="g71cyto" cx="45%" cy="40%" r="70%"><stop offset="0" stop-color="#ffffff" stop-opacity=".9"/><stop offset="1" stop-color="#e9f3f4" stop-opacity=".9"/></radialGradient>`;
  return s + '</defs>';
}
const G71 = k => `url(#g71${k})`, L71 = k => `url(#l71${k})`;
const op71 = o => `opacity="${cl(o).toFixed(2)}"`;

/* ---------- microscope field: a bright round view inside a dark ring; inner = svg drawn in field coordinates ---------- */
function micView(cx, cy, r, inner, o = 1, id = 'mv') {
  if (o <= 0) return '';
  return `<g ${op71(o)}><defs><clipPath id="${id}"><circle cx="${F(cx)}" cy="${F(cy)}" r="${F(r)}"/></clipPath></defs>
    <circle cx="${F(cx)}" cy="${F(cy)}" r="${F(r + 26)}" fill="#1d1f24"/><circle cx="${F(cx)}" cy="${F(cy)}" r="${F(r)}" fill="url(#g71field)"/>
    <g clip-path="url(#${id})">${inner}</g>
    <circle cx="${F(cx)}" cy="${F(cy)}" r="${F(r)}" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="18"/></g>`;
}
/* a full-screen eyepiece view: black all round, the bright circle in the middle */
function eyeView(r, inner, o = 1) { return o > 0 ? `<rect width="1920" height="1080" fill="#0b0c10" ${op71(o)}/>` + micView(960, 520, r, inner, o, 'ev') : ''; }
/* "আকার অনুযায়ী নয়" note, small at the lower right of a picture */
const notScale = (x, y, o = 1) => o > 0 ? `<div class="abs" style="left:${F(x)}px;top:${F(y)}px;opacity:${cl(o).toFixed(2)}"><span style="font-weight:700;font-size:40px;color:#55607a;background:rgba(255,255,255,.85);border-radius:16px;padding:8px 18px 4px">আকার অনুযায়ী নয়</span></div>` : '';

/* ---------- bacteria ---------- */
/* কক্কাস: one round cell; chain: n cells along angle a; cluster: a grape-like bunch */
function coccus(x, y, r, o = 1, k = 'g') { return o > 0 ? `<g ${op71(o)}><circle cx="${F(x)}" cy="${F(y + r * 0.12)}" r="${F(r)}" fill="#000" opacity=".12"/><circle cx="${F(x)}" cy="${F(y)}" r="${F(r)}" fill="${G71(k)}" stroke="${K2C[k].t}" stroke-width="${F(Math.max(2, r * 0.08))}"/></g>` : ''; }
function cocChain(x, y, n, r, a, o = 1, wob = 0) { let s = ''; for (let i = 0; i < n; i++) s += coccus(x + i * 1.85 * r * Math.cos(a) + wob * Math.sin(i * 1.7), y + i * 1.85 * r * Math.sin(a) + wob * Math.cos(i * 1.3), r, o); return s; }
function cocCluster(x, y, r, o = 1) { const P = [[0, 0], [1.8, 0.2], [0.9, 1.5], [-0.9, 1.4], [-1.7, 0.1], [-0.8, -1.5], [0.9, -1.5], [2.6, 1.6], [0.1, 2.9]]; return P.map(([a, b]) => coccus(x + a * r, y + b * r, r, o)).join(''); }
/* ব্যাসিলাস: a rod with rounded ends, length L, width w, turned by angle a (radians) */
function bacillus(x, y, L, w, a, o = 1, k = 'b') {
  if (o <= 0) return ''; const d = a * 180 / Math.PI;
  return `<g ${op71(o)} transform="translate(${F(x)},${F(y)}) rotate(${F(d)})"><rect x="${F(-L / 2)}" y="${F(-w / 2 + w * 0.12)}" width="${F(L)}" height="${F(w)}" rx="${F(w / 2)}" fill="#000" opacity=".12"/>
    <rect x="${F(-L / 2)}" y="${F(-w / 2)}" width="${F(L)}" height="${F(w)}" rx="${F(w / 2)}" fill="${L71(k)}" stroke="${K2C[k].t}" stroke-width="${F(Math.max(2, w * 0.08))}"/>
    <rect x="${F(-L / 2 + w * 0.35)}" y="${F(-w * 0.32)}" width="${F(L - w * 0.7)}" height="${F(w * 0.18)}" rx="${F(w * 0.09)}" fill="#fff" opacity=".55"/></g>`;
}
/* কমা: a curved rod (a bean bent like a comma) with one wavy tail (flagellum) that beats with t */
function comma(x, y, s, a, t = 0, o = 1, k = 'r') {
  if (o <= 0) return ''; const d = a * 180 / Math.PI, c = K2C[k];
  let fl = `M ${F(-0.55 * s)} ${F(0.05 * s)}`; for (let i = 1; i <= 24; i++) { const u = i / 24; fl += ` L ${F(-0.55 * s - u * 0.75 * s)} ${F(0.05 * s + 0.14 * s * Math.sin(u * 9 - t * 9))}`; }
  return `<g ${op71(o)} transform="translate(${F(x)},${F(y)}) rotate(${F(d)})">
    <path d="${fl}" fill="none" stroke="${c.t}" stroke-width="${F(Math.max(3, s * 0.05))}" stroke-linecap="round"/>
    <path d="M ${F(-0.6 * s)} ${F(0)} Q ${F(0)} ${F(-0.55 * s)} ${F(0.6 * s)} ${F(-0.05 * s)} Q ${F(0.66 * s)} ${F(0.16 * s)} ${F(0.5 * s)} ${F(0.18 * s)} Q ${F(0)} ${F(-0.22 * s)} ${F(-0.5 * s)} ${F(0.26 * s)} Q ${F(-0.68 * s)} ${F(0.2 * s)} ${F(-0.6 * s)} ${F(0)} Z" fill="${L71(k)}" stroke="${c.t}" stroke-width="${F(Math.max(2, s * 0.04))}"/>
    <path d="M ${F(-0.35 * s)} ${F(0.02 * s)} Q ${F(0)} ${F(-0.32 * s)} ${F(0.4 * s)} ${F(-0.06 * s)}" fill="none" stroke="#fff" stroke-width="${F(s * 0.05)}" opacity=".55" stroke-linecap="round"/></g>`;
}
/* স্পাইরিলাম: a stiff spiral (corkscrew), drawn as a thick wave whose phase turns with t */
function spirillum(x, y, L, amp, a, t = 0, o = 1, k = 'p', turns = 3) {
  if (o <= 0) return ''; const d = a * 180 / Math.PI, c = K2C[k];
  let p = ''; for (let i = 0; i <= 80; i++) { const u = i / 80; p += (i ? ' L ' : 'M ') + F(-L / 2 + u * L) + ' ' + F(amp * Math.sin(u * turns * 2 * Math.PI + t * 4)); }
  return `<g ${op71(o)} transform="translate(${F(x)},${F(y)}) rotate(${F(d)})"><path d="${p}" fill="none" stroke="${c.t}" stroke-width="${F(amp * 0.85)}" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="${p}" fill="none" stroke="${c.b}" stroke-width="${F(amp * 0.6)}" stroke-linecap="round" stroke-linejoin="round"/><path d="${p}" fill="none" stroke="#fff" stroke-width="${F(amp * 0.14)}" opacity=".6" stroke-linecap="round" transform="translate(0,${F(-amp * 0.12)})"/></g>`;
}

/* ---------- pond-water things (ইউক্যারিওটা, natural colours in the first look) ---------- */
/* a filament of spirogyra: a chain of cylinder cells, each with a spiral green band */
function spirogyra(x, y, n, cw, ch, a, o = 1) {
  if (o <= 0) return ''; const d = a * 180 / Math.PI; let s = `<g ${op71(o)} transform="translate(${F(x)},${F(y)}) rotate(${F(d)})">`;
  for (let i = 0; i < n; i++) { const x0 = i * cw; s += `<rect x="${F(x0)}" y="${F(-ch / 2)}" width="${F(cw)}" height="${F(ch)}" rx="${F(ch * 0.2)}" fill="#e8f6dc" stroke="#4d8a33" stroke-width="3"/>`;
    let p = ''; for (let j = 0; j <= 20; j++) { const u = j / 20; p += (j ? ' L ' : 'M ') + F(x0 + u * cw) + ' ' + F(ch * 0.34 * Math.sin(u * Math.PI * 2.4 + i)); } s += `<path d="${p}" fill="none" stroke="#3f8a2e" stroke-width="${F(ch * 0.2)}" stroke-linecap="round"/>`; }
  return s + '</g>';
}
/* an amoeba outline with pseudopodia; t makes the outline flow; k = colour key, or null for the natural grey-blue */
function amoebaPath(x, y, R, t) {
  let p = ''; for (let i = 0; i <= 72; i++) { const a = i / 72 * Math.PI * 2; const r = R * (1 + 0.22 * Math.sin(3 * a + t * 0.8) + 0.12 * Math.sin(5 * a - t * 1.1) + 0.08 * Math.cos(2 * a + t * 0.5));
    p += (i ? ' L ' : 'M ') + F(x + r * Math.cos(a)) + ' ' + F(y + r * 0.8 * Math.sin(a)); } return p + ' Z';
}
function amoeba(x, y, R, t = 0, o = 1, k = null) {
  if (o <= 0) return ''; const f = k ? K2C[k].f : '#e3eef2', b = k ? K2C[k].b : '#7d9aa6';
  return `<g ${op71(o)}><path d="${amoebaPath(x, y, R, t)}" fill="${f}" stroke="${b}" stroke-width="5" opacity=".95"/><circle cx="${F(x + R * 0.1)}" cy="${F(y - R * 0.05)}" r="${F(R * 0.22)}" fill="${k ? K2C[k].b : '#9fb3c8'}" stroke="${k ? K2C[k].t : '#5b7083'}" stroke-width="3"/>
    <circle cx="${F(x - R * 0.35)}" cy="${F(y + R * 0.2)}" r="${F(R * 0.1)}" fill="#fff" stroke="${b}" stroke-width="2"/><circle cx="${F(x + R * 0.4)}" cy="${F(y + R * 0.25)}" r="${F(R * 0.08)}" fill="#cfe0c4" stroke="${b}" stroke-width="2"/></g>`;
}

/* ---------- viruses (violet), the four shapes of পাঠ ৩–৪ ---------- */
function virRound(x, y, r, o = 1) {
  if (o <= 0) return ''; let s = `<g ${op71(o)}>`;
  for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; s += `<line x1="${F(x + r * Math.cos(a))}" y1="${F(y + r * Math.sin(a))}" x2="${F(x + 1.28 * r * Math.cos(a))}" y2="${F(y + 1.28 * r * Math.sin(a))}" stroke="#3F2E8C" stroke-width="6"/><circle cx="${F(x + 1.3 * r * Math.cos(a))}" cy="${F(y + 1.3 * r * Math.sin(a))}" r="${F(r * 0.09)}" fill="#8C7AE6" stroke="#3F2E8C" stroke-width="3"/>`; }
  return s + `<circle cx="${F(x)}" cy="${F(y)}" r="${F(r)}" fill="${G71('v')}" stroke="#3F2E8C" stroke-width="5"/></g>`;
}
function virRod(x, y, L, w, o = 1) {
  if (o <= 0) return ''; let s = `<g ${op71(o)}><rect x="${F(x - L / 2)}" y="${F(y - w / 2)}" width="${F(L)}" height="${F(w)}" rx="10" fill="${L71('v')}" stroke="#3F2E8C" stroke-width="5"/>`;
  for (let i = 1; i < 14; i++) { const xx = x - L / 2 + i * L / 14; s += `<path d="M ${F(xx - 8)} ${F(y - w / 2 + 3)} L ${F(xx + 8)} ${F(y + w / 2 - 3)}" stroke="#3F2E8C" stroke-width="4" opacity=".6"/>`; }
  return s + '</g>';
}
function virTadpole(x, y, s, o = 1) {   /* a small 2D bacteriophage: long hexagon head, tail, fibres */
  if (o <= 0) return ''; const h = s, w = s * 0.55;
  return `<g ${op71(o)}><polygon points="${F(x)},${F(y - h)} ${F(x + w / 2)},${F(y - h * 0.75)} ${F(x + w / 2)},${F(y - h * 0.25)} ${F(x)},${F(y)} ${F(x - w / 2)},${F(y - h * 0.25)} ${F(x - w / 2)},${F(y - h * 0.75)}" fill="${G71('v')}" stroke="#3F2E8C" stroke-width="5"/>
    <rect x="${F(x - w * 0.14)}" y="${F(y)}" width="${F(w * 0.28)}" height="${F(h * 0.7)}" fill="#6e5cc8" stroke="#3F2E8C" stroke-width="4"/>
    ${[-1, -0.5, 0.5, 1].map(k => `<path d="M ${F(x + k * w * 0.1)} ${F(y + h * 0.7)} L ${F(x + k * w * 0.55)} ${F(y + h * 0.85)} L ${F(x + k * w * 0.62)} ${F(y + h * 1.12)}" fill="none" stroke="#3F2E8C" stroke-width="5" stroke-linejoin="round"/>`).join('')}</g>`;
}
function virLoaf(x, y, L, H, o = 1) {   /* "পাউরুটির ন্যায়": a rounded brick */
  if (o <= 0) return ''; let s = `<g ${op71(o)}><rect x="${F(x - L / 2)}" y="${F(y - H / 2)}" width="${F(L)}" height="${F(H)}" rx="${F(H * 0.3)}" fill="${G71('v')}" stroke="#3F2E8C" stroke-width="5"/>`;
  for (let i = 0; i < 18; i++) s += `<circle cx="${F(x - L * 0.38 + (i % 6) * L * 0.152)}" cy="${F(y - H * 0.28 + Math.floor(i / 6) * H * 0.28)}" r="${F(H * 0.06)}" fill="#3F2E8C" opacity=".35"/>`;
  return s + '</g>';
}

/* ---------- cells for the comparison (scenes 4 and 6) ---------- */
/* a "cell": wall (outer thick line), membrane, cytoplasm, nucleus; parts = {wall, mem, cyto, nuc} opacities, X = cross marks */
function cellPic(x, y, R, parts = {}, k = 'w') {
  const p = Object.assign({ wall: 1, mem: 1, cyto: 1, nuc: 1 }, parts); let s = '';
  if (p.wall > 0) s += `<ellipse cx="${F(x)}" cy="${F(y)}" rx="${F(R * 1.12)}" ry="${F(R * 0.84)}" fill="none" stroke="#8a7a52" stroke-width="18" opacity="${cl(p.wall).toFixed(2)}"/>`;
  if (p.cyto > 0) s += `<ellipse cx="${F(x)}" cy="${F(y)}" rx="${F(R)}" ry="${F(R * 0.72)}" fill="#e6f2ef" opacity="${cl(p.cyto).toFixed(2)}"/>` + [[0.4, 0.3], [-0.5, -0.2], [0.6, -0.3], [-0.2, 0.45], [0.1, -0.5]].map(([a, b]) => `<circle cx="${F(x + a * R)}" cy="${F(y + b * R * 0.72)}" r="${F(R * 0.05)}" fill="#9cc8bd" opacity="${cl(p.cyto).toFixed(2)}"/>`).join('');
  if (p.mem > 0) s += `<ellipse cx="${F(x)}" cy="${F(y)}" rx="${F(R)}" ry="${F(R * 0.72)}" fill="none" stroke="#3FB8A8" stroke-width="8" opacity="${cl(p.mem).toFixed(2)}"/>`;
  if (p.nuc > 0) s += `<g opacity="${cl(p.nuc).toFixed(2)}"><circle cx="${F(x - R * 0.15)}" cy="${F(y)}" r="${F(R * 0.3)}" fill="${G71('o')}" stroke="#8A3A0E" stroke-width="5"/><circle cx="${F(x - R * 0.1)}" cy="${F(y - R * 0.05)}" r="${F(R * 0.09)}" fill="#8A3A0E"/></g>`;
  return s;
}
/* red cross and green tick (07: correct and wrong results) */
function xMark(x, y, s, o = 1) { return o > 0 ? `<g ${op71(o)} transform="translate(${F(x)},${F(y)}) scale(${(s * back(cl(o))).toFixed(3)})"><circle r="44" fill="#fff" stroke="#F0705F" stroke-width="7"/><path d="M -20 -20 L 20 20 M 20 -20 L -20 20" stroke="#9B2A1F" stroke-width="11" stroke-linecap="round"/></g>` : ''; }
function tickMark(x, y, s, o = 1) { return o > 0 ? `<g ${op71(o)} transform="translate(${F(x)},${F(y)}) scale(${(s * back(cl(o))).toFixed(3)})"><circle r="44" fill="#fff" stroke="#5DBE6C" stroke-width="7"/><path d="M -22 2 L -6 18 L 24 -18" fill="none" stroke="#1F6B2E" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></g>` : ''; }
/* the virus as it really is: a violet protein coat (long hexagon) with yellow nucleic acid coiled inside.
   sep 0..1 pulls the nucleic acid out of the coat to the right; grey 0..1 drains the colour (no sign of life) */
function virusCore(x, y, s, sep = 0, grey = 0, oCoat = 1, oNA = 1) {
  const h = s, w = s * 0.62, g = cl(grey);
  const coatF = g ? `rgba(${F(140 + 60 * g)},${F(122 + 70 * g)},${F(230 - 40 * g)},1)` : G71('v');
  let s1 = oCoat > 0 ? `<polygon opacity="${cl(oCoat).toFixed(2)}" points="${F(x)},${F(y - h / 2)} ${F(x + w / 2)},${F(y - h / 4)} ${F(x + w / 2)},${F(y + h / 4)} ${F(x)},${F(y + h / 2)} ${F(x - w / 2)},${F(y + h / 4)} ${F(x - w / 2)},${F(y - h / 4)}" fill="${coatF}" stroke="${g > 0.5 ? '#8a8aa0' : '#3F2E8C'}" stroke-width="7" fill-opacity=".55"/>` : '';
  const dx = sep * s * 1.0; let p1 = '', p2 = '';
  for (let i = 0; i <= 60; i++) { const u = i / 60, yy = y - h * 0.36 + u * h * 0.72, a = u * Math.PI * 5; p1 += (i ? ' L ' : 'M ') + F(x + dx + w * 0.2 * Math.sin(a)) + ' ' + F(yy); p2 += (i ? ' L ' : 'M ') + F(x + dx - w * 0.2 * Math.sin(a)) + ' ' + F(yy); }
  const naC = g > 0.5 ? '#a9a9a9' : '#E9B12E', naD = g > 0.5 ? '#7a7a7a' : '#6E4C00';
  const s2 = oNA > 0 ? `<g opacity="${cl(oNA).toFixed(2)}"><path d="${p1}" fill="none" stroke="${naD}" stroke-width="13" stroke-linecap="round"/><path d="${p1}" fill="none" stroke="${naC}" stroke-width="8" stroke-linecap="round"/><path d="${p2}" fill="none" stroke="${naD}" stroke-width="13" stroke-linecap="round"/><path d="${p2}" fill="none" stroke="${naC}" stroke-width="8" stroke-linecap="round"/></g>` : '';
  return s1 + s2;
}
/* a bacterial cell for scene 6: a teal rod with membrane and the nuclear material loose in it (no membrane round it) */
function protoCell(x, y, L, w, o = 1) {
  if (o <= 0) return ''; let p = '';
  for (let i = 0; i <= 160; i++) { const a = i / 160 * Math.PI * 2; p += (i ? ' L ' : 'M ') + F(x + L * 0.17 * Math.cos(a) + L * 0.045 * Math.cos(7 * a)) + ' ' + F(y + w * 0.17 * Math.sin(a) + w * 0.1 * Math.sin(9 * a)); }
  return `<g ${op71(o)}><rect x="${F(x - L / 2)}" y="${F(y - w / 2)}" width="${F(L)}" height="${F(w)}" rx="${F(w / 2)}" fill="#e9f7f5" stroke="#3FB8A8" stroke-width="10"/>
    <path d="${p}" fill="none" stroke="#6E4C00" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="${p}" fill="none" stroke="#E9B12E" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    ${[[-0.38, -0.2], [0.36, 0.22], [-0.3, 0.25], [0.3, -0.25]].map(([a, b]) => `<circle cx="${F(x + a * L)}" cy="${F(y + b * w)}" r="7" fill="#9cc8bd"/>`).join('')}</g>`;
}
/* a true cell for scene 6: orange membrane, a nucleus with its own membrane, the nuclear material inside it */
function euCell(x, y, R, o = 1, t = 0) {
  if (o <= 0) return ''; let p = '';
  for (let i = 0; i <= 60; i++) { const u = i / 60, a = u * Math.PI * 8; p += (i ? ' L ' : 'M ') + F(x + 0.1 * R + R * 0.2 * Math.cos(a * 0.5) * Math.sin(u * 3)) + ' ' + F(y - 0.05 * R + R * 0.18 * Math.sin(a)); }
  return `<g ${op71(o)}><path d="${amoebaPath(x, y, R, t * 0.2)}" fill="#fff3ea" stroke="#F2965A" stroke-width="10"/>
    <circle cx="${F(x + R * 0.1)}" cy="${F(y - R * 0.05)}" r="${F(R * 0.34)}" fill="#ffe9da" stroke="#8A3A0E" stroke-width="7" stroke-dasharray="2 0"/>
    <path d="${p}" fill="none" stroke="#6E4C00" stroke-width="8" stroke-linecap="round"/><path d="${p}" fill="none" stroke="#E9B12E" stroke-width="4" stroke-linecap="round"/>
    ${[[-0.5, 0.3], [0.55, 0.35], [-0.45, -0.35]].map(([a, b]) => `<ellipse cx="${F(x + a * R)}" cy="${F(y + b * R)}" rx="16" ry="10" fill="#f6c8a5"/>`).join('')}</g>`;
}

/* ---------- the kingdom chart (পৃ. ২): root and three boxes; p = [root, arrows, k1, k2, k3] progress; dim = which to dim ---------- */
function kingChart(y0, p, bright = [1, 1, 1], scale = 1, cx = 960) {
  const S = v => F(v * scale), bw = 520 * scale, gap = 40 * scale, xs = [cx - bw - gap, cx, cx + bw + gap];
  let s = '', u = '';
  const pr0 = cl(p[0]);
  if (pr0 > 0) u += `<div class="abs" style="left:${F(cx - 260 * scale)}px;width:${S(520)}px;top:${F(y0)}px;opacity:${pr0.toFixed(2)};text-align:center"><span style="display:inline-block;background:#fff;border:5px solid #3FB8A8;color:#145C54;border-radius:28px;font-weight:700;font-size:${S(56)}px;line-height:1.2;padding:${S(14)}px ${S(36)}px ${S(8)}px;box-shadow:0 8px 20px rgba(15,27,61,.1)">অণুজীব জগৎ</span></div>`;
  const ay = y0 + 100 * scale, by = y0 + 190 * scale;
  if (p[1] > 0) { const k = ease(cl(p[1])); s += `<g stroke="#55607a" stroke-width="7" fill="none" opacity="${cl(p[1] * 3).toFixed(2)}"><line x1="${cx}" y1="${F(ay)}" x2="${cx}" y2="${F(ay + 30 * scale)}"/>` +
    `<line x1="${F(cx - (cx - xs[0]) * k)}" y1="${F(ay + 30 * scale)}" x2="${F(cx + (xs[2] - cx) * k)}" y2="${F(ay + 30 * scale)}"/></g>` +
    xs.map(x => `<g opacity="${cl(p[1] * 2 - 1).toFixed(2)}"><line x1="${F(x)}" y1="${F(ay + 30 * scale)}" x2="${F(x)}" y2="${F(by - 18 * scale)}" stroke="#55607a" stroke-width="7"/><polygon points="${F(x - 16 * scale)},${F(by - 30 * scale)} ${F(x + 16 * scale)},${F(by - 30 * scale)} ${F(x)},${F(by - 4 * scale)}" fill="#55607a"/></g>`).join(''); }
  const K = [['রাজ্য ১', 'একারিওটা', 'অকোষীয়', 'ভাইরাস', 'v'], ['রাজ্য ২', 'প্রোক্যারিওটা', 'আদিকোষী', 'ব্যাকটেরিয়া', 't'], ['রাজ্য ৩', 'ইউক্যারিওটা', 'প্রকৃতকোষী', 'শৈবাল, ছত্রাক, প্রোটোজোয়া', 'o']];
  K.forEach(([n, a, b, ex, k], i) => { const q = cl(p[2 + i]); if (q <= 0) return; const c = K2C[k];
    u += `<div class="abs" style="left:${F(xs[i] - bw / 2)}px;width:${F(bw)}px;top:${F(by)}px;height:${S(350)}px;box-sizing:border-box;opacity:${(q * (0.35 + 0.65 * bright[i])).toFixed(2)};transform:scale(${(0.9 + 0.1 * back(q)).toFixed(3)});background:${c.f};border:6px solid ${c.b};border-radius:30px;padding:${S(18)}px ${S(16)}px ${S(14)}px;text-align:center;color:${c.t};box-shadow:0 8px 20px rgba(15,27,61,.1)">` +
      `<div style="font-weight:700;font-size:${S(42)}px;line-height:1.2">${n}</div><div style="font-weight:700;font-size:${S(60)}px;line-height:1.25">${a}</div><div style="font-weight:600;font-size:${S(44)}px;line-height:1.3">বা ${b}</div>` +
      `<div style="margin-top:${S(10)}px;border-top:3px dashed ${c.b};padding-top:${S(10)}px;font-weight:600;font-size:${S(42)}px;line-height:1.3">যেমন: ${ex}</div></div>`; });
  return { s, u };
}

/* ---------- title card for class 7 (set খ) ---------- */
function titleCard7(t, title) {
  let s = bg2(), u = '';
  for (let i = 0; i < 16; i++) { const q = d => `${F(960 + 1500 * Math.cos((i * 22.5 + t * 3) * Math.PI / 180 + d))},${F(560 + 1500 * Math.sin((i * 22.5 + t * 3) * Math.PI / 180 + d))}`; s += `<polygon points="960,560 ${q(-0.05)} ${q(0.05)}" fill="#e3d6b8" opacity=".35"/>`; }
  const up = k => `opacity:${cl(k).toFixed(2)};transform:translateY(${F(30 * (1 - ease(cl(k))))}px)`;
  u += `<div class="abs trow" style="${up(pr(t, 0.3, 0.9))}"><span class="tchip">সপ্তম শ্রেণি</span><span class="tchip o">বিজ্ঞান</span><span class="tchip">অধ্যায় ১: নিম্নশ্রেণির জীব</span></div>`;
  u += `<div class="abs title" style="${up(pr(t, 0.7, 1.4))};font-size:104px;top:250px">${title}</div>`;
  const lw = 1400 * ease(pr(t, 1.3, 2.3)); s += `<rect x="${F(960 - lw / 2)}" y="560" width="${F(lw)}" height="12" rx="6" fill="#3FB8A8"/>`;
  return { s, u };
}
const TITLE71 = '<b>অণুজীব</b> জগৎ, ভাইরাস ও ব্যাকটেরিয়া';
/* a word in its thing's colour (deep shade), for sentences on cards */
const cw71 = (s, k) => `<span style="color:${kc(k).t};font-weight:700">${s}</span>`;
/* a small tag that says which kind a thing belongs to (scene 7): ব্যা teal or ভা violet, with a tick or cross */
function kindTag(x, y, kind, good, o = 1) {
  if (o <= 0) return ''; const k = kind === 'ভা' ? 'v' : 't', name = kind === 'ভা' ? 'ভাইরাস' : 'ব্যাকটেরিয়া';
  return labK(x, y, `${name} · ${good ? 'উপকার' : 'অপকার'}`, k, o, 42);
}
