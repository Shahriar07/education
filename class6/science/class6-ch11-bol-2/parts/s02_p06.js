/* ২চ: drawn */
part('s02_p06', { scene: 2, label: '২চ', title: "নীতির আরেক রূপ: ভার/বল = বলবাহুর দৈর্ঘ্য/ভারবাহুর দৈর্ঘ্য",
  screen: "একই তক্তা ও প্যানেল। নীতির চার পদ সরে গিয়ে ভগ্নাংশ হয়: ভার/বল = বলবাহুর দৈর্ঘ্য/ভারবাহুর দৈর্ঘ্য, রং একই থাকে; একে একে উজ্জ্বল হয়। নিচে মান: ৫ ÷ ২.৫ = ২, ১০০ ÷ ৫০ = ২, সবুজ টিক।" }, [
  { c: "এই নীতিকে আরেকভাবেও লেখা যায়।" },
  { c: "ভার ভাগ বল সমান বলবাহুর দৈর্ঘ্য ভাগ ভারবাহুর দৈর্ঘ্য।", d: 6.4 },
  { c: "দেখো, ৫ ভাগ আড়াই হলো ২। আর ১০০ ভাগ ৫০-ও ২। দুই দিক সমান!" }
], function (t, S) {
  /* same plank: W = 5 kg, F = 2.5 kg, a = 100 cm, b = 50 cm.  W/F = 5/2.5 = 2 = 100/50 = a/b */
  const a = 1.0, P = W3.frame({ cam: C11.plankLow(), plank: { a }, sun: [-14, 34, 26] });
  const q = plankQ(P, a, [1, 1, 1], true);
  let u = q.ui + eqPanel(230, 120, 1460, 300);
  const X = LVQ.prod, Fr = LVQ.frac, Y = LVQ.Y, T = LVQ.T, C = LVQ.C;
  /* each term moves from its place in the one-line rule to its place in the fraction (sentence 2, first third) */
  const m = ease(S.P(1, 0.0, 0.32)), mv = (k, k2 = k) => [X[k] + (Fr[k2][0] - X[k]) * m, Y + (Fr[k2][1] - Y) * m];
  const seq = [['W', 0.34, 0.5], ['F', 0.5, 0.6], ['EA', 0.6, 0.8], ['LA', 0.8, 1.0]];
  const lit = k => {
    if (t < S.A(1) || t >= S.A(2)) return 1;
    const p = S.P(1, 0, 1); if (p < 0.34) return 1;
    const r = seq.find(r => r[0] === k); return p >= r[1] && p < r[2] ? 1 : (p >= r[2] ? 0.8 : 0.45);
  };
  ['F', 'EA', 'W', 'LA'].forEach(k => { const [x, y] = mv(k); u += eqT(x, y, T[k], C[k], 1, 60, lit(k)); });
  const ox = 1 - S.P(1, 0, 0.12);                                   // the × signs go
  u += eqT(X.x1, Y, '×', QC.op, ox) + eqT(X.x2, Y, '×', QC.op, ox);
  u += eqT(960, Y + (Fr.eq[1] - Y) * m, '=', QC.op, 1, 64);
  u += eqBar(Fr.bar1[0], Fr.bar1[1], Fr.bar1[2], '#ffffff', S.P(1, 0.22, 0.34)) + eqBar(Fr.bar2[0], Fr.bar2[1], Fr.bar2[2], '#ffffff', S.P(1, 0.22, 0.34));
  /* the plank's numbers, each result shown before the narration says it */
  if (t >= S.A(2)) {
    const Yn = 360, cs = (s, c) => `<span style="color:${c}">${s}</span>`, w = '<span style="color:#fff"> ÷ </span>';
    u += eqT(Fr.W[0], Yn, cs('৫', C.W) + w + cs('২.৫', C.F) + `<span style="color:${QC.ma}"> = ২</span>`, '#fff', S.P(2, 0.04, 0.2), 56);
    u += eqT(Fr.EA[0], Yn, cs('১০০', C.EA) + w + cs('৫০', C.LA) + `<span style="color:${QC.ma}"> = ২</span>`, '#fff', S.P(2, 0.36, 0.52), 56);
    const ok = S.P(2, 0.72, 0.85);
    if (ok > 0) u += `<div class="abs" style="left:920px;top:320px;opacity:${cl(ok).toFixed(2)}"><svg width="80" height="80" viewBox="0 0 80 80"><circle cx="40" cy="40" r="36" fill="#2a9d5c"/><path d="M22 41 L35 54 L58 28" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`;
  }
  return { gl: true, svg: q.svg, ui: u };
});
