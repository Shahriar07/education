/* ৫গ: checked with a scale: 2.5 cm x 2 cm x 4 cm = 20 cm³; the same answer both ways */
part('s05_p03', { scene: 5, label: '৫গ', title: "স্কেলে মিলিয়ে দেখি",
  screen: "টুকরাটা টেবিলে, ক্যামেরা তার চারপাশে ঘোরে; প্রতিটি মাপে থামে: দৈর্ঘ্য ২.৫ সেমি, প্রস্থ ২ সেমি, উচ্চতা ৪ সেমি (সবুজ)। ডানে হিসাব: ২.৫ × ২ × ৪ = ২০ ঘন সেমি; সবুজ টিক।" }, [
  { c: "এবার স্কেল দিয়ে মিলিয়ে দেখি। টুকরাটা দুই দশমিক পাঁচ সেন্টিমিটার লম্বা, দুই সেন্টিমিটার চওড়া, চার সেন্টিমিটার উঁচু।" },
  { c: "দুই দশমিক পাঁচ গুণ দুই গুণ চার, বিশ ঘন সেন্টিমিটার। দুই উপায়েই একই উত্তর।" }
], function (t, S) {
  const a = -0.8 + 1.3 * ease(S.P(0, 0, 1)), px = -0.05, pz = 0.12;
  const c = CV3.orbit(px, pz, a, 0.2, 0.08, 0.02, 34); c.pos[0] += 0.05 * Math.cos(a); c.look[0] += 0.05 * Math.cos(a); c.pos[2] -= 0.05 * Math.sin(a); c.look[2] -= 0.05 * Math.sin(a);
  const P = W3.frame({ cam: c, v3: { bench: { piece: { x: px, y: 0, z: pz }, mc: [{ cap: 100, x: FIG14.xL, z: 0, ml: 40 }, { cap: 100, x: FIG14.xR, z: 0, ml: 40 }] } } });
  let s = '', u = '';
  const Lx = PIECE.L / 2, Wz = PIECE.W / 2, H = PIECE.H, B = (x, y, z) => bq(P, px + x, y, pz + z);
  const seg = (p, q, o, lab, dx, dy) => { const A = B(...p), C = B(...q); s += `<line x1="${F(A[0])}" y1="${F(A[1])}" x2="${F(C[0])}" y2="${F(C[1])}" stroke="${Q3.len}" stroke-width="9" stroke-linecap="round" opacity="${o.toFixed(2)}"/>`; u += labQ((A[0] + C[0]) / 2 + dx, (A[1] + C[1]) / 2 + dy, lab, Q3.len, o, 50); };
  seg([-Lx, 0, Wz + 0.002], [Lx, 0, Wz + 0.002], S.P(0, 0.35, 0.5) * (t < S.A(1) ? 1 : 0.6), 'দৈর্ঘ্য ২.৫ সেমি', 0, 70);
  seg([Lx + 0.002, 0, -Wz], [Lx + 0.002, 0, Wz], S.P(0, 0.55, 0.7) * (t < S.A(1) ? 1 : 0.6), 'প্রস্থ ২ সেমি', 180, 20);
  seg([-Lx - 0.002, 0, Wz], [-Lx - 0.002, H, Wz], S.P(0, 0.75, 0.9) * (t < S.A(1) ? 1 : 0.6), 'উচ্চতা ৪ সেমি', -200, 0);
  if (t >= S.A(1)) { u += panelN(1060, 300, 820, 330, S.P(1, 0, 0.12));
    u += calc(1070, 340, [[cq('আয়তন', Q3.vol), cq('২.৫', Q3.len) + ' × ' + cq('২', Q3.len) + ' × ' + cq('৪', Q3.len), S.P(1, 0.1, 0.3)], ['', cq('২০ ঘন সেমি', Q3.vol), S.P(1, 0.4, 0.55)]], 1, 54, 230);
    s += tick(1800, 580, 30, S.P(1, 0.7, 0.85)); }
  return { gl: true, svg: s, ui: u };
});
