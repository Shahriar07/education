/* ৩ঘ: distance doubled, tripled: the force falls to a quarter, a ninth (F ∝ 1/d²). The second ball moves away; the arrows shrink in
   proportion (arrow length = 240 px × 1/n²); the step written as at school. */
part('s03_p04', { scene: 3, label: '৩ঘ', last: true, title: "দূরত্ব বাড়লে বল",
  screen: "প্রশ্ন-কার্ড: দূরত্ব দ্বিগুণ করলে বল কত হবে? থামা। দুটি সবুজ গোলক; m₂ সরে d থেকে ২d, পরে ৩d (নীল তীর); গোলাপি F তীর ছোট হয়: F, F/৪, F/৯। নেভি প্যানেলে স্কুলের মতো লেখা: F′ = G m₁m₂ / (২d)² = G m₁m₂ / ৪d² = F/৪।" }, [
  { c: "এবার দূরত্ব দ্বিগুণ করলে বল কত হবে? আন্দাজ করো।", d: 7 },
  { c: "সূত্রে d-এর বর্গ নিচে আছে। দূরত্ব দ্বিগুণ হলে বর্গ হয় চারগুণ, তাই বল হয় চার ভাগের এক ভাগ।" },
  { c: "লিখে দেখি। নতুন বল, F′ সমান G m₁m₂ ভাগ ২d-এর বর্গ, অর্থাৎ F ভাগ ৪।" },
  { c: "দূরত্ব তিনগুণ হলে বল হয় নয় ভাগের এক ভাগ।" }
], function (t, S) {
  let s = bg2(), u = '';
  if (t < S.A(1)) { u += card(`<div style="font-size:58px">${cqG('দূরত্ব', 'd')} দ্বিগুণ করলে ${cqG('বল', 'F')} কত হবে?</div>`, S.P(0, 0, 0.1), 1, 320, 1300, 58); return { svg: s, ui: u }; }
  /* n = how many times d */
  let n = 1 + ease(S.P(1, 0.1, 0.4));
  if (t >= S.A(3)) n = 2 + ease(S.P(3, 0.05, 0.4));
  const x1 = 300, unit = 380, x2 = x1 + unit * n, y = 300, L = 240 / (n * n);
  s += mass2D(x1, y, 80, 'm₁', 'm') + mass2D(x2, y, 70, 'm₂', 'm');
  s += farrow(x1 + 90, y, x1 + 90 + L, y) + farrow(x2 - 80, y, x2 - 80 - L, y);
  s += `<line x1="${x1}" y1="${y + 130}" x2="${F(x2)}" y2="${y + 130}" stroke="${GL('d')}" stroke-width="7"/>`;
  const dn = n < 1.05 ? 'd' : n < 2.05 && n > 1.95 ? '২d' : n > 2.95 ? '৩d' : '';
  if (dn) u += labK((x1 + x2) / 2, y + 130, dn, 'b', 1, 52);
  const fn = n < 1.05 ? 'F' : n > 1.95 && n < 2.05 ? 'F/৪' : n > 2.95 ? 'F/৯' : '';
  if (fn) u += labK(x1 + 140, y - 110, fn, 'p', 1, 52);
  if (t >= S.A(2)) { const o = S.P(2, 0, 0.1);
    u += fpanel(260, 520, 1400, 400, o);
    u += calc(700, 560, [[cqG('F′', 'F'), `${cqG('G', 'G')} ${cqG('m₁m₂', 'm')} / (${cqG('২d', 'd')})²`, S.P(2, 0.1, 0.25)],
      ['', `${cqG('G', 'G')} ${cqG('m₁m₂', 'm')} / ${cqG('৪d²', 'd')}`, S.P(2, 0.35, 0.5)], ['', `${cqG('F', 'F')} / ৪`, S.P(2, 0.6, 0.75)]], 1, 56, 1.55);
    if (t >= S.A(3)) u += labK(960, 850, `৩d হলে: ${cqG('F', 'F')}/৯`, 'w', S.P(3, 0.45, 0.6), 50); }
  return { svg: s, ui: u };
});
