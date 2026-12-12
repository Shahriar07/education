/* ৬ক: two more decompositions: CuCO₃ —heat→ CuO + CO₂ (green powder turns black: a 2D powder heap whose colour is mixed with time);
   2KClO₃ —heat→ 2KCl + 3O₂, the count shown equal. */
part('s06_p01', { scene: 6, label: '৬ক', first: true, title: "আরও বিযোজন",
  screen: "বাঁয়ে একটি গুঁড়ার স্তূপ, সবুজ (কপার কার্বনেট) থেকে কালো (কপার অক্সাইড) হয়, নিচে লাল তাপের ঢেউ; ডানে সমীকরণ CuCO₃ →(তাপ) CuO + CO₂। তারপর 2KClO₃ →(তাপ) 2KCl + 3O₂, পাশে গণনার সারণি: K ২ ২, Cl ২ ২, O ৬ ৬, সবুজ টিক।" }, [
  { c: "সবুজ কপার কার্বনেট গরম করলে কালো কপার অক্সাইড হয়, আর বেরোয় কার্বন ডাইঅক্সাইড।" },
  { c: "পটাশিয়াম ক্লোরেট গরম করলে হয় পটাশিয়াম ক্লোরাইড আর অক্সিজেন। 2KClO₃ → 2KCl + 3O₂।" },
  { c: "গুনে দেখো: দুই পাশে K দুটি, Cl দুটি, O ছয়টি। একটা যৌগ ভেঙে দুটি, তাই দুটিই বিযোজন।" }
], function (t, S) {
  let s = bg2(), u = '';
  const c = S.P(0, 0.2, 0.7), col = `rgb(${Math.round(70 - 40 * c)},${Math.round(160 - 130 * c)},${Math.round(110 - 80 * c)})`, dim = t >= S.A(1) ? 0.85 : 1;
  s += `<g opacity="${dim}"><path d="M160 480 Q330 260 500 480 Z" fill="${col}" stroke="#0f1b3d" stroke-width="4"/>` + [0, 1, 2].map(i => `<path d="M${250 + i * 80} 540 q 15 -20 0 -40 q -15 -20 0 -40" stroke="#F0705F" stroke-width="7" fill="none" opacity="${(0.4 + 0.6 * S.P(0, 0.1, 0.3)).toFixed(2)}"/>`).join('') + '</g>';
  u += labK(330, 640, c < 0.5 ? 'সবুজ গুঁড়া' : 'কালো গুঁড়া', c < 0.5 ? 'g' : 'w', S.P(0, 0.05, 0.15) * dim, 42);
  count88(['CuCO3'], ['CuO', 'CO2']);
  u += fpanel(560, 300, 1200, 150, S.P(0, 0.3, 0.4)) + eq88(560, 1200, 322, [['CuCO3', 'b', S.P(0, 0.4, 0.5)], ['→h', 0, S.P(0, 0.5, 0.6)], ['CuO', 'g', S.P(0, 0.6, 0.7)], ['+', 0, S.P(0, 0.65, 0.75)], ['CO2', 'g', S.P(0, 0.7, 0.8)]], dim, 74);
  if (t >= S.A(1)) { const rows = count88(['2KClO3'], ['2KCl', '3O2']);
    u += fpanel(160, 560, 1060, 150, S.P(1, 0.3, 0.4)) + eq88(160, 1060, 582, [['2KClO3', 'b', S.P(1, 0.4, 0.5)], ['→h', 0, S.P(1, 0.5, 0.6)], ['2KCl', 'g', S.P(1, 0.6, 0.7)], ['+', 0, S.P(1, 0.65, 0.75)], ['3O2', 'g', S.P(1, 0.7, 0.8)]], 1, 70);
    if (t >= S.A(2)) { const r = countTab(1270, 520, rows, 1, S.P(2, 0.1, 0.7), 46); s += r.s; u += r.u; } }
  return { svg: s, ui: u };
});
