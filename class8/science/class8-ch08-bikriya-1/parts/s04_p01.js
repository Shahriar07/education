/* ৪ক: the wrong belief. "HO" is built: O holds one H, its second hand stays empty and waves (red cross); then a second H takes it:
   H₂O (green tick). Same objects, the wrong idea first (rule 02, teaching checks). */
part('s04_p01', { scene: 4, label: '৪ক', first: true, title: "ভুল ধারণা: HO",
  screen: "স্টুডিও: O-তে একটি H জোড়া, O-এর আরেকটা গোলাপি হাত খালি, দুলছে; উপরে 'HO?' আর লাল ক্রস, লেবেল 'একটা হাত খালি'। তারপর দ্বিতীয় H এসে খালি হাত ধরে: H₂O, সবুজ টিক, লেবেল 'সব হাত ধরা'।" }, [
  { c: "অনেকে ভাবে, সংকেতে পরমাণু যেমন খুশি লেখা যায়, যেমন পানি HO।" },
  { c: "দেখো, HO-তে অক্সিজেনের একটা হাত খালি থেকে গেল। তাই এটা হয় না।" },
  { c: "আসলে যোজনীই ঠিক করে দেয় কয়টা পরমাণু লাগবে। O-এর দুই হাতে দুটি H: H₂O।" }
], function (t, S) {
  let s = '', u = '';
  const a = 52.25 * Math.PI / 180, k = S.P(2, 0.25, 0.7), far = 1 + 1.6 * (1 - ease(k));
  const g = { a: [['O', 0, 0, 0], ['H', -Math.sin(a), -Math.cos(a), 0]], b: [[0, 1]] };
  let free = [];
  if (t < S.A(2) + (S.A(3) - S.A(2)) * 0.68) { const w = 0.35 * Math.sin(t * 5); free = [[0, Math.sin(a + w), -Math.cos(a + w), 0]]; }
  if (t >= S.A(2)) { g.a.push(['H', Math.sin(a) * far, -Math.cos(a) * far, 0]); if (k >= 0.97) g.b.push([0, 2]); else free.push([2, -Math.sin(a), Math.cos(a), 0]); }
  const M = molBuild([{ m: g, at: [0, 1.3, 0], L: 0.4, s: 1.5, free }], 0.15 * Math.sin(t * 0.3));
  const P = W3.frame({ cam: stuCam(1.8, 1.2, 0, 0, 40), v88: { mol: { atoms: M.atoms, bonds: M.bonds, hands: M.hands, ry: 0.15 * Math.sin(t * 0.3) } } });
  s += molTags(P, M.tags);
  if (t < S.A(2)) { u += labK(560, 260, `অনেকে ভাবে: ${fm8('HO')}`, 'w', S.P(0, 0.2, 0.35), 52);
    if (t >= S.A(1)) { u += labK(1330, 300, 'একটা হাত খালি', 'r', S.P(1, 0.2, 0.35), 46); s += crossBig(560, 400, S.P(1, 0.45, 0.6)); } }
  else { u += labK(560, 260, `আসলে: ${fm8('H2O')}`, 'w', S.P(2, 0, 0.15), 52); if (k >= 0.97) { u += labK(1330, 300, 'সব হাত ধরা', 'g', 1, 46); s += tickBig(560, 400, S.P(2, 0.72, 0.85)); } }
  return { gl: true, svg: s, ui: u };
});
