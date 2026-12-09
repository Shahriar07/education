/* ২ছ: drawn */
part('s02_p07', { scene: 2, label: '২ছ', title: "যান্ত্রিক সুবিধা = বলবাহুর দৈর্ঘ্য ÷ ভারবাহুর দৈর্ঘ্য",
  screen: "একই তক্তা ও প্যানেলে ভগ্নাংশ। বলবাহু ভারবাহুর ২ গুণ, ভার বলের ২ গুণ: দুই দিকে \"২ গুণ\"। তারপর বাঁয়ে হলুদ \"যান্ত্রিক সুবিধা =\"; শব্দ-কার্ড: যান্ত্রিক সুবিধা। নিচে: যান্ত্রিক সুবিধা = ১০০ ÷ ৫০ = ২।" }, [
  { c: "অর্থাৎ বলবাহু ভারবাহুর যত গুণ বড়, ভার বলের তত গুণ বড়। এখানে দুই গুণ।" },
  { c: "ভার ভাগ বলকে বলে যান্ত্রিক সুবিধা।", d: 4.6 },
  { c: "তাই যান্ত্রিক সুবিধা সমান বলবাহুর দৈর্ঘ্য ভাগ ভারবাহুর দৈর্ঘ্য। এই তক্তায় তা ২।" }
], function (t, S) {
  /* same plank: a/b = 100/50 = 2 and W/F = 5/2.5 = 2; mechanical advantage = W/F = a/b = 2 */
  const a = 1.0, P = W3.frame({ cam: C11.plankLow(), plank: { a }, sun: [-14, 34, 26] });
  const q = plankQ(P, a, [1, 1, 1], true);
  let u = q.ui + eqPanel(230, 120, 1460, 300);
  const Fr = LVQ.frac, T = LVQ.T, C = LVQ.C;
  /* the fraction slides right to make room for "যান্ত্রিক সুবিধা =" (sentence 2) */
  const sh = 180 * ease(S.P(1, 0.0, 0.3)), at = (k, dx = 0) => [Fr[k][0] + sh + dx, Fr[k][1]];
  const lit = k => {
    if (t < S.A(1)) { const p = S.P(0, 0, 1); if (p < 0.5) return (k === 'EA' || k === 'LA') ? 1 : 0.45; return (k === 'W' || k === 'F') ? 1 : 0.45; }
    if (t < S.A(2)) return (k === 'W' || k === 'F' || k === 'MA') ? 1 : 0.45;
    return (k === 'EA' || k === 'LA' || k === 'MA') ? 1 : 0.45;
  };
  ['W', 'F', 'EA', 'LA'].forEach(k => { const [x, y] = at(k); u += eqT(x, y, T[k], C[k], 1, 60, lit(k)); });
  u += eqT(Fr.eq[0] + sh, Fr.eq[1], '=', QC.op, 1, 64);
  u += eqBar(Fr.bar1[0] + sh, Fr.bar1[1], Fr.bar1[2]) + eqBar(Fr.bar2[0] + sh, Fr.bar2[1], Fr.bar2[2]);
  /* "২ গুণ" beside each fraction: first the arms (first half of sentence 1), then the forces */
  if (t < S.A(1)) {
    u += eqT(Fr.EA[0] + 330, 215, '২ গুণ', QC.ma, S.P(0, 0.2, 0.35), 50);
    u += eqT(Fr.W[0] - 200, 215, '২ গুণ', QC.ma, S.P(0, 0.55, 0.7), 50);
  }
  if (t >= S.A(1)) {
    const o = S.P(1, 0.25, 0.45); u += eqT(470, 215, 'যান্ত্রিক সুবিধা =', QC.ma, o, 56, lit('MA'));
    u += termCard('যান্ত্রিক সুবিধা', 'Mechanical advantage', S.P(1, 0.45, 0.7), t < S.A(2) ? 1 : 1 - S.P(2, 0, 0.15), 960, 640, 0.6);
  }
  if (t >= S.A(2)) {
    const cs = (s, c) => `<span style="color:${c}">${s}</span>`;
    u += eqT(960, 360, cs('যান্ত্রিক সুবিধা = ', QC.ma) + cs('১০০', C.EA) + cs(' ÷ ', '#fff') + cs('৫০', C.LA) + cs(' = ২', QC.ma), '#fff', S.P(2, 0.62, 0.78), 56);
  }
  return { gl: true, svg: q.svg, ui: u };
});
