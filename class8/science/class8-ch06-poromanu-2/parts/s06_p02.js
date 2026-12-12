/* ৬খ case 2: fluorine 2, 7: "give away 7 or take 1?" (pause), it takes 1 and becomes 2, 8; 9 protons, 10 electrons, so negative.
   Term অ্যানায়ন; F + e⁻ → F⁻ term by term. */
part('s06_p02', { scene: 6, label: '৬খ', title: "কেস ২: ফ্লোরিন নেয়",
  screen: "কেস ২ শিরোনাম। ফ্লোরিন (২, ৭): দ্বিতীয় বলয়ে ৭টি ইলেকট্রন, একটি খালি জায়গা ফিকে দাগে। প্রশ্ন: ৭টি দেবে, নাকি ১টি নেবে? থামা। ডান থেকে একটি ইলেকট্রন এসে খালি জায়গায় বসে, থাকে ২, ৮। গোনার ঘর: প্রোটন ৯, ইলেকট্রন ১০ → ৯ − ১০ = −১; কোণে নীল −। টার্ম কার্ড অ্যানায়ন / Anion (নীল)। সমীকরণ: F + e⁻ → F⁻।" }, [  { c: "কেস দুই। ফ্লোরিন দুই, সাত। পূর্ণ হতে আর একটি লাগে।" },
  { c: "ফ্লোরিন সাতটি দেবে, নাকি একটি নেবে?", d: 5 },
  { c: "একটি নেওয়াই সহজ। তখন হয় দুই, আট।" },
  { c: "প্রোটন নয়টি, ইলেকট্রন দশটি। ঋণাত্মক আধানের এই আয়নকে বলে অ্যানায়ন।" },
  { c: "এটা লেখা হয় এভাবে।" }
], function (t, S) {
  let s = bg2() + defs71(), u = '';
  u += caseHd(960, 120, '২', 'ফ্লোরিন ইলেকট্রন নেয়', 1, 50);
  const x = 560, y = 480, ph = t * 0.4, inK = t < S.A(2) ? 0 : ease(S.P(2, 0.05, 0.5)), took = inK >= 1;
  /* from "প্রোটন নয়টি" the nucleus opens into 9 protons and 10 neutrons; the 7 electrons sit in 7 of the 8 places, the 8th place empty */
  const zk = t < S.A(3) ? 0 : ease(S.P(3, 0, 0.3)), L = (a, b) => a + (b - a) * zk, R2 = L(185, 215);
  const A = { s: 'F', sh: took ? [2, 8] : [2, 7], R: [L(100, 140), R2], r0: L(48, 95), re: 18, ph, seats: took ? null : [0, S.P(0, 0.5, 0.65)], nucl: { np: 9, nn: 10, k: zk }, hi: t < S.A(2) ? 1 : -1, q: t >= S.A(3) ? '−' : '', qo: t >= S.A(3) ? S.P(3, 0.3, 0.45) : 0 };
  s += batom(x, y, A, 1);
  if (!took) { /* the empty seat: where the 8th electron of an evenly spaced ring of 8 would be */
    const a = -Math.PI / 2 + 7 * 2 * Math.PI / 8 + ph * 0.75; const sx = x + R2 * Math.cos(a), sy = y + R2 * Math.sin(a);   /* batom draws this empty place */
    if (t >= S.A(2)) { const p = [1500 + (sx - 1500) * inK, 360 + (sy - 360) * inK]; s += el2(p[0], p[1], 22, 1, 1); } else if (t >= S.A(1)) s += el2(1500, 360, 22, S.P(1, 0.2, 0.35), 0.6); }
  if (t < S.A(1)) u += labK(560, 740, 'শেষ কক্ষপথে ৭টি, দরকার আর ১টি', 'g', S.P(0, 0.5, 0.65), 44);
  if (t >= S.A(1) && t < S.A(2)) u += card(`<div style="font-size:54px">৭টি দেবে, নাকি ১টি নেবে?</div>`, S.P(1, 0, 0.12), 1, 420, 760, 54).replace('left:0;width:1920px', 'left:1000px;width:860px');
  if (t >= S.A(2)) u += labK(560, 790, '২, ৮: শেষ কক্ষপথ পূর্ণ', 'g', S.P(2, 0.5, 0.65), 46);
  if (t >= S.A(3) && t < S.A(4)) { u += valK(1400, 260, 'প্রোটন', BN(9), C82.p, S.P(3, 0.05, 0.15), 48) + valK(1400, 370, 'ইলেকট্রন', BN(10), C82.e, S.P(3, 0.15, 0.25), 48);
    u += labK(1400, 520, '৯ − ১০ = −১', 'b', S.P(3, 0.3, 0.4), 52); u += termCardW('অ্যানায়ন', 'Anion', S.P(3, 0.6, 0.72), 1, 1400, 720, 0.75); }
  if (t >= S.A(4)) { const p = i => S.P(4, 0.05 + i * 0.15, 0.15 + i * 0.15);
    u += eqK(810, [[sym('F'), '#fff', p(0)], ['+', null, p(1)], [ionS('e', '−'), C82.e, p(2)], ['→', null, p(3)], [ionS('F', '−'), C82.an, p(4)]], 1, 62); }
  return { svg: s, ui: u };
});
