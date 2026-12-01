/* ২ঙ: drawn */
part('s02_p05', { scene: 2, label: '২ঙ', title: "লিভারের নীতি (বইয়ের রূপ)",
  screen: "একই তক্তা, বলবাহু ১০০ সেমি। ওপরে নেভি প্যানেলে বইয়ের নীতি পদ ধরে ধরে: বল (সবুজ) × বলবাহুর দৈর্ঘ্য (গোলাপি) = ভার (লাল) × ভারবাহুর দৈর্ঘ্য (নীল); যে পদ বলা হচ্ছে সেটা উজ্জ্বল। তারপর প্রতিটির নিচে তক্তার মান: ২.৫ × ১০০ = ২৫০, ডানে প্রশ্ন, তারপর ৫ × ৫০ = ২৫০, সবুজ টিক।" }, [
  { c: "লিভারের নীতি হলো: বল গুণ বলবাহুর দৈর্ঘ্য," },
  { c: "সমান ভার গুণ ভারবাহুর দৈর্ঘ্য।" },
  { c: "এই তক্তায় বল আড়াই কেজি, বলবাহু ১০০ সেন্টিমিটার। গুণ করলে ২৫০।" },
  { c: "ডান দিকে কত হবে? ভাবো।", d: 4.2 },
  { c: "ভার ৫ কেজি, ভারবাহু ৫০ সেন্টিমিটার। ৫ গুণ ৫০, সেটাও ২৫০! দুই দিক সমান।" }
], function (t, S) {
  /* plank of চিত্র ১১.৫ at a = 1.00 m, b = 0.50 m, W = 5 kg: F = 5 x 0.50 / 1.00 = 2.5 kg.  2.5 x 100 = 250 = 5 x 50 */
  const a = 1.0, P = W3.frame({ cam: C11.plankLow(), plank: { a }, sun: [-14, 34, 26] });
  const q = plankQ(P, a, [1, 1, 1], true);
  let u = q.ui + eqPanel(230, 120, 1460, 300, S.P(0, 0, 0.12));
  const X = LVQ.prod, Y = LVQ.Y, T = LVQ.T, C = LVQ.C;
  /* brightness: the term being named is bright; in the number steps the side being worked is bright */
  const oF = S.P(0, 0.30, 0.42), ox1 = S.P(0, 0.45, 0.52), oEA = S.P(0, 0.55, 0.7);
  const oeq = S.P(1, 0.0, 0.1), oW = S.P(1, 0.1, 0.25), ox2 = S.P(1, 0.3, 0.38), oLA = S.P(1, 0.42, 0.6);
  const lit = k => {
    if (t < S.A(1)) return k === 'F' && oEA > 0 ? 0.5 : 1;                       // the newest term is bright
    if (t < S.A(2)) { if (S.P(1, 0, 1) > 0.85) return 1; if (k === 'LA') return 1; if (k === 'W') return oLA > 0 ? 0.5 : 1; return 0.5; }
    if (t < S.A(3)) return (k === 'F' || k === 'EA') ? 1 : 0.4;                   // working the left side
    if (t < S.A(4)) return (k === 'W' || k === 'LA') ? 1 : 0.4;                   // the right side
    return 1;
  };
  u += eqT(X.F, Y, T.F, C.F, oF, 60, lit('F')) + eqT(X.x1, Y, '×', QC.op, ox1, 60, lit('F'));
  u += eqT(X.EA, Y, T.EA, C.EA, oEA, 60, lit('EA'));
  u += eqT(X.eq, Y, '=', QC.op, oeq, 64) + eqT(X.W, Y, T.W, C.W, oW, 60, lit('W')) + eqT(X.x2, Y, '×', QC.op, ox2, 60, lit('W'));
  u += eqT(X.LA, Y, T.LA, C.LA, oLA, 60, lit('LA'));
  /* the plank's values under the terms; each product counts up and is complete before the narration says ২৫০ */
  const Yn = Y + 85, Yr = Y + 160;
  if (t >= S.A(2)) {
    u += eqT(X.F, Yn, '২.৫', C.F, S.P(2, 0.05, 0.2), 56, lit('F')) + eqT(X.x1, Yn, '×', QC.op, S.P(2, 0.2, 0.3), 56, lit('F'));
    u += eqT(X.EA, Yn, '১০০', C.EA, S.P(2, 0.3, 0.45), 56, lit('EA'));
    const p = S.P(2, 0.55, 0.78); u += eqT((X.F + X.EA) / 2, Yr, '= ' + countBN(250, p), QC.ma, S.P(2, 0.52, 0.6), 58, lit('F'));
  }
  if (t >= S.A(3) && t < S.A(4)) u += eqT((X.W + X.LA) / 2, Yn + 30, '?', QC.ma, S.P(3, 0.1, 0.3), 80);
  if (t >= S.A(4)) {
    u += eqT(X.W, Yn, '৫', C.W, S.P(4, 0.02, 0.15), 56) + eqT(X.x2, Yn, '×', QC.op, S.P(4, 0.12, 0.2), 56);
    u += eqT(X.LA, Yn, '৫০', C.LA, S.P(4, 0.18, 0.32), 56);
    const p = S.P(4, 0.36, 0.55); u += eqT((X.W + X.LA) / 2, Yr, '= ' + countBN(250, p), QC.ma, S.P(4, 0.34, 0.42), 58);
    const ok = S.P(4, 0.72, 0.85);
    if (ok > 0) u += `<div class="abs" style="left:${X.eq - 40}px;top:${Yr - 40}px;opacity:${cl(ok).toFixed(2)}"><svg width="80" height="80" viewBox="0 0 80 80"><circle cx="40" cy="40" r="36" fill="#2a9d5c"/><path d="M22 41 L35 54 L58 28" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`;
  }
  return { gl: true, svg: q.svg, ui: u };
});
