/* ২ক: মৌলিক ও যৌগিক. A question, then the kitchen counter panned left to right (iron কড়াই, copper কলসি, aluminium হাঁড়ি), then
   118 cells laid out as the periodic table fill one by one (counted, no more taught), then the compounds. */
const SYM88 = 'H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og'.split(' ');
function cell88(z) { /* row (0..9, rows 8 and 9 the two lower rows) and column (0..17) of element z, as the periodic table lays them out */
  if (z === 1) return [0, 0]; if (z === 2) return [0, 17];
  if (z <= 10) return [1, z <= 4 ? z - 3 : z + 7]; if (z <= 18) return [2, z <= 12 ? z - 11 : z - 1];
  if (z <= 36) return [3, z - 19]; if (z <= 54) return [4, z - 37];
  if (z <= 56) return [5, z - 55]; if (z <= 71) return [8, z - 57 + 2]; if (z <= 86) return [5, z - 72 + 3];
  if (z <= 88) return [6, z - 87]; if (z <= 103) return [9, z - 89 + 2]; return [6, z - 104 + 3];
}
part('s02_p01', { scene: 2, label: '২ক', first: true, title: "মৌলিক ও যৌগিক",
  screen: "প্রশ্ন-কার্ড: সব পদার্থ কয় রকম? রান্নাঘরের তাকে ক্যামেরা বাম থেকে ডানে: লোহার কড়াই (Fe), তামার কলসি (Cu), অ্যালুমিনিয়ামের হাঁড়ি (Al), প্রতিটির ট্যাগ। তারপর নেভিতে পর্যায় সারণির মতো ১১৮টি ঘর একে একে ভরে, গণনা ১১৮; Fe, Cu, Al, H, O হলুদ। শেষে নিচে দুটি সারি: মৌলিক (Fe, Cu, Al, H, O), যৌগিক (পানি H₂O, লবণ NaCl)।" }, [
  { c: "তোমার চারপাশে কত পদার্থ: পানি, লবণ, লোহা, তামা। সব মিলে এগুলো কয় রকম?", d: 8.5 },
  { c: "পদার্থ দুই রকম: মৌলিক আর যৌগিক।" },
  { c: "রান্নাঘরের লোহার কড়াই, তামার কলসি আর অ্যালুমিনিয়ামের হাঁড়ি মৌলিক পদার্থে তৈরি।" },
  { c: "এ পর্যন্ত ১১৮টি মৌলিক পদার্থ জানা গেছে।" },
  { c: "আর পানি বা লবণ হলো যৌগিক পদার্থ, একাধিক মৌল মিলে তৈরি।" }
], function (t, S) {
  let s = '', u = '';
  if (t < S.A(3)) {
    const k = ease(pr(t, S.A(1) - 1, S.A(2) + 3));
    const cam = W3.mix(CV88.kit([0.3, 1.35, 0.85], [0.35, 0.98, -0.6], 44), CV88.kit([0.8, 1.35, 0.85], [0.75, 0.98, -0.6], 44), k);
    const P = W3.frame({ cam, v88: { kit: { pots3: true, pot: false } } });
    if (t < S.A(1)) u += card(`<div style="font-size:60px">সব পদার্থ কয় রকম?</div>`, S.P(0, 0.4, 0.55), 1, 170, 1100, 60);
    if (t >= S.A(1)) u += labK(960, 160, 'মৌলিক পদার্থ', 'y', S.P(1, 0.2, 0.4), 50);
    if (t >= S.A(2)) [[0.05, 0.08, 'লোহা: Fe'], [0.55, 0.31, 'তামা: Cu'], [1.02, 0.2, 'অ্যালুমিনিয়াম: Al']].forEach(([x, y, txt], i) => { const r = tag3(P, [Q88.KIT + x, 0.88 + y, -0.6], 0, -110, txt.replace(/([A-Z][a-z]?)$/, m => cq8(m, 'y')), 'w', S.P(2, 0.1 + 0.25 * i, 0.25 + 0.25 * i), 44); s += r.s; u += r.u; });
    return { gl: true, svg: s, ui: u };
  }
  s = bg2(); const n = Math.round(118 * ease(S.P(3, 0.05, 0.85))), x0 = 240, y0 = 170, cw = 80, ch = 62, hi = ['Fe', 'Cu', 'Al', 'H', 'O'];
  for (let z = 1; z <= n; z++) { const [r, c] = cell88(z), y = y0 + (r >= 8 ? r * ch + 16 : r * ch), x = x0 + c * cw, h = hi.includes(SYM88[z - 1]);
    s += `<rect x="${x + 3}" y="${y + 3}" width="${cw - 6}" height="${ch - 6}" rx="8" fill="${h ? Y : '#1b2b5c'}" stroke="${h ? '#fff' : '#33488c'}" stroke-width="3"/><text x="${x + cw / 2}" y="${y + ch / 2 + 13}" text-anchor="middle" font-family="Hind Siliguri, Arial" font-weight="700" font-size="${h ? 44 : 40}" fill="${h ? '#1a1a2e' : '#cfd8ee'}">${SYM88[z - 1]}</text>`; }
  u += labK(800, 215, `মৌল: ${BN(n)}টি`, 'y', S.P(3, 0, 0.1), 52);
  if (t >= S.A(4)) { const o = S.P(4, 0, 0.15);
    u += prow(840, null, `${cq8('মৌলিক', 'y')}: Fe, Cu, Al, H, O &nbsp;&nbsp;|&nbsp;&nbsp; ${cq8('যৌগিক', 'b')}: পানি ${fm8('H2O')}, লবণ ${fm8('NaCl')}`, 'w', o, 260, 1400, 46); }
  return { svg: s, ui: u };
});
