/* Colours that tell the lever's quantities apart (rule 08, pattern 5, 2026-12-02): one light colour per quantity, the same
   for its arrow or bar in the picture, its label, and its term in every formula. Yellow stays the accent (যান্ত্রিক সুবিধা). */
const QC = { eff: '#7CE38B', effArm: '#FF8FD0', load: '#FF6B5E', loadArm: '#7FD1FF', ma: '#FFC83D', op: '#ffffff' };

/* a label on the picture in its quantity's colour, dark ink text (same size and shape as .lab) */
function labQ(x, y, s, c, o = 1) {
  if (o <= 0) return '';
  return `<div class="abs" style="left:${F(x)}px;top:${F(y)}px;opacity:${cl(o).toFixed(2)}"><span class="lab" style="background:${c};color:#1a1a2e">${s}</span></div>`;
}
/* the navy panel that formulas sit on (light colours do not read on a white card) */
function eqPanel(x, y, w, h, o = 1) {
  return o > 0 ? `<div class="abs" style="left:${F(x)}px;top:${F(y)}px;width:${F(w)}px;height:${F(h)}px;background:rgba(15,27,61,.94);border:3px solid rgba(255,255,255,.18);border-radius:36px;box-shadow:0 12px 0 rgba(0,0,0,.25);opacity:${cl(o).toFixed(2)}"></div>` : '';
}
/* one term of a formula, centred on (x, y); b = brightness (1 = the term being spoken, about 0.4 = dimmed) */
function eqT(x, y, s, c, o = 1, size = 60, b = 1) {
  if (o <= 0) return '';
  return `<div class="abs" style="left:${F(x)}px;top:${F(y)}px;opacity:${(cl(o) * b).toFixed(2)}"><span style="display:inline-block;transform:translate(-50%,-50%) scale(${(0.85 + 0.15 * back(cl(o))).toFixed(3)});font-weight:700;font-size:${size}px;line-height:1.25;color:${c};white-space:nowrap">${s}</span></div>`;
}
/* a fraction bar centred on (x, y), w wide */
function eqBar(x, y, w, c = '#ffffff', o = 1) {
  return o > 0 ? `<div class="abs" style="left:${F(x - w / 2)}px;top:${F(y - 3)}px;width:${F(w * ease(cl(o)))}px;height:6px;border-radius:3px;background:${c};opacity:${cl(o * 2).toFixed(2)}"></div>` : '';
}
/* a number that counts from 0 to v while p goes 0 -> 1, Bangla digits, d decimals */
const countBN = (v, p, d = 0) => BNF(v * ease(cl(p)), d);

/* the plank of চিত্র ১১.৫, filmed 0.10 m higher than C11.plank so the formula panel fits above it */
C11.plankLow = () => { const c = C11.plank(); return { pos: [c.pos[0], c.pos[1] + 0.10, c.pos[2]], look: [c.look[0], c.look[1] + 0.10, c.look[2]], fov: c.fov }; };

/* The plank lever drawn with its four quantities in their colours; a = effort arm (m). Returns {svg, ui}.
   Effort arrow: the force that holds the plank level, F = W b / a, at N px per newton (load W = 49 N, 5 kg).
   o = [arrows, effort-arm bar, load-arm bar], vals = show the values in the labels. */
function plankQ(P, a, o = [1, 1, 1], vals = true) {
  const b = PL.L - 0.14 - a, N = 3, Fv = plForce(a);
  const [fx, fy] = P(PL.XF, PL.YT, PL.Z), [lx, ly] = P(PL.XL, PL.YT + 2 * PL.BR[1], PL.Z), [wx] = P(PL.XF + a, PL.H, PL.Z + 0.1),
        [, by] = P(PL.X, PL.H - 0.07, PL.Z + 0.1), [lxb] = P(PL.XL, PL.H, PL.Z + 0.1);
  let s = '', u = '';
  s += arrow2(fx, fy - 30 - Fv * N, fx, fy - 6, o[0], QC.eff) + arrow2(lx, ly, lx, ly + PL.Wt * N, o[0], QC.load);
  u += labQ(fx, fy - 74 - Fv * N, vals ? 'বল ' + BNF(Fv / PL.G, 1) + ' কেজি' : 'বল', QC.eff, o[0]);
  u += labQ(lx + 150, ly - 34, vals ? 'ভার ৫ কেজি' : 'ভার', QC.load, o[0]);
  s += armBar(fx, wx, by + 40, QC.effArm, o[1]) + armBar(wx, lxb, by + 40, QC.loadArm, o[2]);
  u += labQ((fx + wx) / 2, by + 92, vals ? 'বলবাহু ' + BNF(a * 100) + ' সেমি' : 'বলবাহু', QC.effArm, o[1]);
  u += labQ((wx + lxb) / 2 + 30, by + 152, vals ? 'ভারবাহু ' + BNF(b * 100) + ' সেমি' : 'ভারবাহু', QC.loadArm, o[2]);
  return { svg: s, ui: u };
}

/* The book's lever rule (p. 96) in one line, as positions so its terms can move into the fraction form.
   Centres are measured for 60 px bold Hind Siliguri (checked on a rendered still). */
const LVQ = {
  Y: 205,                                   // the formula line
  prod: { F: 370, x1: 480, EA: 720, eq: 960, W: 1060, x2: 1170, LA: 1415 },
  frac: { W: [640, 168], F: [640, 262], bar1: [640, 215, 170], eq: [960, 215], EA: [1250, 168], LA: [1250, 262], bar2: [1250, 215, 470] },
  T: { F: 'বল', EA: 'বলবাহুর দৈর্ঘ্য', W: 'ভার', LA: 'ভারবাহুর দৈর্ঘ্য' },
  C: { F: QC.eff, EA: QC.effArm, W: QC.load, LA: QC.loadArm }
};
