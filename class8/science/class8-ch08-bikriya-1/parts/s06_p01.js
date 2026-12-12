/* ৬ক: balancing H₂ + O₂ → H₂O with the models: count (from the formulas, count88), O ২ and ১ (cross), the student guesses,
   2H₂O (H ২ and ৪), 2H₂ (all equal, tick). The count table follows the models. */
part('s06_p01', { scene: 6, label: '৬ক', first: true, title: "সমতাকরণ",
  screen: "স্টুডিওতে বাঁয়ে H₂ আর O₂, তীর, ডানে H₂O; উপরে সমীকরণ। নিচে গণনার সারণি (মৌল, বামে, ডানে): O ২ আর ১, লাল ক্রস। প্রশ্ন: কী করলে সমান হবে? ডানে আরেকটি H₂O আসে (2H₂O): O ২ = ২, কিন্তু H ২ আর ৪, লাল ক্রস। বাঁয়ে আরেকটি H₂ আসে (2H₂): সব সমান, সবুজ টিক; সমীকরণ 2H₂ + O₂ → 2H₂O।" }, [
  { c: "হাইড্রোজেন আর অক্সিজেন মিলে পানি: H₂ + O₂ → H₂O। এবার পরমাণু গুনে দেখো।" },
  { c: "বামে O দুটি, ডানে একটি। সমান নয়।" },
  { c: "কী করলে সমান হবে? ভাবো।", d: 6 },
  { c: "ডানে দুটি পানির অণু নাও: 2H₂O। এবার O সমান, কিন্তু H বামে দুটি, ডানে চারটি।" },
  { c: "বামেও দুটি H₂ অণু নাও: 2H₂ + O₂ → 2H₂O। সব সমান।" }
], function (t, S) {
  let s = '', u = '';
  const w2 = S.P(3, 0.05, 0.35), h2 = S.P(4, 0.05, 0.35);
  const items = [molJoin('H2', [-1.3, 1.78, 0], 1, 0.32, { s: 1.25 }), molJoin('O2', [-0.42, 1.78, 0], 1, 0.36, { s: 1.25 }), molJoin('H2O', [0.75, 1.85, 0], 1, 0.32, { s: 1.25 })];
  if (w2 > 0) items.push(molJoin('H2O', [0.75 + 0.6 * (1 - ease(w2)), 1.85 - 0.4 * ease(w2), 0], 1, 0.32, { s: 1.25, o: cl(w2 * 3) }));
  if (h2 > 0) items.push(molJoin('H2', [-1.3, 1.78 - 0.4 * ease(h2), 0], 1, 0.32, { s: 1.25, o: cl(h2 * 3) }));
  const M = molBuild(items);
  const P = W3.frame({ cam: stuCam(2.7, 1.3, 0, 0, 40, 0.05), v88: { mol: { atoms: M.atoms, bonds: M.bonds } } });
  s += molTags(P, M.tags);
  const [ax, ay] = P(Q88.STU + 0.15, 1.75, 0); s += arrow2(ax - 60, ay, ax + 60, ay, 1, '#fff');
  const [px, py] = P(Q88.STU - 0.86, 1.78, 0); u += `<div class="abs" style="left:${F(px - 30)}px;top:${F(py - 50)}px;color:#fff;font-weight:700;font-size:70px">+</div>`;
  const L = [h2 >= 1 ? '2H2' : 'H2', 'O2'], R = [w2 >= 1 ? '2H2O' : 'H2O'], rows = count88(L, R, false);
  u += eq88(160, 1600, 130, [[L[0], 'b'], ['+'], ['O2', 'b'], ['→'], [R[0], 'g']], 1, 76);
  if (t >= S.A(0) + 3) { const r = countTab(680, 640, rows.filter(x => t >= S.A(3) || x.e === 'O'), 1, S.P(0, 0.6, 0.9) + (t >= S.A(1) ? 1 : 0), 48); s += r.s; u += r.u; }
  if (t >= S.A(2) && t < S.A(3)) u += card(`<div style="font-size:58px">কী করলে সমান হবে?</div>`, S.P(2, 0.1, 0.25), 1, 520, 900, 58);
  if (t >= S.A(4) && h2 >= 1) s += tickBig(1360, 790, S.P(4, 0.45, 0.6));
  return { gl: true, svg: s, ui: u };
});
