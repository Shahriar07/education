/* ২ক: a candle in a dark village room: light around (light energy), red heat waves by the flame (heat energy); the chemical energy
   stored in the wax (green) → heat + light, an arrow diagram. */
part('s02_p01', { scene: 2, label: '২ক', first: true, title: "মোমের শক্তি",
  screen: "প্রশ্ন-কার্ড: মোম জ্বললে কী কী পাওয়া যায়? অন্ধকার গ্রামের ঘরে মোম জ্বলে, চারপাশ আলোকিত; শিখার পাশে লাল তাপের ঢেউ। ট্যাগ: আলো (হলুদ), তাপ (লাল)। ডানে তীর-চিত্র: মোমের রাসায়নিক শক্তি (সবুজ) → তাপশক্তি (লাল) + আলোকশক্তি (হলুদ)।" }, [
  { c: "মোম জ্বললে আমরা কী কী পাই? ভাবো।", d: 5.5 },
  { c: "অন্ধকার ঘর আলো হয়, আর শিখার কাছে হাত নিলে গরম লাগে। আমরা পাই আলো আর তাপ।" },
  { c: "মোমের ভেতরে জমা থাকে রাসায়নিক শক্তি। পোড়ার সময় তা তাপশক্তি আর আলোকশক্তিতে বদলে যায়।" }
], function (t, S) {
  let s = '', u = '';
  const lit = t >= S.A(1) - 0.5;
  const P = W3.frame({ cam: CV88.vroom([-0.3, 1.0, 0.15], [-0.3, 0.84, -0.5], 40), v88: { vroom: { h: 0.11, lit, t, drips: 0.2, shelf: false, amb: lit ? 0.3 : 0.05 } } });
  if (t < S.A(1)) u += card(`<div style="font-size:56px">মোম জ্বললে কী কী পাওয়া যায়?</div>`, S.P(0, 0.05, 0.2), 1, 760, 1100, 56);
  if (t >= S.A(1)) { const [fx, fy] = P(Q88.VROOM, 0.74 + 0.125, -0.5);
    s += [0, 1, 2].map(i => `<path d="M${F(fx + 70 + i * 34)} ${F(fy + 60)} q 16 -24 0 -48 q -16 -24 0 -48" stroke="${G88('r')}" stroke-width="7" fill="none" opacity="${S.P(1, 0.4, 0.55).toFixed(2)}"/>`).join('');
    u += labK(fx + 120, fy - 140, 'তাপ', 'r', S.P(1, 0.45, 0.6), 46); u += labK(fx - 170, fy - 140, 'আলো', 'y', S.P(1, 0.15, 0.3), 46); }
  if (t >= S.A(2)) { u += labK(560, 300, 'রাসায়নিক শক্তি', 'g', S.P(2, 0.1, 0.2), 50);
    s += arrow2(500, 350, 360, 520, S.P(2, 0.3, 0.45), G88('r')) + arrow2(620, 350, 760, 520, S.P(2, 0.4, 0.55), G88('y'));
    u += labK(340, 580, 'তাপশক্তি', 'r', S.P(2, 0.45, 0.6), 48) + labK(780, 580, 'আলোকশক্তি', 'y', S.P(2, 0.55, 0.7), 48); }
  return { gl: true, svg: s, ui: u };
});
